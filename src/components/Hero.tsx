'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ChevronDown, ExternalLink, Download } from 'lucide-react';
import { profileData, heroKeywords } from '@/data/profile';
import { AnimatedText } from '@/components/animations/AnimatedText';
import { MagneticButton } from '@/components/animations/MagneticButton';

export const Hero: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = React.useState<number | null>(null);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Veeresh_K.pdf';
    link.download = 'Veeresh_K_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center pt-24 pb-20 px-4 relative overflow-hidden"
    >
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-20 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Left side - Text content */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-2 md:order-1"
          >
            {/* Main headline */}
            <AnimatedText
              className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              stagger
            >
              Building reliable systems. Engineering meaningful experiences.
            </AnimatedText>

            {/* Supporting text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mb-8 space-y-2"
            >
              <p className="text-lg text-slate-400">
                {profileData.title}
              </p>
              <div className="flex flex-wrap gap-4 text-sm text-slate-500">
                <span>📍 {profileData.location}</span>
                <span>🏢 {profileData.currentCompany}</span>
                <span>⚡ {profileData.experience} of experience</span>
              </div>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="flex flex-wrap gap-4 mb-12"
            >
              <MagneticButton
                onClick={() => {
                  const element = document.getElementById('projects');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-cyan-500 text-dark-900 font-semibold hover:bg-cyan-400 transition-colors"
              >
                Explore Work
              </MagneticButton>

              <MagneticButton
                onClick={handleDownloadResume}
                className="px-6 py-3 rounded-lg bg-slate-800 text-slate-200 font-semibold border border-slate-700 hover:border-cyan-500/50 hover:bg-slate-700/50 transition-colors flex items-center gap-2"
              >
                <Download size={18} />
                Download Resume
              </MagneticButton>

              <MagneticButton
                onClick={() => {
                  const element = document.getElementById('contact');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-violet-500/10 text-violet-300 font-semibold border border-violet-500/50 hover:bg-violet-500/20 transition-colors"
              >
                Let's Connect
              </MagneticButton>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex gap-4"
            >
              {Object.entries(profileData.socials).map(([key, url]) => (
                <a
                  key={key}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-slate-400 hover:text-cyan-400 transition-colors flex items-center gap-1"
                >
                  <span className="capitalize">{key}</span>
                  <ExternalLink size={14} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Portrait and keywords */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-1 md:order-2 relative"
          >
            {/* Portrait container */}
            <div className="relative mx-auto max-w-xs md:max-w-sm">
              {/* Background glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-violet-500/20 blur-2xl" />

              {/* Image wrapper */}
              <motion.div
                className="relative rounded-2xl overflow-hidden border border-cyan-500/20 shadow-2xl"
                whileHover={{ scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 10 }}
              >
                <Image
                  src="/shared_image.jpg"
                  alt={profileData.name}
                  width={400}
                  height={500}
                  priority
                  className="w-full h-auto object-cover"
                />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent" />
              </motion.div>
            </div>

            {/* Animated keywords */}
            <motion.div
              className="absolute inset-0 pointer-events-none"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
            >
              {heroKeywords.map((keyword, index) => (
                <motion.div
                  key={index}
                  className="absolute text-xs md:text-sm font-mono text-cyan-400/60 whitespace-nowrap"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.8 + index * 0.08,
                    duration: 0.6,
                  }}
                  onMouseEnter={() => setHoveredIndex(index)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{
                    left: `${Math.cos((index / heroKeywords.length) * Math.PI * 2) * 120 + 150}px`,
                    top: `${Math.sin((index / heroKeywords.length) * Math.PI * 2) * 150 + 200}px`,
                  }}
                >
                  <motion.span
                    animate={{
                      scale: hoveredIndex === index ? 1.2 : 1,
                      color: hoveredIndex === index ? '#06b6d4' : '#22d3ee',
                    }}
                    className="inline-block px-2 py-1 rounded border border-current/30"
                  >
                    {keyword}
                  </motion.span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 flex justify-center"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="text-slate-500 hover:text-cyan-400 cursor-pointer"
            onClick={() => {
              document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <ChevronDown size={24} />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};
