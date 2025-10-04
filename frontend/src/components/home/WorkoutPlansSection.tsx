'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRightIcon, ClockIcon, FireIcon } from '@heroicons/react/24/outline';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const WorkoutPlansSection: React.FC = () => {
  const workoutPlans = [
    {
      id: '1',
      name: 'Beginner Full Body',
      description: 'Perfect for those just starting their fitness journey',
      duration: '4 weeks',
      frequency: '3x/week',
      level: 'Beginner',
      goal: 'General Fitness',
      exercises: 12,
    },
    {
      id: '2',
      name: 'Muscle Building Split',
      description: 'Advanced muscle building program for serious gains',
      duration: '8 weeks',
      frequency: '4x/week',
      level: 'Intermediate',
      goal: 'Muscle Gain',
      exercises: 24,
    },
    {
      id: '3',
      name: 'Fat Loss Circuit',
      description: 'High-intensity workouts for maximum calorie burn',
      duration: '6 weeks',
      frequency: '5x/week',
      level: 'Intermediate',
      goal: 'Fat Loss',
      exercises: 18,
    },
  ];

  const getLevelColor = (level: string) => {
    switch (level.toLowerCase()) {
      case 'beginner':
        return 'success';
      case 'intermediate':
        return 'warning';
      case 'advanced':
        return 'danger';
      default:
        return 'default';
    }
  };

  return (
    <section className="py-16 lg:py-24 bg-gray-50 dark:bg-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Featured Workout Plans
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Structured programs designed by fitness experts to help you reach your goals faster.
          </p>
        </motion.div>

        {/* Workout Plans Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {workoutPlans.map((plan, index) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover className="h-full">
                <div className="space-y-4">
                  {/* Header */}
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                        {plan.name}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 text-sm">
                        {plan.description}
                      </p>
                    </div>
                    <Badge 
                      variant={getLevelColor(plan.level) as any}
                      size="sm"
                    >
                      {plan.level}
                    </Badge>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-4 py-4 border-t border-b border-gray-200 dark:border-gray-700">
                    <div className="flex items-center gap-2">
                      <ClockIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {plan.duration}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <FireIcon className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">
                        {plan.frequency}
                      </span>
                    </div>
                  </div>

                  {/* Goal & Exercises */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Goal:</span>
                      <span className="font-medium text-primary-600">{plan.goal}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600 dark:text-gray-400">Exercises:</span>
                      <span className="font-medium text-gray-900 dark:text-white">
                        {plan.exercises}
                      </span>
                    </div>
                  </div>

                  {/* Action Button */}
                  <Link href={`/workout-plans/${plan.id}`}>
                    <Button className="w-full mt-4" variant="outline">
                      View Plan
                      <ArrowRightIcon className="ml-2 w-4 h-4" />
                    </Button>
                  </Link>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/workout-plans">
            <Button size="lg" className="px-8">
              Browse All Plans
              <ArrowRightIcon className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default WorkoutPlansSection;
