import { apiMethods } from '@/utils/api';
import { CalorieCalculation, MacroCalculation, CalorieResult, MacroResult, BMIResult } from '@/types';

export const nutritionService = {
  // Calculate daily calorie needs
  calculateCalories: async (data: CalorieCalculation): Promise<CalorieResult> => {
    return apiMethods.post<CalorieResult>('/api/nutrition/calculate-calories', data);
  },

  // Calculate macronutrient breakdown
  calculateMacros: async (data: MacroCalculation): Promise<MacroResult> => {
    return apiMethods.post<MacroResult>('/api/nutrition/calculate-macros', data);
  },

  // Calculate BMI and ideal weight
  calculateBMI: async (data: { weight: number; height: number; gender: string }): Promise<BMIResult> => {
    return apiMethods.post<BMIResult>('/api/nutrition/calculate-bmi', data);
  },

  // Get water intake recommendation
  getWaterIntake: async (data: { 
    weight: number; 
    activityLevel: string; 
    climate?: string;
  }): Promise<{
    recommended: {
      milliliters: number;
      liters: number;
      cups: number;
    };
    tips: string[];
    schedule: Record<string, string>;
  }> => {
    return apiMethods.post('/api/nutrition/water-intake', data);
  },
};
