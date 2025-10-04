import { Request, Response } from 'express';
import { z } from 'zod';
import prisma from '@/config/database';
import { AuthRequest } from '@/middleware/auth';
import { MuscleGroup, Equipment, Difficulty, ExerciseCategory } from '@prisma/client';

// Validation schemas
const createExerciseSchema = z.object({
  name: z.string().min(1, 'Exercise name is required'),
  description: z.string().optional(),
  instructions: z.array(z.string()).min(1, 'At least one instruction is required'),
  tips: z.array(z.string()).optional().default([]),
  muscleGroup: z.nativeEnum(MuscleGroup),
  equipment: z.nativeEnum(Equipment),
  difficulty: z.nativeEnum(Difficulty),
  category: z.nativeEnum(ExerciseCategory),
  videoUrl: z.string().url().optional(),
  imageUrl: z.string().url().optional(),
  gifUrl: z.string().url().optional(),
});

const updateExerciseSchema = createExerciseSchema.partial();

const querySchema = z.object({
  page: z.string().regex(/^\d+$/).transform(Number).optional().default('1'),
  limit: z.string().regex(/^\d+$/).transform(Number).optional().default('20'),
  search: z.string().optional(),
  muscleGroup: z.string().optional(),
  equipment: z.string().optional(),
  difficulty: z.string().optional(),
  category: z.string().optional(),
  sortBy: z.enum(['name', 'createdAt', 'difficulty']).optional().default('name'),
  sortOrder: z.enum(['asc', 'desc']).optional().default('asc'),
});

export const getExercises = async (req: Request, res: Response) => {
  try {
    const {
      page,
      limit,
      search,
      muscleGroup,
      equipment,
      difficulty,
      category,
      sortBy,
      sortOrder,
    } = querySchema.parse(req.query);

    const skip = (page - 1) * limit;

    // Build where clause
    const where: any = {
      isApproved: true,
    };

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    if (muscleGroup && Object.values(MuscleGroup).includes(muscleGroup as MuscleGroup)) {
      where.muscleGroup = muscleGroup;
    }

    if (equipment && Object.values(Equipment).includes(equipment as Equipment)) {
      where.equipment = equipment;
    }

    if (difficulty && Object.values(Difficulty).includes(difficulty as Difficulty)) {
      where.difficulty = difficulty;
    }

    if (category && Object.values(ExerciseCategory).includes(category as ExerciseCategory)) {
      where.category = category;
    }

    // Build order clause
    const orderBy: any = {};
    orderBy[sortBy] = sortOrder;

    const [exercises, total] = await Promise.all([
      prisma.exercise.findMany({
        where,
        skip,
        take: limit,
        orderBy,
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
          createdAt: true,
        },
      }),
      prisma.exercise.count({ where }),
    ]);

    const totalPages = Math.ceil(total / limit);

    res.json({
      success: true,
      data: {
        exercises,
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

export const getExerciseById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;

    const exercise = await prisma.exercise.findUnique({
      where: { id },
      include: {
        favoriteExercises: {
          select: {
            userId: true,
          },
        },
      },
    });

    if (!exercise) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
      });
    }

    if (!exercise.isApproved) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
      });
    }

    // Count favorites
    const favoritesCount = exercise.favoriteExercises.length;

    // Remove sensitive data
    const { favoriteExercises, isApproved, ...exerciseData } = exercise;

    res.json({
      success: true,
      data: {
        exercise: {
          ...exerciseData,
          favoritesCount,
        },
      },
    });
  } catch (error) {
    throw error;
  }
};

export const createExercise = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.isAdmin) {
      return res.status(403).json({
        success: false,
        error: 'Admin privileges required',
      });
    }

    const exerciseData = createExerciseSchema.parse(req.body);

    const exercise = await prisma.exercise.create({
      data: {
        ...exerciseData,
        isApproved: true, // Admin-created exercises are auto-approved
      },
    });

    res.status(201).json({
      success: true,
      data: { exercise },
      message: 'Exercise created successfully',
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

export const updateExercise = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.isAdmin) {
      return res.status(403).json({
        success: false,
        error: 'Admin privileges required',
      });
    }

    const { id } = req.params;
    const updateData = updateExerciseSchema.parse(req.body);

    const exercise = await prisma.exercise.findUnique({
      where: { id },
    });

    if (!exercise) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
      });
    }

    const updatedExercise = await prisma.exercise.update({
      where: { id },
      data: updateData,
    });

    res.json({
      success: true,
      data: { exercise: updatedExercise },
      message: 'Exercise updated successfully',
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

export const deleteExercise = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user?.isAdmin) {
      return res.status(403).json({
        success: false,
        error: 'Admin privileges required',
      });
    }

    const { id } = req.params;

    const exercise = await prisma.exercise.findUnique({
      where: { id },
    });

    if (!exercise) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
      });
    }

    await prisma.exercise.delete({
      where: { id },
    });

    res.json({
      success: true,
      message: 'Exercise deleted successfully',
    });
  } catch (error) {
    throw error;
  }
};

export const toggleFavorite = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const { id } = req.params;

    // Check if exercise exists
    const exercise = await prisma.exercise.findUnique({
      where: { id },
    });

    if (!exercise || !exercise.isApproved) {
      return res.status(404).json({
        success: false,
        error: 'Exercise not found',
      });
    }

    // Check if already favorited
    const existingFavorite = await prisma.favoriteExercise.findUnique({
      where: {
        userId_exerciseId: {
          userId: req.user.id,
          exerciseId: id,
        },
      },
    });

    if (existingFavorite) {
      // Remove from favorites
      await prisma.favoriteExercise.delete({
        where: {
          userId_exerciseId: {
            userId: req.user.id,
            exerciseId: id,
          },
        },
      });

      res.json({
        success: true,
        data: { isFavorited: false },
        message: 'Exercise removed from favorites',
      });
    } else {
      // Add to favorites
      await prisma.favoriteExercise.create({
        data: {
          userId: req.user.id,
          exerciseId: id,
        },
      });

      res.json({
        success: true,
        data: { isFavorited: true },
        message: 'Exercise added to favorites',
      });
    }
  } catch (error) {
    throw error;
  }
};

export const getFavoriteExercises = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Authentication required',
      });
    }

    const favorites = await prisma.favoriteExercise.findMany({
      where: { userId: req.user.id },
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
            createdAt: true,
          },
        },
      },
      orderBy: { createdAt: 'desc' },
    });

    const exercises = favorites.map(fav => fav.exercise);

    res.json({
      success: true,
      data: { exercises },
    });
  } catch (error) {
    throw error;
  }
};
