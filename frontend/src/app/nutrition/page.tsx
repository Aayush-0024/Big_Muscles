'use client';

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { 
  CalculatorIcon,
  ScaleIcon,
  FireIcon,
  BeakerIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline';
import { motion } from 'framer-motion';
import { toast } from 'react-hot-toast';

import Layout from '@/components/layout/Layout';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { nutritionService } from '@/services/nutrition';
import { CalorieCalculation, MacroCalculation, CalorieResult, MacroResult, BMIResult } from '@/types';
import { GENDER_OPTIONS, ACTIVITY_LEVEL_OPTIONS } from '@/utils/constants';

const calculationSchema = z.object({
  weight: z.number().min(30, 'Weight must be at least 30kg').max(300, 'Weight must be less than 300kg'),
  height: z.number().min(100, 'Height must be at least 100cm').max(250, 'Height must be less than 250cm'),
  age: z.number().min(13, 'Age must be at least 13').max(120, 'Age must be less than 120'),
  gender: z.enum(['MALE', 'FEMALE', 'OTHER']),
  activityLevel: z.enum(['SEDENTARY', 'LIGHTLY_ACTIVE', 'MODERATELY_ACTIVE', 'VERY_ACTIVE', 'EXTREMELY_ACTIVE']),
  goal: z.enum(['MUSCLE_GAIN', 'FAT_LOSS', 'MAINTENANCE']).optional(),
});

type CalculationForm = z.infer<typeof calculationSchema>;

export default function NutritionPage() {
  const [activeTab, setActiveTab] = useState<'calories' | 'macros' | 'bmi'>('calories');
  const [calorieResult, setCalorieResult] = useState<CalorieResult | null>(null);
  const [macroResult, setMacroResult] = useState<MacroResult | null>(null);
  const [bmiResult, setBmiResult] = useState<BMIResult | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<CalculationForm>({
    resolver: zodResolver(calculationSchema),
    defaultValues: {
      goal: 'MAINTENANCE',
    },
  });

  const watchedValues = watch();

  const onSubmit = async (data: CalculationForm) => {
    try {
      setIsLoading(true);
      
      if (activeTab === 'calories') {
        const result = await nutritionService.calculateCalories(data as CalorieCalculation);
        setCalorieResult(result);
      } else if (activeTab === 'macros') {
        if (!data.goal) {
          toast.error('Please select a goal for macro calculation');
          return;
        }
        const result = await nutritionService.calculateMacros(data as MacroCalculation);
        setMacroResult(result);
      } else if (activeTab === 'bmi') {
        const result = await nutritionService.calculateBMI({
          weight: data.weight,
          height: data.height,
          gender: data.gender,
        });
        setBmiResult(result);
      }
      
      toast.success('Calculation completed!');
    } catch (error: any) {
      toast.error(error.response?.data?.error || 'Calculation failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const tabs = [
    { id: 'calories', name: 'Calorie Calculator', icon: FireIcon },
    { id: 'macros', name: 'Macro Calculator', icon: ChartBarIcon },
    { id: 'bmi', name: 'BMI Calculator', icon: ScaleIcon },
  ];

  return (
    <Layout>
      <div className="py-8">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Nutrition Tools
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Calculate your daily calorie needs, macronutrient breakdown, and track your health metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Calculator Form */}
            <div className="lg:col-span-2">
              <Card>
                <Card.Header>
                  {/* Tab Navigation */}
                  <div className="flex space-x-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                    {tabs.map((tab) => (
                      <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id as any)}
                        className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                          activeTab === tab.id
                            ? 'bg-white dark:bg-gray-800 text-primary-600 dark:text-primary-400 shadow-sm'
                            : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                        }`}
                      >
                        <tab.icon className="h-4 w-4" />
                        <span className="hidden sm:inline">{tab.name}</span>
                      </button>
                    ))}
                  </div>
                </Card.Header>

                <Card.Content>
                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Basic Information */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Input
                        label="Weight (kg)"
                        type="number"
                        step="0.1"
                        error={errors.weight?.message}
                        {...register('weight', { valueAsNumber: true })}
                      />
                      
                      <Input
                        label="Height (cm)"
                        type="number"
                        error={errors.height?.message}
                        {...register('height', { valueAsNumber: true })}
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
                          {GENDER_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                              {option.label}
                            </option>
                          ))}
                        </select>
                        {errors.gender && (
                          <p className="mt-1 text-sm text-red-600">{errors.gender.message}</p>
                        )}
                      </div>
                    </div>

                    {/* Activity Level */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Activity Level
                      </label>
                      <div className="space-y-2">
                        {ACTIVITY_LEVEL_OPTIONS.map((option) => (
                          <label key={option.value} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                            <input
                              type="radio"
                              value={option.value}
                              {...register('activityLevel')}
                              className="text-primary-600 focus:ring-primary-500"
                            />
                            <div>
                              <div className="font-medium text-gray-900 dark:text-white">
                                {option.label}
                              </div>
                              <div className="text-sm text-gray-500 dark:text-gray-400">
                                {option.description}
                              </div>
                            </div>
                          </label>
                        ))}
                      </div>
                      {errors.activityLevel && (
                        <p className="mt-1 text-sm text-red-600">{errors.activityLevel.message}</p>
                      )}
                    </div>

                    {/* Goal Selection (for macros) */}
                    {activeTab === 'macros' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                          Fitness Goal
                        </label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                          {[
                            { value: 'MUSCLE_GAIN', label: 'Muscle Gain', description: 'Build lean muscle mass' },
                            { value: 'FAT_LOSS', label: 'Fat Loss', description: 'Lose body fat' },
                            { value: 'MAINTENANCE', label: 'Maintenance', description: 'Maintain current weight' },
                          ].map((goal) => (
                            <label key={goal.value} className="flex items-center space-x-3 p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 cursor-pointer">
                              <input
                                type="radio"
                                value={goal.value}
                                {...register('goal')}
                                className="text-primary-600 focus:ring-primary-500"
                              />
                              <div>
                                <div className="font-medium text-gray-900 dark:text-white">
                                  {goal.label}
                                </div>
                                <div className="text-xs text-gray-500 dark:text-gray-400">
                                  {goal.description}
                                </div>
                              </div>
                            </label>
                          ))}
                        </div>
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full"
                      size="lg"
                      loading={isLoading}
                    >
                      <CalculatorIcon className="h-5 w-5 mr-2" />
                      Calculate {activeTab === 'calories' ? 'Calories' : activeTab === 'macros' ? 'Macros' : 'BMI'}
                    </Button>
                  </form>
                </Card.Content>
              </Card>
            </div>

            {/* Results */}
            <div className="space-y-6">
              {/* Calorie Results */}
              {activeTab === 'calories' && calorieResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card>
                    <Card.Header>
                      <Card.Title className="flex items-center">
                        <FireIcon className="h-5 w-5 mr-2" />
                        Daily Calorie Needs
                      </Card.Title>
                    </Card.Header>
                    <Card.Content className="space-y-4">
                      <div className="grid grid-cols-1 gap-3">
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm font-medium">BMR (Base Metabolic Rate)</span>
                          <span className="font-bold">{calorieResult.bmr} cal</span>
                        </div>
                        <div className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <span className="text-sm font-medium">TDEE (Total Daily Energy)</span>
                          <span className="font-bold">{calorieResult.tdee} cal</span>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-gray-900 dark:text-white">Goal-Based Calories:</h4>
                        <div className="space-y-2">
                          <div className="flex justify-between items-center">
                            <Badge variant="success">Maintenance</Badge>
                            <span className="font-medium">{calorieResult.goals.maintenance} cal</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <Badge variant="primary">Muscle Gain</Badge>
                            <span className="font-medium">{calorieResult.goals.muscleGain} cal</span>
                          </div>
                          <div className="flex justify-between items-center">
                            <Badge variant="warning">Fat Loss</Badge>
                            <span className="font-medium">{calorieResult.goals.fatLoss} cal</span>
                          </div>
                        </div>
                      </div>
                    </Card.Content>
                  </Card>
                </motion.div>
              )}

              {/* Macro Results */}
              {activeTab === 'macros' && macroResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card>
                    <Card.Header>
                      <Card.Title className="flex items-center">
                        <ChartBarIcon className="h-5 w-5 mr-2" />
                        Macronutrient Breakdown
                      </Card.Title>
                    </Card.Header>
                    <Card.Content className="space-y-4">
                      <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                        <div className="text-2xl font-bold text-primary-600">
                          {macroResult.calories.goal} calories
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          Daily target for {macroResult.goal.toLowerCase().replace('_', ' ')}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                          <div>
                            <div className="font-medium">Protein</div>
                            <div className="text-sm text-gray-500">{macroResult.macros.protein.percentage}%</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{macroResult.macros.protein.grams}g</div>
                            <div className="text-sm text-gray-500">{macroResult.macros.protein.calories} cal</div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <div>
                            <div className="font-medium">Carbohydrates</div>
                            <div className="text-sm text-gray-500">{macroResult.macros.carbs.percentage}%</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{macroResult.macros.carbs.grams}g</div>
                            <div className="text-sm text-gray-500">{macroResult.macros.carbs.calories} cal</div>
                          </div>
                        </div>

                        <div className="flex justify-between items-center p-3 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                          <div>
                            <div className="font-medium">Fat</div>
                            <div className="text-sm text-gray-500">{macroResult.macros.fat.percentage}%</div>
                          </div>
                          <div className="text-right">
                            <div className="font-bold">{macroResult.macros.fat.grams}g</div>
                            <div className="text-sm text-gray-500">{macroResult.macros.fat.calories} cal</div>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <h4 className="font-medium mb-2">Tips:</h4>
                        <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                          {macroResult.recommendations.tips.map((tip, index) => (
                            <li key={index}>• {tip}</li>
                          ))}
                        </ul>
                      </div>
                    </Card.Content>
                  </Card>
                </motion.div>
              )}

              {/* BMI Results */}
              {activeTab === 'bmi' && bmiResult && (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card>
                    <Card.Header>
                      <Card.Title className="flex items-center">
                        <ScaleIcon className="h-5 w-5 mr-2" />
                        BMI Analysis
                      </Card.Title>
                    </Card.Header>
                    <Card.Content className="space-y-4">
                      <div className="text-center p-4 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
                        <div className="text-3xl font-bold text-primary-600">
                          {bmiResult.current.bmi}
                        </div>
                        <div className="text-sm text-gray-600 dark:text-gray-400">
                          {bmiResult.current.category}
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Current Weight</span>
                          <span className="font-bold">{bmiResult.current.weight} kg</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Ideal Weight</span>
                          <span className="font-bold">{bmiResult.ideal.weight} kg</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-medium">Difference</span>
                          <Badge variant={bmiResult.ideal.difference > 0 ? 'warning' : bmiResult.ideal.difference < 0 ? 'primary' : 'success'}>
                            {bmiResult.ideal.difference > 0 ? '+' : ''}{bmiResult.ideal.difference} kg
                          </Badge>
                        </div>
                      </div>

                      <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                        <h4 className="font-medium mb-2">Health Ranges:</h4>
                        <div className="text-sm space-y-1">
                          <div>Underweight: {bmiResult.healthRanges.underweight}</div>
                          <div>Normal: {bmiResult.healthRanges.normal}</div>
                          <div>Overweight: {bmiResult.healthRanges.overweight}</div>
                          <div>Obese: {bmiResult.healthRanges.obese}</div>
                        </div>
                      </div>

                      {bmiResult.recommendations.length > 0 && (
                        <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <h4 className="font-medium mb-2">Recommendations:</h4>
                          <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                            {bmiResult.recommendations.map((rec, index) => (
                              <li key={index}>• {rec}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </Card.Content>
                  </Card>
                </motion.div>
              )}

              {/* Quick Tips */}
              <Card>
                <Card.Header>
                  <Card.Title className="flex items-center">
                    <BeakerIcon className="h-5 w-5 mr-2" />
                    Nutrition Tips
                  </Card.Title>
                </Card.Header>
                <Card.Content>
                  <div className="text-sm text-gray-600 dark:text-gray-400 space-y-2">
                    <p>• Eat protein with every meal to maintain muscle mass</p>
                    <p>• Stay hydrated - aim for 8-10 glasses of water daily</p>
                    <p>• Include plenty of vegetables and fruits in your diet</p>
                    <p>• Time your carbs around your workouts for energy</p>
                    <p>• Get adequate sleep for optimal recovery</p>
                  </div>
                </Card.Content>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
