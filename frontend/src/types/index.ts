// User types
export interface User {
  id: string;
  email: string;
  name: string;
  avatar?: string;
  isAdmin: boolean;
  weight?: number;
  height?: number;
  age?: number;
  gender?: Gender;
  activityLevel?: ActivityLevel;
  fitnessGoal?: FitnessGoal;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  user: User;
  token: string;
}

// Exercise types
export interface Exercise {
  id: string;
  name: string;
  description?: string;
  instructions: string[];
  tips: string[];
  muscleGroup: MuscleGroup;
  equipment: Equipment;
  difficulty: Difficulty;
  category: ExerciseCategory;
  videoUrl?: string;
  imageUrl?: string;
  gifUrl?: string;
  favoritesCount?: number;
  isFavorited?: boolean;
  createdAt: string;
}

// Workout Plan types
export interface WorkoutPlan {
  id: string;
  name: string;
  description?: string;
  level: Difficulty;
  goal: FitnessGoal;
  duration: number; // in weeks
  frequency: number; // workouts per week
  imageUrl?: string;
  exerciseCount?: number;
  userCount?: number;
  createdAt: string;
}

export interface WorkoutPlanDetail extends WorkoutPlan {
  exercisesByDay: { [key: number]: WorkoutPlanExercise[] };
}

export interface WorkoutPlanExercise {
  id: string;
  exercise: Exercise;
  order: number;
  sets?: number;
  reps?: string;
  weight?: number;
  duration?: number; // in seconds
  restTime?: number; // in seconds
  notes?: string;
}

export interface UserWorkoutPlan {
  id: string;
  workoutPlan: WorkoutPlan;
  startDate: string;
  endDate?: string;
  isActive: boolean;
  progress: number; // percentage
  currentWeek: number;
  createdAt: string;
}

// Workout Log types
export interface WorkoutLog {
  id: string;
  exercise: Pick<Exercise, 'id' | 'name' | 'muscleGroup' | 'equipment'>;
  date: string;
  sets: number;
  reps: number[];
  weight: number[];
  duration?: number;
  notes?: string;
  createdAt: string;
}

export interface WorkoutStats {
  overview: {
    totalWorkouts: number;
    totalSets: number;
    totalReps: number;
    totalWeight: number;
  };
  muscleGroupBreakdown: {
    muscleGroup: string;
    count: number;
  }[];
  recentActivity: WorkoutLog[];
}

// Nutrition types
export interface CalorieCalculation {
  weight: number;
  height: number;
  age: number;
  gender: Gender;
  activityLevel: ActivityLevel;
}

export interface MacroCalculation extends CalorieCalculation {
  goal: 'MUSCLE_GAIN' | 'FAT_LOSS' | 'MAINTENANCE';
}

export interface CalorieResult {
  bmr: number;
  tdee: number;
  goals: {
    maintenance: number;
    muscleGain: number;
    fatLoss: number;
  };
  recommendations: {
    maintenance: string;
    muscleGain: string;
    fatLoss: string;
  };
}

export interface MacroResult {
  calories: {
    bmr: number;
    tdee: number;
    goal: number;
  };
  macros: {
    protein: { grams: number; calories: number; percentage: number };
    carbs: { grams: number; calories: number; percentage: number };
    fat: { grams: number; calories: number; percentage: number };
  };
  goal: string;
  recommendations: {
    description: string;
    tips: string[];
  };
}

export interface BMIResult {
  current: {
    weight: number;
    height: number;
    bmi: number;
    category: string;
  };
  ideal: {
    weight: number;
    difference: number;
    status: string;
  };
  healthRanges: {
    underweight: string;
    normal: string;
    overweight: string;
    obese: string;
  };
  recommendations: string[];
}

// API Response types
export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  details?: any;
}

