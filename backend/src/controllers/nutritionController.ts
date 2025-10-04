import { Request, Response } from 'express';
import { z } from 'zod';
import {
  calculateBMR,
  calculateTDEE,
  calculateMacros,
  calculateIdealBodyWeight,
  calculateBMI,
  getBMICategory,
  CalorieCalculationParams,
  MacroCalculationParams,
} from '@/utils/nutrition';
import { Gender, ActivityLevel } from '@prisma/client';

// Validation schemas
const calorieCalculationSchema = z.object({
  weight: z.number().positive('Weight must be positive'),
  height: z.number().positive('Height must be positive'),
  age: z.number().int().min(13).max(120, 'Age must be between 13 and 120'),
  gender: z.nativeEnum(Gender),
  activityLevel: z.nativeEnum(ActivityLevel),
});

const macroCalculationSchema = calorieCalculationSchema.extend({
  goal: z.enum(['MUSCLE_GAIN', 'FAT_LOSS', 'MAINTENANCE']),
});

const bmiCalculationSchema = z.object({
  weight: z.number().positive('Weight must be positive'),
  height: z.number().positive('Height must be positive'),
});

const idealWeightSchema = z.object({
  height: z.number().positive('Height must be positive'),
  gender: z.nativeEnum(Gender),
});

