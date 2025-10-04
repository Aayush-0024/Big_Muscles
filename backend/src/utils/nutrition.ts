import { ActivityLevel, Gender } from '@prisma/client';

export interface CalorieCalculationParams {
  weight: number; // in kg
  height: number; // in cm
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
}

export interface MacroCalculationParams extends CalorieCalculationParams {
  goal: 'MUSCLE_GAIN' | 'FAT_LOSS' | 'MAINTENANCE';
}

export interface CalorieResult {
  bmr: number;
  tdee: number;
  goalCalories: number;
}

export interface MacroResult extends CalorieResult {
  protein: number; // in grams
  carbs: number;   // in grams
  fat: number;     // in grams
  proteinCalories: number;
  carbCalories: number;
  fatCalories: number;
}

// Activity level multipliers
const ACTIVITY_MULTIPLIERS = {
  SEDENTARY: 1.2,
  LIGHTLY_ACTIVE: 1.375,
  MODERATELY_ACTIVE: 1.55,
  VERY_ACTIVE: 1.725,
  EXTREMELY_ACTIVE: 1.9,
};

// Calculate Basal Metabolic Rate using Mifflin-St Jeor Equation
export const calculateBMR = (params: CalorieCalculationParams): number => {
  const { weight, height, age, gender } = params;
  
  if (gender === 'MALE') {
    return 10 * weight + 6.25 * height - 5 * age + 5;
  } else {
    return 10 * weight + 6.25 * height - 5 * age - 161;
  }
};

// Calculate Total Daily Energy Expenditure
export const calculateTDEE = (params: CalorieCalculationParams): number => {
  const bmr = calculateBMR(params);
  const multiplier = ACTIVITY_MULTIPLIERS[params.activityLevel];
  return Math.round(bmr * multiplier);
};

// Calculate goal calories based on fitness goal
export const calculateGoalCalories = (
  tdee: number,
  goal: 'MUSCLE_GAIN' | 'FAT_LOSS' | 'MAINTENANCE'
): number => {
  switch (goal) {
    case 'MUSCLE_GAIN':
      return Math.round(tdee + 300); // Moderate surplus
    case 'FAT_LOSS':
      return Math.round(tdee - 500); // Moderate deficit
    case 'MAINTENANCE':
    default:
      return tdee;
  }
};

// Calculate macronutrients
export const calculateMacros = (params: MacroCalculationParams): MacroResult => {
  const bmr = calculateBMR(params);
  const tdee = calculateTDEE(params);
  const goalCalories = calculateGoalCalories(tdee, params.goal);
  
  let proteinRatio: number;
  let fatRatio: number;
  let carbRatio: number;
  
  // Adjust ratios based on goal
  switch (params.goal) {
    case 'MUSCLE_GAIN':
      proteinRatio = 0.25; // 25% protein
      fatRatio = 0.25;     // 25% fat
      carbRatio = 0.50;    // 50% carbs
      break;
    case 'FAT_LOSS':
      proteinRatio = 0.35; // 35% protein
      fatRatio = 0.30;     // 30% fat
      carbRatio = 0.35;    // 35% carbs
      break;
    case 'MAINTENANCE':
    default:
      proteinRatio = 0.30; // 30% protein
      fatRatio = 0.25;     // 25% fat
      carbRatio = 0.45;    // 45% carbs
      break;
  }
  
  const proteinCalories = Math.round(goalCalories * proteinRatio);
  const fatCalories = Math.round(goalCalories * fatRatio);
  const carbCalories = Math.round(goalCalories * carbRatio);
  
  // Convert calories to grams (protein: 4 cal/g, carbs: 4 cal/g, fat: 9 cal/g)
  const protein = Math.round(proteinCalories / 4);
  const carbs = Math.round(carbCalories / 4);
  const fat = Math.round(fatCalories / 9);
  
  return {
    bmr,
    tdee,
    goalCalories,
    protein,
    carbs,
    fat,
    proteinCalories,
    carbCalories,
    fatCalories,
  };
};

// Calculate ideal body weight (Devine formula)
export const calculateIdealBodyWeight = (height: number, gender: Gender): number => {
  const heightInInches = height / 2.54; // Convert cm to inches
  
  if (gender === 'MALE') {
    return Math.round((50 + 2.3 * (heightInInches - 60)) * 0.453592); // Convert to kg
  } else {
    return Math.round((45.5 + 2.3 * (heightInInches - 60)) * 0.453592); // Convert to kg
  }
};

// Calculate Body Mass Index
export const calculateBMI = (weight: number, height: number): number => {
  const heightInMeters = height / 100;
  return Math.round((weight / (heightInMeters * heightInMeters)) * 10) / 10;
};

// Get BMI category
export const getBMICategory = (bmi: number): string => {
  if (bmi < 18.5) return 'Underweight';
  if (bmi < 25) return 'Normal weight';
  if (bmi < 30) return 'Overweight';
  return 'Obese';
};
