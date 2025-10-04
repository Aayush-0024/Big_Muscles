import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '@/config/database';
import { AuthRequest } from '@/middleware/auth';

// Validation schemas
const workoutLogSchema = z.object({
  exerciseId: z.string(),
  date: z.string().datetime(),
  sets: z.number().int().min(1),
  reps: z.array(z.number().int().min(1)),
  weight: z.array(z.number().positive()),
  duration: z.number().int().positive().optional(),
  notes: z.string().optional(),
});

const querySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional().default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).optional().default('20'),
  startDate: z.string().datetime().optional(),
  endDate: z.string().datetime().optional(),
  exerciseId: z.string().optional(),
});

export const logWorkout = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const logData = workoutLogSchema.parse(req.body);

    // Verify exercise exists
    const exercise = await prisma.exercise.findUnique({
      where: { id: logData.exerciseId },
    });

    if (!exercise || !exercise.isApproved) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
      });
    }

    // Validate that reps and weight arrays have the same length as sets
    if (logData.reps.length !== logData.sets || logData.weight.length !== logData.sets) {
      return res.status(400).json({
        success: false,
        error: 'Reps and weight arrays must match the number of sets',
      });
    }

    const workoutLog = await prisma.workoutLog.create({
      data: {
        ...logData,
        userId: req.user.id,
        date: new Date(logData.date),
      },
      include: {
        exercise: {
          select: {
            id: true,
            name: true,
            muscleGroup: true,
            equipment: true,
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      data: { workoutLog },
      message: 'Workout logged successfully',
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors,
      });
    }
    throw error;
  }
};

export const getWorkoutLogs = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const {
      page,
      limit,
      startDate,
      endDate,
      exerciseId,
    } = querySchema.parse(req.query);

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {
      userId: req.user.id,
    };

    if (startDate || endDate) {
      where.date = {};
      if (startDate) where.date.gte = new Date(startDate);
      if (endDate) where.date.lte = new Date(endDate);
    }

    if (exerciseId) {
      where.exerciseId = exerciseId;
    }

    const [workoutLogs, total] = await Promise.all([
      prisma.workoutLog.findMany({
        where,
        skip,
        take: limit,
        orderBy: { date: 'desc' },
        include: {
          exercise: {
            select: {
              id: true,
              name: true,
              muscleGroup: true,
              equipment: true,
            },
          },
        },
      }),
      prisma.workoutLog.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: {
        workoutLogs,
        pagination: {
          page,
          limit,
          total,
          totalPages,
          hasNext: page < totalPages,
          hasPrev: page > 1,
        },
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors,
      });
    }
    throw error;
  }
};

export const getWorkoutStats = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const { startDate, endDate } = z.object({
      startDate: z.string().datetime().optional(),
      endDate: z.string().datetime().optional(),
    }).parse(req.query);

    // Build date filter
    const dateFilter: any = {};
    if (startDate) dateFilter.gte = new Date(startDate);
    if (endDate) dateFilter.lte = new Date(endDate);

    const where: any = {
      userId: req.user.id,
    };

    if (Object.keys(dateFilter).length > 0) {
      where.date = dateFilter;
    }

    // Get workout statistics
    const [
      totalWorkouts,
      totalSets,
      totalReps,
      totalWeight,
      muscleGroupStats,
      recentWorkouts,
    ] = await Promise.all([
      // Total workouts
      prisma.workoutLog.count({ where }),

      // Total sets
      prisma.workoutLog.aggregate({
        where,
        _sum: { sets: true },
      }),

      // Total reps (sum of all reps arrays)
      prisma.$queryRaw`
        SELECT COALESCE(SUM(array_length(reps, 1)), 0) as total_reps
        FROM workout_logs 
        WHERE user_id = ${req.user.id}
        ${startDate ? `AND date >= ${new Date(startDate)}` : ''}
        ${endDate ? `AND date <= ${new Date(endDate)}` : ''}
      ` as any[],

      // Total weight (sum of all weight arrays)
      prisma.$queryRaw`
        SELECT COALESCE(SUM(
          (SELECT SUM(unnest::numeric) FROM unnest(weight))
        ), 0) as total_weight
        FROM workout_logs 
        WHERE user_id = ${req.user.id}
        ${startDate ? `AND date >= ${new Date(startDate)}` : ''}
        ${endDate ? `AND date <= ${new Date(endDate)}` : ''}
      ` as any[],

      // Muscle group breakdown
      prisma.workoutLog.groupBy({
        by: ['exerciseId'],
        where,
        _count: { id: true },
      }).then(async (grouped) => {
        const exerciseIds = grouped.map(g => g.exerciseId);
        const exercises = await prisma.exercise.findMany({
          where: { id: { in: exerciseIds } },
          select: { id: true, muscleGroup: true },
        });

        const muscleGroupMap = exercises.reduce((acc, ex) => {
          acc[ex.id] = ex.muscleGroup;
          return acc;
        }, {} as Record<string, string>);

        const muscleGroupCounts = grouped.reduce((acc, g) => {
          const muscleGroup = muscleGroupMap[g.exerciseId];
          if (muscleGroup) {
            acc[muscleGroup] = (acc[muscleGroup] || 0) + g._count.id;
          }
          return acc;
        }, {} as Record<string, number>);

        return Object.entries(muscleGroupCounts).map(([muscleGroup, count]) => ({
          muscleGroup,
          count,
        }));
      }),

      // Recent workouts (last 7 days)
      prisma.workoutLog.findMany({
        where: {
          userId: req.user.id,
          date: {
            gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
          },
        },
        include: {
          exercise: {
            select: {
              name: true,
              muscleGroup: true,
            },
          },
        },
        orderBy: { date: 'desc' },
        take: 10,
      }),
    ]);

    const totalRepsResult = totalReps[0] as any;
    const totalWeightResult = totalWeight[0] as any;

    res.json({
      success: true,
      data: {
        overview: {
          totalWorkouts,
          totalSets: totalSets._sum.sets || 0,
          totalReps: parseInt(totalRepsResult?.total_reps || '0'),
          totalWeight: parseFloat(totalWeightResult?.total_weight || '0'),
        },
        muscleGroupBreakdown: muscleGroupStats,
        recentActivity: recentWorkouts,
      },
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Validation error',
        details: error.errors,
      });
    }
    throw error;
  }
};

export const deleteWorkoutLog = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const { id } = req.params;

    const workoutLog = await prisma.workoutLog.findUnique({
      where: { id },
    });

    if (!workoutLog) {
      return res.status(404).json({
        success: false,
        error: 'Workout log not found',
      });
    }

    if (workoutLog.userId !== req.user.id) {
      return res.status(403).json({
        success: false,
        error: 'Access denied',
      });
    }

    await prisma.workoutLog.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: 'Workout log deleted successfully',
    });
  } catch (error) {
    throw error;
  }
};
