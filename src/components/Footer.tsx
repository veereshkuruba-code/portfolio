'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, ArrowUp } from 'lucide-react';
import { profileData } from '@/data/profile';
import { FOOTER_QUICK_LINKS, SOCIAL_LINKS } from '@/lib/constants';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative bg-slate-900/50 border-t border-slate-700/50 backdrop-blur-sm">
      {/* Background gradient */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute bottom-0 left-1/2 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          {/* Brand section */}
          <AnimatedContainer variant="slideUp">
            <div>
              <Link href="/" className="inline-block mb-4">
                <span className="text-2xl font-bold gradient-text">VK</span>
              </Link>
              <div className="space-y-2 text-sm text-slate-400">
                <p className="font-semibold text-slate-200">{profileData.name}</p>
                <p>{profileData.title}</p>
                <p className="flex items-center gap-1">
                  📍 {profileData.location}
                </p>
              </div>
            </div>
          </AnimatedContainer>

          {/* Quick links */}
          <AnimatedContainer variant="slideUp" delay={0.1}>
            <div>
              <h3 className="font-semibold text-slate-100 mb-4">Navigation</h3>
              <ul className="space-y-2">
                {FOOTER_QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-slate-400 hover:text-cyan-400 transition-colors text-sm"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedContainer>

          {/* Connect section */}
          <AnimatedContainer variant="slideUp" delay={0.2}>
            <div>
              <h3 className="font-semibold text-slate-100 mb-4">Connect</h3>
              <ul className="space-y-2">
                {SOCIAL_LINKS.map((link) => (
                  <li key={link.name}>
                    <a
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-slate-400 hover:text-cyan-400 transition-colors text-sm flex items-center gap-1"
                    >
                      {link.name}
                      <ExternalLink size={12} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </AnimatedContainer>

          {/* CTA section */}
          <AnimatedContainer variant="slideUp" delay={0.3}>
            <div>
              <h3 className="font-semibold text-slate-100 mb-4">Let's Work Together</h3>
              <p className="text-slate-400 text-sm mb-4">
                Have a project or opportunity in mind? Let's connect!
              </p>
              <a
                href={`mailto:${profileData.email}`}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/50 hover:bg-cyan-500/20 hover:border-cyan-500 transition-colors text-sm font-medium"
              >
                Get in Touch
                <ExternalLink size={14} />
              </a>
            </div>
          </AnimatedContainer>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700/50 py-8">
          <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
            {/* Copyright */}
            <AnimatedContainer variant="fadeIn">
              <p className="text-sm text-slate-500">
                © {currentYear} {profileData.name}. All rights reserved.
              </p>
            </AnimatedContainer>

            {/* Back to top button */}
            <AnimatedContainer variant="fadeIn">
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={scrollToTop}
                className="p-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:border-cyan-500/60 hover:bg-cyan-500/20 transition-colors inline-flex items-center justify-center"
                aria-label="Back to top"
              >
                <ArrowUp size={18} />
              </motion.button>
            </AnimatedContainer>
          </div>
        </div>

        {/* Footer note */}
        <AnimatedContainer variant="fadeIn" delay={0.1} className="text-center">
          <p className="text-xs text-slate-600">
            Designed & developed with ❤️ using Next.js, TypeScript, Tailwind CSS, and Framer Motion
          </p>
        </AnimatedContainer>
      </div>
    </footer>
  );
};
