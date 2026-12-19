'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';

export const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const filteredProjects = categoryFilter
    ? projects.filter((p) => p.category === categoryFilter)
    : projects;

  const categories = [...new Set(projects.map((p) => p.category))];
  const isFeatured = (featured: boolean) => featured ? 'featured' : 'standard';

  return (
    <section
      id="projects"
      className="section-padding max-w-6xl mx-auto relative"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-20 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />
      </div>

      <AnimatedContainer variant="slideUp" className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Featured Projects
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-cyan-500 to-violet-500 rounded-full mb-6" />

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCategoryFilter(null)}
            className={`px-4 py-2 rounded-lg transition-all ${
              categoryFilter === null
                ? 'bg-cyan-500 text-dark-900 font-semibold'
                : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
            }`}
          >
            All Projects
          </motion.button>
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCategoryFilter(category)}
              className={`px-4 py-2 rounded-lg transition-all ${
                categoryFilter === category
                  ? 'bg-cyan-500 text-dark-900 font-semibold'
                  : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
              }`}
            >
              {category}
            </motion.button>
          ))}
        </div>
      </AnimatedContainer>

      {/* Projects grid */}
      <div className="space-y-6">
        {filteredProjects.map((project, index) => (
          <AnimatedContainer
            key={project.id}
            variant="slideUp"
            delay={index * 0.1}
          >
            <motion.div
              className={`glass-dark rounded-xl border transition-all ${
                project.featured
                  ? 'border-cyan-500/50 hover:border-cyan-500 shadow-lg shadow-cyan-500/10'
                  : 'border-slate-700/50 hover:border-slate-600'
              }`}
            >
              <div className="p-6">
                {/* Header */}
                <button
                  onClick={() =>
                    setExpandedId(expandedId === project.id ? null : project.id)
                  }
                  className="w-full text-left"
                >
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-2xl font-bold text-slate-100">
                          {project.name}
                        </h3>
                        {project.featured && (
                          <span className="px-2 py-1 rounded text-xs font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/50">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-lg text-cyan-400 mb-1">
                        {project.subtitle}
                      </p>
                      <p className="text-sm text-slate-500">{project.year}</p>
                    </div>
                    <motion.div
                      animate={{
                        rotate: expandedId === project.id ? 180 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown
                        size={24}
                        className="text-cyan-400"
                      />
                    </motion.div>
                  </div>

                  {/* Description preview */}
                  <p className="text-slate-400 mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Technology tags */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {Object.entries(project.technologies)
                      .slice(0, 2)
                      .flatMap(([, techs]) => techs.slice(0, 3))
                      .map((tech, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 text-xs rounded bg-slate-800/50 text-slate-400 border border-slate-700/50"
                        >
                          {tech}
                        </span>
                      ))}
                    {Object.values(project.technologies).flat().length > 6 && (
                      <span className="px-2 py-1 text-xs rounded bg-slate-800/50 text-slate-400 border border-slate-700/50">
                        +{Object.values(project.technologies).flat().length - 6} more
                      </span>
                    )}
                  </div>
                </button>

                {/* Impact metrics for featured projects */}
                {project.featured && project.impact && (
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3 mb-4">
                    {project.impact.slice(0, 3).map((impact, i) => (
                      <div
                        key={i}
                        className="bg-cyan-500/5 rounded-lg p-3 border border-cyan-500/20"
                      >
                        <p className="text-sm text-cyan-300 font-semibold">
                          {impact}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Expanded content */}
              <AnimatePresence>
                {expandedId === project.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="border-t border-slate-700/50"
                  >
                    <div className="p-6 space-y-6">
                      {/* Full description */}
                      <div>
                        <h4 className="font-semibold text-slate-100 mb-2">
                          Overview
                        </h4>
                        <p className="text-slate-400 leading-relaxed">
                          {project.description}
                        </p>
                      </div>

                      {/* All impact metrics */}
                      {project.impact && (
                        <div>
                          <h4 className="font-semibold text-slate-100 mb-3">
                            Impact & Metrics
                          </h4>
                          <ul className="grid md:grid-cols-2 gap-2">
                            {project.impact.map((impact, i) => (
                              <li
                                key={i}
                                className="flex items-start gap-2 text-slate-400"
                              >
                                <span className="text-cyan-400 font-bold mt-1">
                                  ✓
                                </span>
                                <span>{impact}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Technologies */}
                      <div>
                        <h4 className="font-semibold text-slate-100 mb-3">
                          Technologies
                        </h4>
                        <div className="space-y-3">
                          {Object.entries(project.technologies).map(
                            ([category, techs]) => (
                              <div key={category}>
                                <p className="text-sm text-cyan-400 font-semibold mb-2 capitalize">
                                  {category}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {techs.map((tech, i) => (
                                    <span
                                      key={i}
                                      className="px-3 py-1 text-sm rounded-full bg-cyan-500/10 text-cyan-300 border border-cyan-500/30"
                                    >
                                      {tech}
                                    </span>
                                  ))}
                                </div>
                              </div>
                            )
                          )}
                        </div>
                      </div>

                      {/* Contributions */}
                      <div>
                        <h4 className="font-semibold text-slate-100 mb-3">
                          Key Contributions
                        </h4>
                        <ul className="space-y-2">
                          {project.contributions.map((contribution, i) => (
                            <li
                              key={i}
                              className="flex gap-3 text-slate-400"
                            >
                              <span className="text-violet-400 font-bold flex-shrink-0">
                                •
                              </span>
                              <span>{contribution}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Links */}
                      {project.links && (
                        <div className="flex flex-wrap gap-3 pt-4 border-t border-slate-700/50">
                          {Object.entries(project.links).map(([key, url]) => (
                            <a
                              key={key}
                              href={url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:border-cyan-500/60 hover:bg-cyan-500/20 transition-colors"
                            >
                              <span className="capitalize">{key}</span>
                              <ExternalLink size={14} />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </AnimatedContainer>
        ))}
      </div>
    </section>
  );
};
