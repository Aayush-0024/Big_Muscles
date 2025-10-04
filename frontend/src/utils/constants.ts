import { 
  MuscleGroup, 
  Equipment, 
  Difficulty, 
  ExerciseCategory, 
  FitnessGoal, 
  ActivityLevel, 
  Gender 
} from '@/types';

// App constants
export const APP_NAME = 'Big Muscles';
export const APP_DESCRIPTION = 'Your ultimate fitness companion';
export const APP_VERSION = '1.0.0';

// API endpoints
export const API_ENDPOINTS = {
  // Auth
  REGISTER: '/api/auth/register',
  LOGIN: '/api/auth/login',
  ME: '/api/auth/me',
  UPDATE_PROFILE: '/api/auth/profile',

  // Exercises
  EXERCISES: '/api/exercises',
  EXERCISE_DETAIL: (id: string) => `/api/exercises/${id}`,
  FAVORITE_EXERCISES: '/api/exercises/favorites/my',
  TOGGLE_FAVORITE: (id: string) => `/api/exercises/${id}/favorite`,

  // Workout Plans
  WORKOUT_PLANS: '/api/workout-plans',
  WORKOUT_PLAN_DETAIL: (id: string) => `/api/workout-plans/${id}`,
  START_WORKOUT_PLAN: (id: string) => `/api/workout-plans/${id}/start`,
  USER_WORKOUT_PLANS: '/api/workout-plans/user/my-plans',

  // User
  WORKOUT_LOGS: '/api/users/workout-logs',
  WORKOUT_STATS: '/api/users/workout-stats',
  DELETE_WORKOUT_LOG: (id: string) => `/api/users/workout-logs/${id}`,

  // Nutrition
  CALCULATE_CALORIES: '/api/nutrition/calculate-calories',
  CALCULATE_MACROS: '/api/nutrition/calculate-macros',
  CALCULATE_BMI: '/api/nutrition/calculate-bmi',
  WATER_INTAKE: '/api/nutrition/water-intake',
} as const;

// Form validation
export const VALIDATION_RULES = {
  EMAIL: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  PASSWORD_MIN_LENGTH: 6,
  NAME_MIN_LENGTH: 2,
  AGE_MIN: 13,
  AGE_MAX: 120,
  WEIGHT_MIN: 30,
  WEIGHT_MAX: 300,
  HEIGHT_MIN: 100,
  HEIGHT_MAX: 250,
} as const;

// Muscle group options
export const MUSCLE_GROUP_OPTIONS = [
  { value: MuscleGroup.CHEST, label: 'Chest' },
  { value: MuscleGroup.BACK, label: 'Back' },
  { value: MuscleGroup.SHOULDERS, label: 'Shoulders' },
  { value: MuscleGroup.BICEPS, label: 'Biceps' },
  { value: MuscleGroup.TRICEPS, label: 'Triceps' },
  { value: MuscleGroup.FOREARMS, label: 'Forearms' },
  { value: MuscleGroup.ABS, label: 'Abs' },
  { value: MuscleGroup.OBLIQUES, label: 'Obliques' },
  { value: MuscleGroup.QUADS, label: 'Quadriceps' },
  { value: MuscleGroup.HAMSTRINGS, label: 'Hamstrings' },
  { value: MuscleGroup.GLUTES, label: 'Glutes' },
  { value: MuscleGroup.CALVES, label: 'Calves' },
  { value: MuscleGroup.TRAPS, label: 'Traps' },
  { value: MuscleGroup.LATS, label: 'Lats' },
  { value: MuscleGroup.CORE, label: 'Core' },
  { value: MuscleGroup.FULL_BODY, label: 'Full Body' },
] as const;

// Equipment options
export const EQUIPMENT_OPTIONS = [
  { value: Equipment.BODYWEIGHT, label: 'Bodyweight' },
  { value: Equipment.BARBELL, label: 'Barbell' },
  { value: Equipment.DUMBBELL, label: 'Dumbbell' },
  { value: Equipment.KETTLEBELL, label: 'Kettlebell' },
  { value: Equipment.RESISTANCE_BANDS, label: 'Resistance Bands' },
  { value: Equipment.CABLE_MACHINE, label: 'Cable Machine' },
  { value: Equipment.PULL_UP_BAR, label: 'Pull-up Bar' },
  { value: Equipment.BENCH, label: 'Bench' },
  { value: Equipment.SMITH_MACHINE, label: 'Smith Machine' },
  { value: Equipment.LEG_PRESS, label: 'Leg Press' },
  { value: Equipment.LAT_PULLDOWN, label: 'Lat Pulldown' },
  { value: Equipment.ROWING_MACHINE, label: 'Rowing Machine' },
  { value: Equipment.TREADMILL, label: 'Treadmill' },
  { value: Equipment.OTHER, label: 'Other' },
] as const;

