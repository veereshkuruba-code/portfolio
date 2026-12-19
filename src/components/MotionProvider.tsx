'use client';

import React, { ReactNode } from 'react';
import { motion, MotionConfig, useScroll, useSpring } from 'framer-motion';

const ScrollProgress: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 100, damping: 30, restDelta: 0.001 });

  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-champagne"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
};

export const MotionProvider: React.FC<{ children: ReactNode }> = ({ children }) => (
  <MotionConfig reducedMotion="user">
    <ScrollProgress />
    {children}
  </MotionConfig>
);
