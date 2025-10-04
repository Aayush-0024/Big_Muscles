import { apiMethods } from '@/utils/api';
import { WorkoutPlan, WorkoutPlanDetail, WorkoutPlanFilters, PaginatedResponse, UserWorkoutPlan } from '@/types';

export const workoutPlanService = {
  // Get all workout plans with filters
  getWorkoutPlans: async (filters?: WorkoutPlanFilters): Promise<PaginatedResponse<WorkoutPlan>> => {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
    }
    
    const queryString = params.toString();
    const url = `/api/workout-plans${queryString ? `?${queryString}` : ''}`;
    
    return apiMethods.get<PaginatedResponse<WorkoutPlan>>(url);
  },

  // Get workout plan by ID
  getWorkoutPlan: async (id: string): Promise<{ workoutPlan: WorkoutPlanDetail }> => {
    return apiMethods.get<{ workoutPlan: WorkoutPlanDetail }>(`/api/workout-plans/${id}`);
  },

  // Start a workout plan
  startWorkoutPlan: async (id: string): Promise<{ userWorkoutPlan: UserWorkoutPlan }> => {
    return apiMethods.post<{ userWorkoutPlan: UserWorkoutPlan }>(`/api/workout-plans/${id}/start`);
  },

  // Get user's workout plans
  getUserWorkoutPlans: async (): Promise<{ userWorkoutPlans: UserWorkoutPlan[] }> => {
    return apiMethods.get<{ userWorkoutPlans: UserWorkoutPlan[] }>('/api/workout-plans/user/my-plans');
  },
};
