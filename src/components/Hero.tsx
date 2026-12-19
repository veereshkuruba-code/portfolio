'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArrowRight, ChevronDown, ExternalLink, Download } from 'lucide-react';
import { profileData } from '@/data/profile';
import { MagneticButton } from '@/components/animations/MagneticButton';

export const Hero: React.FC = () => {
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
        <div className="absolute top-20 left-10 w-72 h-72 bg-champagne/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-72 h-72 bg-lavender/10 rounded-full blur-3xl" />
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
            <div className="mb-6">
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-lavender/30 bg-lavender/[0.06] px-3 py-1.5 text-sm text-lavender">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-lavender opacity-40" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-lavender" />
                </span>
                {profileData.status}
              </p>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                {['Building reliable systems.', 'Engineering meaningful experiences.'].map((line, index) => (
                  <span key={line} className="block overflow-hidden pb-1">
                    <motion.span
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.65, delay: index * 0.16, ease: 'easeOut' }}
                      className="block"
                    >
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
            </div>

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
              className="flex flex-wrap items-center gap-3 sm:gap-4 mb-12"
            >
              <MagneticButton
                onClick={() => {
                  const element = document.getElementById('projects');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-6 py-3 rounded-lg bg-button-gold text-ink font-semibold hover:bg-[#D4AF37] hover:shadow-md hover:shadow-champagne/10 transition-all"
              >
                Explore Work
              </MagneticButton>

              <MagneticButton
                onClick={handleDownloadResume}
                className="px-5 py-3 rounded-lg bg-surface-raised/40 text-silver font-semibold border border-silver/40 hover:border-champagne/50 hover:bg-surface-raised/70 transition-colors flex items-center gap-2"
              >
                <Download size={18} />
                Download Resume
              </MagneticButton>

              <button
                onClick={() => {
                  const element = document.getElementById('contact');
                  element?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 px-3 py-3 text-slate-300 hover:text-lavender font-medium transition-colors"
              >
                Let&apos;s Connect <ArrowRight size={16} />
              </button>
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
                  className="text-slate-400 hover:text-champagne transition-colors flex items-center gap-1"
                >
                  <span className="capitalize">{key}</span>
                  <ExternalLink size={14} />
                </a>
              ))}
            </motion.div>
          </motion.div>

          {/* Right side - Editorial portrait */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="order-1 md:order-2 relative"
          >
            <motion.div
              className="portrait-stage group relative mx-auto w-full max-w-xs md:max-w-sm"
              initial="rest"
              whileHover="hover"
              variants={{ rest: {}, hover: {} }}
            >
              <motion.div
                aria-hidden="true"
                className="hero-portrait-aura pointer-events-none absolute -inset-8 rounded-[3rem] blur-3xl"
                animate={{ opacity: [0.65, 0.9, 0.65], scale: [1, 1.04, 1] }}
                transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
              />

              <div aria-hidden="true" className="pointer-events-none absolute -inset-4 z-0">
                <motion.div
                  className="portrait-frame-clip absolute inset-2 rotate-[-2deg] border border-champagne/45"
                  variants={{ rest: { x: 0, y: 0, rotate: -2 }, hover: { x: -10, y: 5, rotate: -4.5 } }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                />
                <motion.div
                  className="portrait-frame-clip absolute inset-0 rotate-[1.5deg] border border-lavender/35"
                  variants={{ rest: { x: 0, y: 0, rotate: 1.5 }, hover: { x: 9, y: -5, rotate: 3.5 } }}
                  transition={{ type: 'spring', stiffness: 180, damping: 20 }}
                />
              </div>

              <motion.div
                className="hero-portrait-frame relative z-10 border border-white/10 bg-surface/70 p-1.5 shadow-2xl shadow-black/30"
                variants={{ rest: { rotate: -1 }, hover: { rotate: 0, scale: 1.025 } }}
                transition={{ type: 'spring', stiffness: 220, damping: 22 }}
              >
                <div className="portrait-frame-clip relative aspect-[3/4] overflow-hidden">
                  <Image
                    // src="/images/Veeresh_K.webp"
                     src="/images/Veeresh_K_Professional.png"
                    alt={profileData.name}
                    fill
                    priority
                    sizes="(min-width: 768px) 400px, 85vw"
                    className="object-cover object-center"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111110]/25 via-transparent to-transparent" />
                </div>
              </motion.div>

              <div className="relative z-10 mt-5 flex items-end justify-between gap-4 font-mono">
                <div>
                  <p className="text-sm font-semibold tracking-[0.18em] text-slate-200">
                    {profileData.name.toUpperCase()}
                  </p>
                  <p className="mt-1 text-[10px] leading-relaxed tracking-[0.12em] text-silver sm:text-xs">
                    03 YEARS / BUILDING FOR THE REAL WORLD
                  </p>
                </div>
                <p className="shrink-0 text-right text-[10px] leading-relaxed tracking-wider text-lavender sm:text-xs">
                  12.9716° N
                  <br />
                  77.5946° E
                </p>
              </div>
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
            className="text-slate-500 hover:text-champagne cursor-pointer"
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
