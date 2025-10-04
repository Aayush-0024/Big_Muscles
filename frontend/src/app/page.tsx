import React from 'react';
import Layout from '@/components/layout/Layout';
import HeroSection from '@/components/home/HeroSection';
import FeaturesSection from '@/components/home/FeaturesSection';
import PopularExercisesSection from '@/components/home/PopularExercisesSection';
import WorkoutPlansSection from '@/components/home/WorkoutPlansSection';
import TestimonialsSection from '@/components/home/TestimonialsSection';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <Layout>
      <HeroSection />
      <FeaturesSection />
      <PopularExercisesSection />
      <WorkoutPlansSection />
      <TestimonialsSection />
      <CTASection />
    </Layout>
  );
}
