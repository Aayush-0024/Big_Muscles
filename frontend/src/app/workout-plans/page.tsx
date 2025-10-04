'use client';

import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  MagnifyingGlassIcon, 
  FunnelIcon,
  ClockIcon,
  FireIcon,
  UserGroupIcon,
  PlayIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';

import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Loading, { CardSkeleton } from '@/components/ui/Loading';
import { workoutPlanService } from '@/services/workoutPlans';
import { useAuth } from '@/store/authStore';
import { 
  WorkoutPlanFilters, 
  Difficulty, 
  FitnessGoal 
} from '@/types';
import { 
  DIFFICULTY_OPTIONS, 
  FITNESS_GOAL_OPTIONS,
  DIFFICULTY_COLORS,
} from '@/utils/constants';

export default function WorkoutPlansPage() {
  const { isAuthenticated } = useAuth();
  const [showFilters, setShowFilters] = useState(false);
  const [filters, setFilters] = useState<WorkoutPlanFilters>({
    search: '',
    page: 1,
    limit: 12,
  });

  const { data, isLoading, error } = useQuery({
    queryKey: ['workout-plans', filters],
    queryFn: () => workoutPlanService.getWorkoutPlans(filters),
  });

  const workoutPlans = data?.workoutPlans || [];
  const pagination = data?.pagination;

  const handleFilterChange = (key: keyof WorkoutPlanFilters, value: any) => {
    setFilters(prev => ({
      ...prev,
      [key]: value,
      page: 1, // Reset to first page when filtering
    }));
  };

  const handlePageChange = (page: number) => {
    setFilters(prev => ({ ...prev, page }));
  };

  const getGoalColor = (goal: FitnessGoal) => {
    const colors = {
      MUSCLE_GAIN: 'primary',
      FAT_LOSS: 'danger',
      STRENGTH: 'warning',
      ENDURANCE: 'success',
      GENERAL_FITNESS: 'secondary',
      ATHLETIC_PERFORMANCE: 'primary',
    };
    return colors[goal] || 'default';
  };

  return (
    <Layout>
      <div className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Workout Plans
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Expert-designed workout programs to help you reach your fitness goals faster.
            </p>
          </div>

          {/* Search and Filters */}
          <div className="mb-8">
            <div className="flex flex-col lg:flex-row gap-4">
              {/* Search */}
              <div className="flex-1">
                <Input
                  type="text"
                  placeholder="Search workout plans..."
                  value={filters.search || ''}
                  onChange={(e) => handleFilterChange('search', e.target.value)}
                  leftIcon={<MagnifyingGlassIcon className="h-5 w-5" />}
                  className="w-full"
                />
              </div>

              {/* Filter Toggle */}
              <Button
                variant="outline"
                onClick={() => setShowFilters(!showFilters)}
                className="lg:w-auto"
              >
                <FunnelIcon className="h-4 w-4 mr-2" />
                Filters
                {Object.values(filters).filter(v => v && v !== '' && v !== 1 && v !== 12).length > 0 && (
                  <span className="ml-2 bg-primary-100 text-primary-800 text-xs px-2 py-0.5 rounded-full">
                    {Object.values(filters).filter(v => v && v !== '' && v !== 1 && v !== 12).length}
                  </span>
                )}
              </Button>
            </div>

            {/* Filters Panel */}
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="mt-4 p-4 bg-gray-50 dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700"
              >
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {/* Difficulty Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Difficulty Level
                    </label>
                    <select
                      value={filters.level || ''}
                      onChange={(e) => handleFilterChange('level', e.target.value || undefined)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="">All Levels</option>
                      {DIFFICULTY_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Goal Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Fitness Goal
                    </label>
                    <select
                      value={filters.goal || ''}
                      onChange={(e) => handleFilterChange('goal', e.target.value || undefined)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="">All Goals</option>
                      {FITNESS_GOAL_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Duration Filter */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Duration (weeks)
                    </label>
                    <select
                      value={filters.duration || ''}
                      onChange={(e) => handleFilterChange('duration', e.target.value ? Number(e.target.value) : undefined)}
                      className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
                    >
                      <option value="">Any Duration</option>
                      <option value="4">4 weeks</option>
                      <option value="6">6 weeks</option>
                      <option value="8">8 weeks</option>
                      <option value="12">12 weeks</option>
                      <option value="16">16+ weeks</option>
                    </select>
                  </div>
                </div>

                {/* Clear Filters */}
                <div className="mt-4 flex justify-end">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setFilters({ search: '', page: 1, limit: 12 })}
                  >
                    Clear Filters
                  </Button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Results */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : error ? (
            <div className="text-center py-12">
              <p className="text-gray-500 dark:text-gray-400">
                Failed to load workout plans. Please try again.
              </p>
            </div>
          ) : workoutPlans.length === 0 ? (
            <div className="text-center py-12">
              <PlayIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900 dark:text-white">
                No workout plans found
              </h3>
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Try adjusting your filters or search terms.
              </p>
            </div>
          ) : (
            <>
              {/* Results Count */}
              <div className="mb-6">
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  Showing {workoutPlans.length} of {pagination?.total || 0} workout plans
                </p>
              </div>

              {/* Workout Plans Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {workoutPlans.map((plan, index) => (
                  <motion.div
                    key={plan.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card hover className="h-full">
                      {/* Plan Image */}
                      <div className="aspect-video bg-gradient-to-br from-primary-500 to-secondary-500 rounded-lg mb-4 relative overflow-hidden">
                        {plan.imageUrl ? (
                          <img
                            src={plan.imageUrl}
                            alt={plan.name}
                            className="w-full h-full object-cover"
                          />
                        ) : (
                          <div className="flex items-center justify-center h-full">
                            <PlayIcon className="h-12 w-12 text-white" />
                          </div>
                        )}
                        
                        {/* Plan Stats Overlay */}
                        <div className="absolute bottom-2 left-2 flex space-x-2">
                          <Badge variant="secondary" size="sm">
                            {plan.duration}w
                          </Badge>
                          <Badge variant="secondary" size="sm">
                            {plan.frequency}x/week
                          </Badge>
                        </div>
                      </div>

                      {/* Plan Info */}
                      <div className="space-y-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <h3 className="font-semibold text-gray-900 dark:text-white text-lg mb-1">
                              {plan.name}
                            </h3>
                            <Badge 
                              variant={DIFFICULTY_COLORS[plan.level] as any}
                              size="sm"
                            >
                              {plan.level}
                            </Badge>
                          </div>
                        </div>

                        <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                          {plan.description}
                        </p>

                        {/* Plan Stats */}
                        <div className="grid grid-cols-2 gap-4 py-3 border-t border-b border-gray-200 dark:border-gray-700">
                          <div className="flex items-center gap-2 text-sm">
                            <ClockIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600 dark:text-gray-400">
                              {plan.duration} weeks
                            </span>
                          </div>
                          <div className="flex items-center gap-2 text-sm">
                            <FireIcon className="w-4 h-4 text-gray-400" />
                            <span className="text-gray-600 dark:text-gray-400">
                              {plan.frequency}x/week
                            </span>
                          </div>
                        </div>

                        {/* Goal & Stats */}
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Goal:</span>
                            <Badge 
                              variant={getGoalColor(plan.goal) as any}
                              size="sm"
                            >
                              {plan.goal.replace('_', ' ')}
                            </Badge>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Exercises:</span>
                            <span className="font-medium text-gray-900 dark:text-white">
                              {plan.exerciseCount || 0}
                            </span>
                          </div>
                          <div className="flex items-center justify-between text-sm">
                            <span className="text-gray-600 dark:text-gray-400">Users:</span>
                            <div className="flex items-center gap-1">
                              <UserGroupIcon className="w-3 h-3 text-gray-400" />
                              <span className="text-gray-900 dark:text-white">
                                {plan.userCount || 0}
                              </span>
                            </div>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            className="flex-1"
                            onClick={() => window.location.href = `/workout-plans/${plan.id}`}
                          >
                            View Details
                          </Button>
                          {isAuthenticated && (
                            <Button
                              className="flex-1"
                              onClick={() => {
                                // Handle start workout plan
                                window.location.href = `/workout-plans/${plan.id}?start=true`;
                              }}
                            >
                              Start Plan
                            </Button>
                          )}
                        </div>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>

              {/* Pagination */}
              {pagination && pagination.totalPages > 1 && (
                <div className="flex items-center justify-center space-x-2">
                  <Button
                    variant="outline"
                    disabled={!pagination.hasPrev}
                    onClick={() => handlePageChange(pagination.page - 1)}
                  >
                    Previous
                  </Button>
                  
                  <span className="text-sm text-gray-600 dark:text-gray-400">
                    Page {pagination.page} of {pagination.totalPages}
                  </span>
                  
                  <Button
                    variant="outline"
                    disabled={!pagination.hasNext}
                    onClick={() => handlePageChange(pagination.page + 1)}
                  >
                    Next
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