// Difficulty options
export const DIFFICULTY_OPTIONS = [
  { value: Difficulty.BEGINNER, label: 'Beginner' },
  { value: Difficulty.INTERMEDIATE, label: 'Intermediate' },
  { value: Difficulty.ADVANCED, label: 'Advanced' },
] as const;

// Exercise category options
export const CATEGORY_OPTIONS = [
  { value: ExerciseCategory.STRENGTH, label: 'Strength' },
  { value: ExerciseCategory.CARDIO, label: 'Cardio' },
  { value: ExerciseCategory.FLEXIBILITY, label: 'Flexibility' },
  { value: ExerciseCategory.BALANCE, label: 'Balance' },
  { value: ExerciseCategory.PLYOMETRIC, label: 'Plyometric' },
  { value: ExerciseCategory.REHABILITATION, label: 'Rehabilitation' },
] as const;

// Fitness goal options
export const FITNESS_GOAL_OPTIONS = [
  { value: FitnessGoal.MUSCLE_GAIN, label: 'Muscle Gain' },
  { value: FitnessGoal.FAT_LOSS, label: 'Fat Loss' },
  { value: FitnessGoal.STRENGTH, label: 'Strength' },
  { value: FitnessGoal.ENDURANCE, label: 'Endurance' },
  { value: FitnessGoal.GENERAL_FITNESS, label: 'General Fitness' },
  { value: FitnessGoal.ATHLETIC_PERFORMANCE, label: 'Athletic Performance' },
] as const;

// Activity level options
export const ACTIVITY_LEVEL_OPTIONS = [
  { 
    value: ActivityLevel.SEDENTARY, 
    label: 'Sedentary',
    description: 'Little or no exercise, desk job'
  },
  { 
    value: ActivityLevel.LIGHTLY_ACTIVE, 
    label: 'Lightly Active',
    description: 'Light exercise 1-3 days/week'
  },
  { 
    value: ActivityLevel.MODERATELY_ACTIVE, 
    label: 'Moderately Active',
    description: 'Moderate exercise 3-5 days/week'
  },
  { 
    value: ActivityLevel.VERY_ACTIVE, 
    label: 'Very Active',
    description: 'Hard exercise 6-7 days/week'
  },
  { 
    value: ActivityLevel.EXTREMELY_ACTIVE, 
    label: 'Extremely Active',
    description: 'Physical job + exercise, or 2x/day training'
  },
] as const;

// Gender options
export const GENDER_OPTIONS = [
  { value: Gender.MALE, label: 'Male' },
  { value: Gender.FEMALE, label: 'Female' },
  { value: Gender.OTHER, label: 'Other' },
] as const;

// Muscle group colors for visualization
export const MUSCLE_GROUP_COLORS = {
  [MuscleGroup.CHEST]: '#ef4444',
  [MuscleGroup.BACK]: '#3b82f6',
  [MuscleGroup.SHOULDERS]: '#f59e0b',
  [MuscleGroup.BICEPS]: '#10b981',
  [MuscleGroup.TRICEPS]: '#8b5cf6',
  [MuscleGroup.FOREARMS]: '#6b7280',
  [MuscleGroup.ABS]: '#f97316',
  [MuscleGroup.OBLIQUES]: '#ec4899',
  [MuscleGroup.QUADS]: '#06b6d4',
  [MuscleGroup.HAMSTRINGS]: '#84cc16',
  [MuscleGroup.GLUTES]: '#f43f5e',
  [MuscleGroup.CALVES]: '#64748b',
  [MuscleGroup.TRAPS]: '#7c3aed',
  [MuscleGroup.LATS]: '#0ea5e9',
  [MuscleGroup.CORE]: '#dc2626',
  [MuscleGroup.FULL_BODY]: '#374151',
} as const;

// Difficulty colors
export const DIFFICULTY_COLORS = {
  [Difficulty.BEGINNER]: 'success',
  [Difficulty.INTERMEDIATE]: 'warning', 
  [Difficulty.ADVANCED]: 'danger',
} as const;

// Default pagination
export const DEFAULT_PAGE_SIZE = 20;
export const DEFAULT_WORKOUT_PLANS_PAGE_SIZE = 12;

// Local storage keys
export const STORAGE_KEYS = {
  TOKEN: 'token',
  USER: 'user',
  THEME: 'theme',
  WORKOUT_FILTERS: 'workoutFilters',
  EXERCISE_FILTERS: 'exerciseFilters',
} as const;

// Animation durations (in milliseconds)
export const ANIMATION_DURATION = {
  FAST: 150,
  NORMAL: 300,
  SLOW: 500,
} as const;

// Breakpoints (matching Tailwind)
export const BREAKPOINTS = {
  SM: 640,
  MD: 768,
  LG: 1024,
  XL: 1280,
  '2XL': 1536,
} as const;

// Chart colors
export const CHART_COLORS = [
  '#3b82f6',
  '#ef4444',
  '#10b981',
  '#f59e0b',
  '#8b5cf6',
  '#06b6d4',
  '#84cc16',
  '#f43f5e',
  '#64748b',
  '#7c3aed',
] as const;
