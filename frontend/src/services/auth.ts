import { apiMethods } from '@/utils/api';
import { AuthResponse, User, LoginForm, RegisterForm, ProfileForm } from '@/types';

export const authService = {
  // Register a new user
  register: async (data: RegisterForm): Promise<AuthResponse> => {
    return apiMethods.post<AuthResponse>('/api/auth/register', data);
  },

  // Login user
  login: async (data: LoginForm): Promise<AuthResponse> => {
    return apiMethods.post<AuthResponse>('/api/auth/login', data);
  },

  // Get current user
  getMe: async (): Promise<{ user: User }> => {
    return apiMethods.get<{ user: User }>('/api/auth/me');
  },

  // Update user profile
  updateProfile: async (data: ProfileForm): Promise<{ user: User }> => {
    return apiMethods.put<{ user: User }>('/api/auth/profile', data);
  },
};
