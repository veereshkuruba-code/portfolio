'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Menu, X, Download, Moon, Sun } from 'lucide-react';
import { NAVIGATION_LINKS } from '@/lib/constants';
import { cn } from '@/lib/cn';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(true);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
    document.querySelector('meta[name="theme-color"]')?.setAttribute(
      'content',
      isDark ? '#0F0F12' : '#F5F2EA'
    );
  }, [isDark]);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = ['home', 'about', 'experience', 'projects', 'engineering', 'contact'];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Veeresh_K.pdf';
    link.download = 'Veeresh_K_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className={cn(
        'fixed top-0 w-full z-50 transition-all duration-300',
        scrolled
          ? 'bg-surface/90 backdrop-blur-md border-b border-hairline'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-shrink-0"
          >
            <Link href="/" className="text-2xl font-bold gradient-text">
              VK
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1">
            {NAVIGATION_LINKS.map((link) => (
              <motion.div key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    'px-3 py-2 rounded-lg transition-colors',
                    activeSection === link.href.slice(1)
                      ? 'text-champagne bg-champagne/10'
                      : 'text-slate-300 hover:text-champagne'
                  )}
                  onClick={() => setActiveSection(link.href.slice(1))}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Right side buttons */}
          <div className="flex items-center gap-2 sm:gap-4">
            {/* Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsDark((current) => !current)}
              className="p-2 rounded-lg text-silver hover:bg-surface-raised transition-colors"
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
            >
              {isDark ? (
                <Sun size={18} />
              ) : (
                <Moon size={18} />
              )}
            </motion.button>

            {/* Resume button */}
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleDownloadResume}
              className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-lg bg-champagne/10 text-champagne border border-champagne/40 hover:bg-champagne/15 transition-colors"
            >
              <Download size={16} />
              <span className="text-sm">Resume</span>
            </motion.button>

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg text-silver hover:bg-surface-raised"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X size={20} className="text-slate-300" />
              ) : (
                <Menu size={20} className="text-slate-300" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden border-t border-hairline"
          >
            <div className="px-2 py-4 space-y-2">
              {NAVIGATION_LINKS.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    'block px-3 py-2 rounded-lg transition-colors',
                    activeSection === link.href.slice(1)
                      ? 'text-champagne bg-champagne/10'
                      : 'text-slate-300 hover:text-champagne'
                  )}
                  onClick={() => {
                    setActiveSection(link.href.slice(1));
                    setIsOpen(false);
                  }}
                >
                  {link.label}
                </Link>
              ))}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleDownloadResume}
                className="w-full mt-4 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-champagne/10 text-champagne border border-champagne/40 hover:bg-champagne/15"
              >
                <Download size={16} />
                Download Resume
              </motion.button>
            </div>
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};
