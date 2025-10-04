import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '@/config/database';
import { AuthRequest } from '@/middleware/auth';
import { Difficulty, FitnessGoal } from '@prisma/client';

// Validation schemas
const createWorkoutPlanSchema = z.object({
  name: z.string().min(1, 'Workout plan name is required'),
  description: z.string().optional(),
  level: z.nativeEnum(Difficulty),
  goal: z.nativeEnum(FitnessGoal),
  duration: z.number().int().min(1, 'Duration must be at least 1 week'),
  frequency: z.number().int().min(1).max(7, 'Frequency must be between 1-7 workouts per week'),
  imageUrl: z.string().url().optional(),
  isPublic: z.boolean().optional().default(true),
  exercises: z.array(z.object({
    exerciseId: z.string(),
    day: z.number().int().min(1),
    order: z.number().int().min(1),
    sets: z.number().int().min(1).optional(),
    reps: z.string().optional(),
    weight: z.number().positive().optional(),
    duration: z.number().int().positive().optional(),
    restTime: z.number().int().positive().optional(),
    notes: z.string().optional(),
  })),
});

const updateWorkoutPlanSchema = createWorkoutPlanSchema.partial();

const querySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional().default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).optional().default('12'),
  search: z.string().optional(),
  level: z.string().optional(),
  goal: z.string().optional(),
  duration: z.string().optional(),
  sortBy: z.enum(['name', 'createdAt', 'level']).optional().default('name'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('asc'),
});

