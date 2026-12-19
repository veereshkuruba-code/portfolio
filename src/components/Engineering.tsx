'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { ENGINEERING_TOOLKIT } from '@/lib/constants';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';
import { SpotlightCard } from '@/components/SpotlightCard';
import { cn } from '@/lib/cn';
import { TechnologyIcon } from '@/components/TechnologyBadge';

export const Engineering: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredToolkit = ENGINEERING_TOOLKIT.filter((category) => {
    const matchesSearch =
      category.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      category.skills.some((skill) =>
        skill.toLowerCase().includes(searchQuery.toLowerCase())
      );
    const matchesCategory = !selectedCategory || category.name === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  return (
    <section
      id="engineering"
      className="section-padding max-w-6xl mx-auto relative"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-0 left-0 w-96 h-96 bg-champagne/5 rounded-full blur-3xl" />
      </div>

      <AnimatedContainer variant="slideUp" className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Engineering Toolkit
        </h2>
        <p className="text-lg text-slate-400 mb-6">
          Technologies and expertise acquired through 3 years of enterprise backend engineering
        </p>
        <div className="w-12 h-1 bg-gradient-to-r from-champagne to-espresso rounded-full" />
      </AnimatedContainer>

      {/* Search bar */}
      <AnimatedContainer variant="slideUp" delay={0.1} className="mb-8">
        <div className="relative">
          <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-500" size={18} />
          <input
            type="text"
            placeholder="Search technologies..."
            value={searchQuery}
            onChange={handleSearch}
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-surface-raised/50 border border-hairline text-foreground placeholder-slate-500 focus:outline-none focus:border-champagne/60 focus:ring-1 focus:ring-champagne/20 transition-all"
          />
        </div>
      </AnimatedContainer>

      {/* Category pills */}
      <AnimatedContainer variant="slideUp" delay={0.15} className="mb-8">
        <div className="flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(null)}
            className={cn('relative isolate rounded-lg px-4 py-2 font-medium transition-colors', selectedCategory === null ? 'text-ink' : 'text-slate-300 hover:text-foreground')}
          >
            {selectedCategory === null && <motion.span layoutId="engineering-category" className="absolute inset-0 z-0 rounded-lg bg-button-gold" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative z-10">All</span>
          </motion.button>
          {ENGINEERING_TOOLKIT.map((category) => (
            <motion.button
              key={category.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.name)}
              className={cn('relative isolate rounded-lg px-4 py-2 text-sm font-medium transition-colors', selectedCategory === category.name ? 'text-ink' : 'text-slate-300 hover:text-foreground')}
            >
              {selectedCategory === category.name && <motion.span layoutId="engineering-category" className="absolute inset-0 z-0 rounded-lg bg-button-gold" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className="relative z-10">{category.name}</span>
            </motion.button>
          ))}
        </div>
      </AnimatedContainer>

      {/* Toolkit grid */}
      {filteredToolkit.length > 0 ? (
        <motion.div
          layout
          className="grid md:grid-cols-2 gap-6"
        >
          {filteredToolkit.map((category, index) => (
            <AnimatedContainer
              key={category.name}
              variant="slideUp"
              delay={index * 0.08}
            >
              <SpotlightCard
                className="glass-dark rounded-xl p-6 border border-hairline hover:border-champagne/40 transition-all group h-full"
              >
                {/* Category name */}
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-champagne transition-colors mb-4">
                  {category.name}
                </h3>

                {/* Skills grid */}
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: skillIndex * 0.05 }}
                      whileHover={{ scale: 1.05, y: -2 }}
                      className="group inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-br from-champagne/15 to-lavender/10 text-lavender border border-champagne/20 hover:border-champagne/50 text-sm font-medium transition-all cursor-default"
                    >
                      <TechnologyIcon label={skill} />
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Skill count */}
                <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-700/50">
                  {category.skills.length} technologies
                </p>
              </SpotlightCard>
            </AnimatedContainer>
          ))}
        </motion.div>
      ) : (
        <AnimatedContainer variant="fadeIn" className="text-center py-12">
          <p className="text-slate-400 text-lg">
            No technologies found matching "{searchQuery}"
          </p>
        </AnimatedContainer>
      )}

    </section>
  );
};
