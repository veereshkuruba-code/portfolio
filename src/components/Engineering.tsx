'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Search } from 'lucide-react';
import { ENGINEERING_TOOLKIT } from '@/lib/constants';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';
import { cn } from '@/lib/cn';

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
        <div className="absolute top-0 left-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      </div>

      <AnimatedContainer variant="slideUp" className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Engineering Toolkit
        </h2>
        <p className="text-lg text-slate-400 mb-6">
          Technologies and expertise acquired through 3 years of enterprise backend engineering
        </p>
        <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full" />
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
            className="w-full pl-12 pr-4 py-3 rounded-xl bg-slate-800/50 border border-slate-700 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 focus:bg-slate-800 transition-all"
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
            className={cn(
              'px-4 py-2 rounded-lg transition-all font-medium',
              selectedCategory === null
                ? 'bg-cyan-500 text-dark-900'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            )}
          >
            All
          </motion.button>
          {ENGINEERING_TOOLKIT.map((category) => (
            <motion.button
              key={category.name}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setSelectedCategory(category.name)}
              className={cn(
                'px-4 py-2 rounded-lg transition-all font-medium text-sm',
                selectedCategory === category.name
                  ? 'bg-cyan-500 text-dark-900'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              )}
            >
              {category.name}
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
              <motion.div
                layout
                className="glass-dark rounded-xl p-6 border border-slate-700/50 hover:border-cyan-500/50 transition-all group h-full"
              >
                {/* Category name */}
                <h3 className="text-xl font-bold text-slate-100 group-hover:text-cyan-400 transition-colors mb-4">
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
                      className="px-3 py-1.5 rounded-lg bg-gradient-to-br from-cyan-500/20 to-violet-500/20 text-cyan-300 border border-cyan-500/30 hover:border-cyan-500/60 text-sm font-medium transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>

                {/* Skill count */}
                <p className="text-xs text-slate-500 mt-4 pt-4 border-t border-slate-700/50">
                  {category.skills.length} technologies
                </p>
              </motion.div>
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

      {/* Summary stats */}
      <AnimatedContainer variant="slideUp" delay={0.3} className="mt-16">
        <div className="grid md:grid-cols-3 gap-6">
          {[
            {
              label: 'Technology Categories',
              value: ENGINEERING_TOOLKIT.length,
            },
            {
              label: 'Total Technologies',
              value: ENGINEERING_TOOLKIT.reduce((acc, cat) => acc + cat.skills.length, 0),
            },
            {
              label: 'Years of Experience',
              value: '3+',
            },
          ].map((stat, index) => (
            <div
              key={index}
              className="glass rounded-xl p-6 text-center border border-cyan-500/20"
            >
              <p className="text-3xl md:text-4xl font-bold text-cyan-400 mb-2">
                {stat.value}
              </p>
              <p className="text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </AnimatedContainer>
    </section>
  );
};