export const getWorkoutPlans = async (req: Request, res: Response) => {
  try {
    const {
      page,
      limit,
      search,
      level,
      goal,
      duration,
      sortBy,
      sortOrder,
    } = querySchema.parse(req.query);

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {
      isPublic: true,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (level && Object.values(Difficulty).includes(level as Difficulty)) {
      where.level = level;
    }

    if (goal && Object.values(FitnessGoal).includes(goal as FitnessGoal)) {
      where.goal = goal;
    }

    if (duration) {
      const durationNum = parseInt(duration);
      if (!isNaN(durationNum)) {
        where.duration = durationNum;
      }
    }

    // Build order clause
    const orderBy: any = {};
    orderBy[sortBy] = sortOrder;

    const [workoutPlans, total] = await Promise.all([
      prisma.workoutPlan.findMany({
        where,
        skip,
        take: limit,
        orderBy,
        select: {
          id: true,
          name: true,
          description: true,
          level: true,
          goal: true,
          duration: true,
          frequency: true,
          imageUrl: true,
          createdAt: true,
          _count: {
            select: {
              exercises: true,
              users: true,
            },
          },
        },
      }),
      prisma.workoutPlan.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: {
        workoutPlans: workoutPlans.map(plan => ({
          ...plan,
          exerciseCount: plan._count.exercises,
          userCount: plan._count.users,
          _count: undefined,
        })),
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

export const getWorkoutPlanById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const workoutPlan = await prisma.workoutPlan.findUnique({
      where: { id },
      include: {
        exercises: {
          include: {
            exercise: {
              select: {
                id: true,
                name: true,
                description: true,
                muscleGroup: true,
                equipment: true,
                difficulty: true,
                category: true,
                videoUrl: true,
                imageUrl: true,
                gifUrl: true,
              },
            },
          },
          orderBy: [
            { day: 'asc' },
            { order: 'asc' },
          ],
        },
        _count: {
          select: {
            users: true,
          },
        },
      },
    });

    if (!workoutPlan) {
      return res.status(404).json({
        success: false,
        error: 'Workout plan not found',
      });
    }

    if (!workoutPlan.isPublic) {
      return res.status(404).json({
        success: false,
        error: 'Workout plan not found',
      });
    }

    // Group exercises by day
    const exercisesByDay: { [key: number]: any[] } = {};
    workoutPlan.exercises.forEach(planExercise => {
      if (!exercisesByDay[planExercise.day]) {
        exercisesByDay[planExercise.day] = [];
      }
      exercisesByDay[planExercise.day].push({
        id: planExercise.id,
        exercise: planExercise.exercise,
        order: planExercise.order,
        sets: planExercise.sets,
        reps: planExercise.reps,
        weight: planExercise.weight,
        duration: planExercise.duration,
        restTime: planExercise.restTime,
        notes: planExercise.notes,
      });
    });

    const { exercises, _count, ...planData } = workoutPlan;

    res.json({
      success: true,
      data: {
        workoutPlan: {
          ...planData,
          exercisesByDay,
          userCount: _count.users,
        },
      },
    });
  } catch (error) {
    throw error;
  }
};

export const createWorkoutPlan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.isAdmin) {
      return res.status(403).json({
        success: false,
        error: 'Admin privileges required',
      });
    }

    const { exercises, ...planData } = createWorkoutPlanSchema.parse(req.body);

    // Verify all exercises exist
    const exerciseIds = exercises.map(e => e.exerciseId);
    const existingExercises = await prisma.exercise.findMany({
      where: {
        id: { in: exerciseIds },
        isApproved: true,
      },
      select: { id: true },
    });

    if (existingExercises.length !== exerciseIds.length) {
      return res.status(400).json({
        success: false,
        error: 'One or more exercises not found',
      });
    }

    // Create workout plan with exercises
    const workoutPlan = await prisma.workoutPlan.create({
      data: {
        ...planData,
        exercises: {
          create: exercises,
        },
      },
      include: {
        exercises: {
          include: {
            exercise: {
              select: {
                id: true,
                name: true,
                muscleGroup: true,
                equipment: true,
                difficulty: true,
              },
            },
          },
        },
      },
    });

    res.status(201).json({
      success: true,
      data: { workoutPlan },
      message: 'Workout plan created successfully',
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

export const updateWorkoutPlan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.isAdmin) {
      return res.status(403).json({
        success: false,
        error: 'Admin privileges required',
      });
    }

    const { id } = req.params;
    const { exercises, ...updateData } = updateWorkoutPlanSchema.parse(req.body);

    const existingPlan = await prisma.workoutPlan.findUnique({
      where: { id },
    });

    if (!existingPlan) {
      return res.status(404).json({
        success: false,
        error: 'Workout plan not found',
      });
    }

    // Update workout plan
    const updatedPlan = await prisma.$transaction(async (tx) => {
      // Update basic plan data
      const plan = await tx.workoutPlan.update({
        where: { id },
        data: updateData,
      });

      // If exercises are provided, update them
      if (exercises) {
        // Delete existing exercises
        await tx.workoutPlanExercise.deleteMany({
          where: { workoutPlanId: id },
        });

        // Verify all exercises exist
        const exerciseIds = exercises.map(e => e.exerciseId);
        const existingExercises = await tx.exercise.findMany({
          where: {
            id: { in: exerciseIds },
            isApproved: true,
          },
          select: { id: true },
        });

        if (existingExercises.length !== exerciseIds.length) {
          throw new Error('One or more exercises not found');
        }

        // Create new exercises
        await tx.workoutPlanExercise.createMany({
          data: exercises.map(exercise => ({
            ...exercise,
            workoutPlanId: id,
          })),
        });
      }

      return plan;
    });

    res.json({
      success: true,
      data: { workoutPlan: updatedPlan },
      message: 'Workout plan updated successfully',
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

export const deleteWorkoutPlan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.isAdmin) {
      return res.status(403).json({
        success: false,
        error: 'Admin privileges required',
      });
    }

    const { id } = req.params;

    const workoutPlan = await prisma.workoutPlan.findUnique({
      where: { id },
    });

    if (!workoutPlan) {
      return res.status(404).json({
        success: false,
        error: 'Workout plan not found',
      });
    }

    await prisma.workoutPlan.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: 'Workout plan deleted successfully',
    });
  } catch (error) {
    throw error;
  }
};

export const startWorkoutPlan = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const { id } = req.params;

    // Check if workout plan exists
    const workoutPlan = await prisma.workoutPlan.findUnique({
      where: { id },
    });

    if (!workoutPlan || !workoutPlan.isPublic) {
      return res.status(404).json({
        success: false,
        error: 'Workout plan not found',
      });
    }

    // Check if user already has this plan active
    const existingUserPlan = await prisma.userWorkoutPlan.findUnique({
      where: {
        userId_workoutPlanId: {
          userId: req.user.id,
          workoutPlanId: id,
        },
      },
    });

    if (existingUserPlan && existingUserPlan.isActive) {
      return res.status(400).json({
        success: false,
        error: 'You already have this workout plan active',
      });
    }

    // Deactivate other active plans
    await prisma.userWorkoutPlan.updateMany({
      where: {
        userId: req.user.id,
        isActive: true,
      },
      data: {
        isActive: false,
        endDate: new Date(),
      },
    });

    // Create or reactivate user workout plan
    const userWorkoutPlan = await prisma.userWorkoutPlan.upsert({
      where: {
        userId_workoutPlanId: {
          userId: req.user.id,
          workoutPlanId: id,
        },
      },
      create: {
        userId: req.user.id,
        workoutPlanId: id,
        startDate: new Date(),
        isActive: true,
        progress: 0,
      },
      update: {
        startDate: new Date(),
        isActive: true,
        progress: 0,
        endDate: null,
      },
      include: {
        workoutPlan: {
          select: {
            id: true,
            name: true,
            description: true,
            level: true,
            goal: true,
            duration: true,
            frequency: true,
          },
        },
      },
    });

    res.json({
      success: true,
      data: { userWorkoutPlan },
      message: 'Workout plan started successfully',
    });
  } catch (error) {
    throw error;
  }
};

export const getUserWorkoutPlans = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const userWorkoutPlans = await prisma.userWorkoutPlan.findMany({
      where: { userId: req.user.id },
      include: {
        workoutPlan: {
          select: {
            id: true,
            name: true,
            description: true,
            level: true,
            goal: true,
            duration: true,
            frequency: true,
            imageUrl: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    res.json({
      success: true,
      data: { userWorkoutPlans },
    });
  } catch (error) {
    throw error;
  }
};