export interface PaginatedResponse<T = any> {
  exercises?: T[];
  workoutPlans?: T[];
  data?: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

// Enums
export enum Gender {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
  OTHER = 'OTHER',
}

export enum ActivityLevel {
  SEDENTARY = 'SEDENTARY',
  LIGHTLY_ACTIVE = 'LIGHTLY_ACTIVE',
  MODERATELY_ACTIVE = 'MODERATELY_ACTIVE',
  VERY_ACTIVE = 'VERY_ACTIVE',
  EXTREMELY_ACTIVE = 'EXTREMELY_ACTIVE',
}

export enum FitnessGoal {
  MUSCLE_GAIN = 'MUSCLE_GAIN',
  FAT_LOSS = 'FAT_LOSS',
  STRENGTH = 'STRENGTH',
  ENDURANCE = 'ENDURANCE',
  GENERAL_FITNESS = 'GENERAL_FITNESS',
  ATHLETIC_PERFORMANCE = 'ATHLETIC_PERFORMANCE',
}

export enum MuscleGroup {
  CHEST = 'CHEST',
  BACK = 'BACK',
  SHOULDERS = 'SHOULDERS',
  BICEPS = 'BICEPS',
  TRICEPS = 'TRICEPS',
  FOREARMS = 'FOREARMS',
  ABS = 'ABS',
  OBLIQUES = 'OBLIQUES',
  QUADS = 'QUADS',
  HAMSTRINGS = 'HAMSTRINGS',
  GLUTES = 'GLUTES',
  CALVES = 'CALVES',
  TRAPS = 'TRAPS',
  LATS = 'LATS',
  CORE = 'CORE',
  FULL_BODY = 'FULL_BODY',
}

export enum Equipment {
  BODYWEIGHT = 'BODYWEIGHT',
  BARBELL = 'BARBELL',
  DUMBBELL = 'DUMBBELL',
  KETTLEBELL = 'KETTLEBELL',
  RESISTANCE_BANDS = 'RESISTANCE_BANDS',
  CABLE_MACHINE = 'CABLE_MACHINE',
  PULL_UP_BAR = 'PULL_UP_BAR',
  BENCH = 'BENCH',
  SMITH_MACHINE = 'SMITH_MACHINE',
  LEG_PRESS = 'LEG_PRESS',
  LAT_PULLDOWN = 'LAT_PULLDOWN',
  ROWING_MACHINE = 'ROWING_MACHINE',
  TREADMILL = 'TREADMILL',
  OTHER = 'OTHER',
}

export enum Difficulty {
  BEGINNER = 'BEGINNER',
  INTERMEDIATE = 'INTERMEDIATE',
  ADVANCED = 'ADVANCED',
}

export enum ExerciseCategory {
  STRENGTH = 'STRENGTH',
  CARDIO = 'CARDIO',
  FLEXIBILITY = 'FLEXIBILITY',
  BALANCE = 'BALANCE',
  PLYOMETRIC = 'PLYOMETRIC',
  REHABILITATION = 'REHABILITATION',
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
}

export interface RegisterForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

export interface ProfileForm {
  name: string;
  email: string;
  weight?: number;
  height?: number;
  age?: number;
  gender?: Gender;
  activityLevel?: ActivityLevel;
  fitnessGoal?: FitnessGoal;
}

export interface WorkoutLogForm {
  exerciseId: string;
  date: string;
  sets: number;
  reps: number[];
  weight: number[];
  duration?: number;
  notes?: string;
}

// Filter types
export interface ExerciseFilters {
  search?: string;
  muscleGroup?: MuscleGroup;
  equipment?: Equipment;
  difficulty?: Difficulty;
  category?: ExerciseCategory;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface WorkoutPlanFilters {
  search?: string;
  level?: Difficulty;
  goal?: FitnessGoal;
  duration?: number;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

// Component prop types
export interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
}

export interface InputProps {
  label?: string;
  error?: string;
  helperText?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

export interface SelectOption {
  value: string;
  label: string;
}

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
}
