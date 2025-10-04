'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import Button from '@/components/ui/Button';
import { useAuth } from '@/store/authStore';

const CTASection: React.FC = () => {
  const { isAuthenticated } = useAuth();

  return (
    <section className="py-16 lg:py-24 bg-gradient-to-br from-primary-600 via-primary-700 to-secondary-600 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 bg-black/10">
        <div className="absolute inset-0 bg-[url('/images/cta-pattern.svg')] opacity-10" />
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="space-y-8"
        >
          {/* Headline */}
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight">
            Ready to Start Your{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              Transformation
            </span>
            ?
          </h2>

          {/* Subheadline */}
          <p className="text-lg md:text-xl text-primary-100 max-w-2xl mx-auto">
            Join thousands of fitness enthusiasts who have already transformed their lives. 
            Start your journey today with our comprehensive fitness platform.
          </p>

          {/* Features List */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
            {[
              { icon: '🎯', title: 'Personalized Plans', desc: 'Tailored to your goals' },
              { icon: '📊', title: 'Track Progress', desc: 'See your improvements' },
              { icon: '💪', title: 'Expert Guidance', desc: 'Professional support' },
            ].map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="text-4xl mb-3">{feature.icon}</div>
                <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                <p className="text-primary-200 text-sm">{feature.desc}</p>
              </motion.div>
            ))}
          </div>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            {isAuthenticated ? (
              <>
                <Link href="/exercises">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary-600 hover:bg-gray-50 shadow-lg px-8 py-4 text-lg font-semibold"
                  >
                    Explore Exercises
                  </Button>
                </Link>
                <Link href="/workout-plans">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold"
                  >
                    View Workout Plans
                  </Button>
                </Link>
              </>
            ) : (
              <>
                <Link href="/auth/register">
                  <Button 
                    size="lg" 
                    className="bg-white text-primary-600 hover:bg-gray-50 shadow-lg px-8 py-4 text-lg font-semibold"
                  >
                    Get Started Free
                  </Button>
                </Link>
                <Link href="/auth/login">
                  <Button 
                    size="lg" 
                    variant="outline"
                    className="border-2 border-white text-white hover:bg-white/10 px-8 py-4 text-lg font-semibold"
                  >
                    Sign In
                  </Button>
                </Link>
              </>
            )}
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            viewport={{ once: true }}
            className="pt-8 border-t border-white/20"
          >
            <p className="text-primary-200 text-sm mb-4">
              Trusted by fitness professionals worldwide
            </p>
            <div className="flex justify-center items-center space-x-8 opacity-60">
              {/* Placeholder for partner logos */}
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-16 h-8 bg-white/20 rounded" />
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-20 left-10 bg-yellow-400 text-yellow-900 px-3 py-2 rounded-lg text-sm font-medium shadow-lg hidden lg:block"
      >
        🔥 Hot
      </motion.div>

      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 1.5 }}
        className="absolute bottom-20 right-10 bg-green-400 text-green-900 px-3 py-2 rounded-lg text-sm font-medium shadow-lg hidden lg:block"
      >
        ✨ New
      </motion.div>
    </section>
  );
};

export default CTASection;