export const calculateCalories = async (req: Request, res: Response) => {
  try {
    const params = calorieCalculationSchema.parse(req.body) as CalorieCalculationParams;

    const bmr = calculateBMR(params);
    const tdee = calculateTDEE(params);

    // Calculate calories for different goals
    const maintenanceCalories = tdee;
    const muscleGainCalories = Math.round(tdee + 300);
    const fatLossCalories = Math.round(tdee - 500);

    res.json({
      success: true,
      data: {
        bmr: Math.round(bmr),
        tdee: Math.round(tdee),
        goals: {
          maintenance: maintenanceCalories,
          muscleGain: muscleGainCalories,
          fatLoss: fatLossCalories,
        },
        recommendations: {
          maintenance: 'Maintain current weight',
          muscleGain: 'Moderate calorie surplus for muscle gain',
          fatLoss: 'Moderate calorie deficit for fat loss',
        },
      },
      message: 'Calorie calculation completed successfully',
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

export const calculateMacronutrients = async (req: Request, res: Response) => {
  try {
    const params = macroCalculationSchema.parse(req.body) as MacroCalculationParams;

    const macros = calculateMacros(params);

    // Calculate percentages
    const proteinPercentage = Math.round((macros.proteinCalories / macros.goalCalories) * 100);
    const carbPercentage = Math.round((macros.carbCalories / macros.goalCalories) * 100);
    const fatPercentage = Math.round((macros.fatCalories / macros.goalCalories) * 100);

    res.json({
      success: true,
      data: {
        calories: {
          bmr: Math.round(macros.bmr),
          tdee: Math.round(macros.tdee),
          goal: macros.goalCalories,
        },
        macros: {
          protein: {
            grams: macros.protein,
            calories: macros.proteinCalories,
            percentage: proteinPercentage,
          },
          carbs: {
            grams: macros.carbs,
            calories: macros.carbCalories,
            percentage: carbPercentage,
          },
          fat: {
            grams: macros.fat,
            calories: macros.fatCalories,
            percentage: fatPercentage,
          },
        },
        goal: params.goal,
        recommendations: {
          MUSCLE_GAIN: {
            description: 'Higher carbs for energy, adequate protein for muscle growth',
            tips: [
              'Eat protein with every meal',
              'Time carbs around workouts',
              'Stay hydrated',
              'Get adequate sleep',
            ],
          },
          FAT_LOSS: {
            description: 'Higher protein to preserve muscle, controlled carbs and fats',
            tips: [
              'Prioritize protein at every meal',
              'Include fibrous vegetables',
              'Stay in a moderate deficit',
              'Be patient and consistent',
            ],
          },
          MAINTENANCE: {
            description: 'Balanced macros for overall health and performance',
            tips: [
              'Focus on whole foods',
              'Stay consistent with timing',
              'Listen to your body',
              'Adjust based on activity',
            ],
          },
        }[params.goal],
      },
      message: 'Macro calculation completed successfully',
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

export const calculateBMIAndIdealWeight = async (req: Request, res: Response) => {
  try {
    const { weight, height, gender } = z.object({
      weight: z.number().positive('Weight must be positive'),
      height: z.number().positive('Height must be positive'),
      gender: z.nativeEnum(Gender),
    }).parse(req.body);

    const bmi = calculateBMI(weight, height);
    const bmiCategory = getBMICategory(bmi);
    const idealWeight = calculateIdealBodyWeight(height, gender);

    // Calculate weight difference
    const weightDifference = weight - idealWeight;
    const weightStatus = Math.abs(weightDifference) <= 2 
      ? 'At ideal weight' 
      : weightDifference > 0 
        ? 'Above ideal weight' 
        : 'Below ideal weight';

    res.json({
      success: true,
      data: {
        current: {
          weight,
          height,
          bmi,
          category: bmiCategory,
        },
        ideal: {
          weight: idealWeight,
          difference: Math.round(weightDifference * 10) / 10,
          status: weightStatus,
        },
        healthRanges: {
          underweight: '< 18.5',
          normal: '18.5 - 24.9',
          overweight: '25.0 - 29.9',
          obese: '≥ 30.0',
        },
        recommendations: {
          'Underweight': [
            'Consult with a healthcare provider',
            'Focus on nutrient-dense, calorie-rich foods',
            'Consider strength training to build muscle',
          ],
          'Normal weight': [
            'Maintain current healthy habits',
            'Focus on balanced nutrition',
            'Stay physically active',
          ],
          'Overweight': [
            'Create a moderate calorie deficit',
            'Increase physical activity',
            'Focus on whole foods and portion control',
          ],
          'Obese': [
            'Consult with a healthcare provider',
            'Create a structured weight loss plan',
            'Consider professional guidance',
          ],
        }[bmiCategory] || [],
      },
      message: 'BMI and ideal weight calculation completed successfully',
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

export const getWaterIntakeRecommendation = async (req: Request, res: Response) => {
  try {
    const { weight, activityLevel, climate } = z.object({
      weight: z.number().positive('Weight must be positive'),
      activityLevel: z.nativeEnum(ActivityLevel),
      climate: z.enum(['COLD', 'MODERATE', 'HOT']).optional().default('MODERATE'),
    }).parse(req.body);

    // Base water intake: 35ml per kg of body weight
    let baseWaterIntake = weight * 35;

    // Activity level adjustments
    const activityMultipliers = {
      SEDENTARY: 1.0,
      LIGHTLY_ACTIVE: 1.1,
      MODERATELY_ACTIVE: 1.2,
      VERY_ACTIVE: 1.3,
      EXTREMELY_ACTIVE: 1.4,
    };

    // Climate adjustments
    const climateMultipliers = {
      COLD: 0.9,
      MODERATE: 1.0,
      HOT: 1.2,
    };

    const adjustedIntake = baseWaterIntake * 
      activityMultipliers[activityLevel] * 
      climateMultipliers[climate];

    // Convert to cups (1 cup = 237ml)
    const cupsPerDay = Math.round(adjustedIntake / 237);
    
    // Convert to liters
    const litersPerDay = Math.round((adjustedIntake / 1000) * 10) / 10;

    res.json({
      success: true,
      data: {
        recommended: {
          milliliters: Math.round(adjustedIntake),
          liters: litersPerDay,
          cups: cupsPerDay,
        },
        breakdown: {
          baseIntake: Math.round(baseWaterIntake),
          activityAdjustment: activityMultipliers[activityLevel],
          climateAdjustment: climateMultipliers[climate],
        },
        tips: [
          'Drink water throughout the day, not all at once',
          'Monitor urine color - pale yellow indicates good hydration',
          'Increase intake during exercise and hot weather',
          'Consider water-rich foods like fruits and vegetables',
          'Set reminders to drink water regularly',
        ],
        schedule: {
          'Upon waking': '1-2 cups',
          'Before meals': '1 cup (30 min before)',
          'During exercise': '6-8 oz every 15-20 min',
          'Before bed': '1 cup (2 hours before sleep)',
        },
      },
      message: 'Water intake recommendation calculated successfully',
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
