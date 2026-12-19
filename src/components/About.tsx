'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { aboutContent } from '@/data/profile';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';

export const About: React.FC = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 10 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section
      id="about"
      className="section-padding max-w-6xl mx-auto relative"
    >
      {/* Background elements */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      <AnimatedContainer variant="slideUp" className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          {aboutContent.heading}
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full" />
      </AnimatedContainer>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Main content */}
        <div className="lg:col-span-2 space-y-6">
          {aboutContent.paragraphs.map((paragraph, index) => (
            <AnimatedContainer
              key={index}
              variant="slideUp"
              delay={index * 0.1}
            >
              <p className="text-lg text-slate-400 leading-relaxed">
                {paragraph}
              </p>
            </AnimatedContainer>
          ))}
        </div>

        {/* Sidebar - Interests and Philosophy */}
        <div className="space-y-8">
          {/* Interests */}
          <AnimatedContainer variant="slideInRight" delay={0.3}>
            <div className="glass rounded-xl p-6">
              <h3 className="text-xl font-bold mb-4 text-slate-100">
                Interests
              </h3>
              <motion.div
                variants={containerVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="flex flex-wrap gap-2"
              >
                {aboutContent.interests.map((interest, index) => (
                  <motion.span
                    key={index}
                    variants={itemVariants}
                    className="px-3 py-1 rounded-full text-sm bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500/60 hover:bg-cyan-500/20 transition-colors cursor-default"
                  >
                    {interest}
                  </motion.span>
                ))}
              </motion.div>
            </div>
          </AnimatedContainer>

          {/* Philosophy */}
          <AnimatedContainer variant="slideInRight" delay={0.5}>
            <div className="glass-dark rounded-xl p-6 border-l-4 border-violet-500">
              <h3 className="text-sm font-semibold text-violet-400 uppercase mb-3 tracking-wider">
                Working Philosophy
              </h3>
              <p className="text-slate-300 italic leading-relaxed">
                "{aboutContent.philosophy}"
              </p>
            </div>
          </AnimatedContainer>
        </div>
      </div>
    </section>
  );
};
