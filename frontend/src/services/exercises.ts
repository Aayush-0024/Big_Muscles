import { apiMethods } from '@/utils/api';
import { Exercise, ExerciseFilters, PaginatedResponse } from '@/types';

export const exerciseService = {
  // Get all exercises with filters
  getExercises: async (filters?: ExerciseFilters): Promise<PaginatedResponse<Exercise>> => {
    const params = new URLSearchParams();
    
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null && value !== '') {
          params.append(key, String(value));
        }
      });
    }
    
    const queryString = params.toString();
    const url = `/api/exercises${queryString ? `?${queryString}` : ''}`;
    
    return apiMethods.get<PaginatedResponse<Exercise>>(url);
  },

  // Get exercise by ID
  getExercise: async (id: string): Promise<{ exercise: Exercise }> => {
    return apiMethods.get<{ exercise: Exercise }>(`/api/exercises/${id}`);
  },

  // Toggle favorite exercise
  toggleFavorite: async (id: string): Promise<{ isFavorited: boolean }> => {
    return apiMethods.post<{ isFavorited: boolean }>(`/api/exercises/${id}/favorite`);
  },

  // Get favorite exercises
  getFavorites: async (): Promise<{ exercises: Exercise[] }> => {
    return apiMethods.get<{ exercises: Exercise[] }>('/api/exercises/favorites/my');
  },
};
