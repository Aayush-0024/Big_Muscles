'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRightIcon } from '@heroicons/react/24/outline';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';

const PopularExercisesSection: React.FC = () => {
  // Mock data - in real app, this would come from API
  const popularExercises = [
    {
      id: '1',
      name: 'Push-ups',
      muscleGroup: 'Chest',
      difficulty: 'Beginner',
      image: '/images/exercises/pushups.jpg',
      description: 'Classic bodyweight exercise for building upper body strength.',
    },
    {
      id: '2',
      name: 'Squats',
      muscleGroup: 'Legs',
      difficulty: 'Beginner',
      image: '/images/exercises/squats.jpg',
      description: 'Fundamental lower body exercise for strength and mobility.',
    },
    {
      id: '3',
      name: 'Deadlifts',
      muscleGroup: 'Full Body',
      difficulty: 'Advanced',
      image: '/images/exercises/deadlifts.jpg',
      description: 'Compound movement for total body strength development.',
    },
    {
      id: '4',
      name: 'Pull-ups',
      muscleGroup: 'Back',
      difficulty: 'Intermediate',
      image: '/images/exercises/pullups.jpg',
      description: 'Upper body pulling exercise for back and arm strength.',
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty.toLowerCase()) {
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
    <section className="py-16 lg:py-24">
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
            Popular Exercises
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Get started with these highly effective exercises loved by our community.
          </p>
        </motion.div>

        {/* Exercises Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {popularExercises.map((exercise, index) => (
            <motion.div
              key={exercise.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card hover className="h-full">
                {/* Exercise Image */}
                <div className="aspect-video bg-gray-200 dark:bg-gray-700 rounded-lg mb-4 flex items-center justify-center">
                  <span className="text-4xl">💪</span>
                </div>

                {/* Exercise Info */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 dark:text-white">
                      {exercise.name}
                    </h3>
                    <Badge 
                      variant={getDifficultyColor(exercise.difficulty) as any}
                      size="sm"
                    >
                      {exercise.difficulty}
                    </Badge>
                  </div>

                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    {exercise.description}
                  </p>

                  <div className="flex items-center justify-between text-sm">
                    <span className="text-primary-600 font-medium">
                      {exercise.muscleGroup}
                    </span>
                    <Link 
                      href={`/exercises/${exercise.id}`}
                      className="text-primary-600 hover:text-primary-700 font-medium flex items-center gap-1"
                    >
                      View
                      <ArrowRightIcon className="w-3 h-3" />
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Link href="/exercises">
            <Button size="lg" className="px-8">
              Explore All Exercises
              <ArrowRightIcon className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default PopularExercisesSection;
