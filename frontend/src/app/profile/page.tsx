'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  UserIcon,
  CogIcon,
  HeartIcon,
  ClockIcon,
  TrophyIcon,
  FireIcon,
  ChartBarIcon,
  PencilIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';

import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Loading from '@/components/ui/Loading';
import { useAuth } from '@/store/authStore';
import { authService } from '@/services/auth';
import { exerciseService } from '@/services/exercises';
import { workoutPlanService } from '@/services/workoutPlans';
import { ProfileForm } from '@/types';
import { GENDER_OPTIONS, ACTIVITY_LEVEL_OPTIONS } from '@/utils/constants';

const profileSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email address'),
  age: z.number().min(13, 'Age must be at least 13').max(120, 'Age must be less than 120').optional(),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']).optional(),
  height: z.number().min(100, 'Height must be at least 100cm').max(250, 'Height must be less than 250cm').optional(),
  weight: z.number().min(30, 'Weight must be at least 30kg').max(300, 'Weight must be less than 300kg').optional(),
  activityLevel: z.enum(['SEDENTARY', 'LIGHTLY_ACTIVE', 'MODERATELY_ACTIVE', 'VERY_ACTIVE', 'EXTREMELY_ACTIVE']).optional(),
  fitnessGoal: z.enum(['MUSCLE_GAIN', 'FAT_LOSS', 'STRENGTH', 'ENDURANCE', 'GENERAL_FITNESS', 'ATHLETIC_PERFORMANCE']).optional(),
});

export default function ProfilePage() {
  const { user, login } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { data: favoriteExercises, isLoading: favoritesLoading } = useQuery({
    queryKey: ['favorite-exercises'],
    queryFn: () => exerciseService.getFavorites(),
    enabled: !!user,
  });

  const { data: userWorkoutPlans, isLoading: plansLoading } = useQuery({
    queryKey: ['user-workout-plans'],
    queryFn: () => workoutPlanService.getUserWorkoutPlans(),
    enabled: !!user,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProfileForm>({
    resolver: zodResolver(profileSchema),
    defaultValues: user ? {
      name: user.name,
      email: user.email,
      age: user.age || undefined,
      gender: user.gender || undefined,
      height: user.height || undefined,
      weight: user.weight || undefined,
      activityLevel: user.activityLevel || undefined,
      fitnessGoal: user.fitnessGoal || undefined,
    } : {},
  });

  React.useEffect(() => {
    if (user) {
      reset({
        name: user.name,
        email: user.email,
        age: user.age || undefined,
        gender: user.gender || undefined,
        height: user.height || undefined,
        weight: user.weight || undefined,
        activityLevel: user.activityLevel || undefined,
        fitnessGoal: user.fitnessGoal || undefined,
      });
    }
  }, [user, reset]);

  const onSubmit = async (data: ProfileForm) => {
    try {
      setIsLoading(true);
      const response = await authService.updateProfile(data);
      login({ user: response.user, token: localStorage.getItem('token') || '' });
      setIsEditing(false);
      toast.success('Profile updated successfully!');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Failed to update profile');
    } finally {
      setIsLoading(false);
    }
  };

  if (!user) {
    return (
      <Layout>
        <div className="py-8">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                Please log in to view your profile
              </h1>
              <Button className="mt-4" onClick={() => window.location.href = '/auth/login'}>
                Sign In
              </Button>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="mb-8">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-primary-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-xl">
                    {user.name.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                    {user.name}
                  </h1>
                  <p className="text-gray-600 dark:text-gray-400">{user.email}</p>
                  <Badge variant="secondary" className="mt-1">
                    Member since {new Date(user.createdAt).toLocaleDateString()}
                  </Badge>
                </div>
              </div>
              <Button
                variant="outline"
                onClick={() => setIsEditing(!isEditing)}
              >
                <PencilIcon className="h-4 w-4 mr-2" />
                {isEditing ? 'Cancel' : 'Edit Profile'}
              </Button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Profile Information */}
            <div className="lg:col-span-2 space-y-6">
              {/* Personal Information */}
              <Card>
                <Card.Header>
                  <Card.Title className="flex items-center">
                    <UserIcon className="h-5 w-5 mr-2" />
                    Personal Information
                  </Card.Title>
                </Card.Header>
                <Card.Content>
                  {isEditing ? (
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                          label="Full Name"
                          error={errors.name?.message}
                          {...register('name')}
                        />
                        <Input
                          label="Email"
                          type="email"
                          error={errors.email?.message}
                          {...register('email')}
                        />
                        <Input
                          label="Age"
                          type="number"
                          error={errors.age?.message}
                          {...register('age', { valueAsNumber: true })}
                        />
                        <div>
                          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">
                            Gender
                          </label>
                          <select
                            {...register('gender')}
                            className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                          >
                            <option value="">Select gender</option>
                            {GENDER_OPTIONS.map((option) => (
                              <option key={option.value} value={option.value}>
                                {option.label}
                              </option>
                            ))}
                          </select>
                        </div>
                        <Input
                          label="Height (cm)"
                          type="number"
                          error={errors.height?.message}
                          {...register('height', { valueAsNumber: true })}
                        />
                        <Input
                          label="Weight (kg)"
                          type="number"
                          step="0.1"
                          error={errors.weight?.message}
                          {...register('weight', { valueAsNumber: true })}
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Activity Level
                        </label>
                        <select
                          {...register('activityLevel')}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        >
                          <option value="">Select activity level</option>
                          {ACTIVITY_LEVEL_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label} - {option.description}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Fitness Goal
                        </label>
                        <select
                          {...register('fitnessGoal')}
                          className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                        >
                          <option value="">Select fitness goal</option>
                          <option value="MUSCLE_GAIN">Muscle Gain</option>
                          <option value="FAT_LOSS">Fat Loss</option>
                          <option value="STRENGTH">Strength</option>
                          <option value="ENDURANCE">Endurance</option>
                          <option value="GENERAL_FITNESS">General Fitness</option>
                          <option value="ATHLETIC_PERFORMANCE">Athletic Performance</option>
                        </select>
                      </div>

                      <div className="flex justify-end space-x-3">
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => setIsEditing(false)}
                        >
                          Cancel
                        </Button>
                        <Button type="submit" loading={isLoading}>
                          Save Changes
                        </Button>
                      </div>
                    </form>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Name</label>
                        <p className="text-gray-900 dark:text-white">{user.name}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Email</label>
                        <p className="text-gray-900 dark:text-white">{user.email}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Age</label>
                        <p className="text-gray-900 dark:text-white">{user.age || 'Not specified'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Gender</label>
                        <p className="text-gray-900 dark:text-white">{user.gender || 'Not specified'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Height</label>
                        <p className="text-gray-900 dark:text-white">{user.height ? `${user.height} cm` : 'Not specified'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Weight</label>
                        <p className="text-gray-900 dark:text-white">{user.weight ? `${user.weight} kg` : 'Not specified'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Activity Level</label>
                        <p className="text-gray-900 dark:text-white">{user.activityLevel?.replace('_', ' ').toLowerCase() || 'Not specified'}</p>
                      </div>
                      <div>
                        <label className="text-sm font-medium text-gray-500 dark:text-gray-400">Fitness Goal</label>
                        <p className="text-gray-900 dark:text-white">{user.fitnessGoal?.replace('_', ' ').toLowerCase() || 'Not specified'}</p>
                      </div>
                    </div>
                  )}
                </Card.Content>
              </Card>

              {/* Favorite Exercises */}
              <Card>
                <Card.Header>
                  <Card.Title className="flex items-center">
                    <HeartIcon className="h-5 w-5 mr-2" />
                    Favorite Exercises
                  </Card.Title>
                </Card.Header>
                <Card.Content>
                  {favoritesLoading ? (
                    <Loading />
                  ) : favoriteExercises?.exercises.length === 0 ? (
                    <div className="text-center py-8">
                      <HeartIcon className="mx-auto h-12 w-12 text-gray-400" />
                      <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                        No favorite exercises yet
                      </h3>
                      <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                        Start browsing exercises and add them to your favorites!
                      </p>
                      <Button
                        className="mt-4"
                        onClick={() => window.location.href = '/exercises'}
                      >
                        Browse Exercises
                      </Button>
                    </div>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {favoriteExercises?.exercises.slice(0, 6).map((exercise) => (
                        <div
                          key={exercise.id}
                          className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                          onClick={() => window.location.href = `/exercises/${exercise.id}`}
                        >
                          <div className="w-12 h-12 bg-gray-200 dark:bg-gray-700 rounded-lg flex items-center justify-center">
                            {exercise.imageUrl ? (
                              <img
                                src={exercise.imageUrl}
                                alt={exercise.name}
                                className="w-full h-full object-cover rounded-lg"
                              />
                            ) : (
                              <span className="text-xl">💪</span>
                            )}
                          </div>
                          <div className="flex-1">
                            <h4 className="font-medium text-gray-900 dark:text-white">
                              {exercise.name}
                            </h4>
                            <p className="text-sm text-gray-500 dark:text-gray-400">
                              {exercise.muscleGroup.replace('_', ' ')}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card.Content>
              </Card>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Stats */}
              <Card>
                <Card.Header>
                  <Card.Title className="flex items-center">
                    <ChartBarIcon className="h-5 w-5 mr-2" />
                    Quick Stats
                  </Card.Title>
                </Card.Header>
                <Card.Content className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <HeartIcon className="h-4 w-4 text-red-500" />
                      <span className="text-sm">Favorite Exercises</span>
                    </div>
                    <span className="font-bold">{favoriteExercises?.exercises.length || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <TrophyIcon className="h-4 w-4 text-yellow-500" />
                      <span className="text-sm">Active Plans</span>
                    </div>
                    <span className="font-bold">{userWorkoutPlans?.userWorkoutPlans.length || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <ClockIcon className="h-4 w-4 text-blue-500" />
                      <span className="text-sm">Member Since</span>
                    </div>
                    <span className="font-bold text-sm">
                      {new Date(user.createdAt).getFullYear()}
                    </span>
                  </div>
                </Card.Content>
              </Card>

              {/* Active Workout Plans */}
              <Card>
                <Card.Header>
                  <Card.Title className="flex items-center">
                    <TrophyIcon className="h-5 w-5 mr-2" />
                    Active Plans
                  </Card.Title>
                </Card.Header>
                <Card.Content>
                  {plansLoading ? (
                    <Loading />
                  ) : userWorkoutPlans?.userWorkoutPlans.length === 0 ? (
                    <div className="text-center py-4">
                      <TrophyIcon className="mx-auto h-8 w-8 text-gray-400" />
                      <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                        No active workout plans
                      </p>
                      <Button
                        size="sm"
                        className="mt-2"
                        onClick={() => window.location.href = '/workout-plans'}
                      >
                        Browse Plans
                      </Button>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      {userWorkoutPlans?.userWorkoutPlans.slice(0, 3).map((userPlan) => (
                        <div
                          key={userPlan.id}
                          className="p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer"
                          onClick={() => window.location.href = `/workout-plans/${userPlan.workoutPlan.id}`}
                        >
                          <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                            {userPlan.workoutPlan.name}
                          </h4>
                          <div className="flex items-center justify-between mt-1">
                            <Badge variant="primary" size="sm">
                              Week {userPlan.currentWeek}
                            </Badge>
                            <span className="text-xs text-gray-500">
                              {userPlan.progress}% complete
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </Card.Content>
              </Card>

              {/* Account Settings */}
              <Card>
                <Card.Header>
                  <Card.Title className="flex items-center">
                    <CogIcon className="h-5 w-5 mr-2" />
                    Account Settings
                  </Card.Title>
                </Card.Header>
                <Card.Content className="space-y-2">
                  <Button variant="ghost" className="w-full justify-start" size="sm">
                    Change Password
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" size="sm">
                    Notification Settings
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" size="sm">
                    Privacy Settings
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-red-600" size="sm">
                    Delete Account
                  </Button>
                </Card.Content>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
