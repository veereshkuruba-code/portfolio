'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { projects } from '@/data/projects';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';
import { SpotlightCard } from '@/components/SpotlightCard';
import { TechnologyBadge } from '@/components/TechnologyBadge';

const architectureFlows: Record<string, string[]> = {
  Nimble: ['Client', 'API Gateway', 'Kafka Outbox', 'LMS'],
  GLOW: ['React workflow', 'Spring Boot', 'SQL Server'],
  'Enterprise SSO & Identity Provider': ['Client applications', 'Identity Provider', 'OAuth / OIDC / SAML', 'Redis Pub/Sub'],
  'AI-Powered Loan Document Intelligence': ['S3 / SQS ingestion', 'PDF processing', 'Embeddings', 'PostgreSQL / pgvector'],
};

export const Projects: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(null);
  const [categoryFilter, setCategoryFilter] = useState<string | null>(null);

  const filteredProjects = categoryFilter
    ? projects.filter((p) => p.category === categoryFilter)
    : projects;

  const categories = [...new Set(projects.map((p) => p.category))];

  return (
    <section
      id="projects"
      className="section-padding max-w-6xl mx-auto relative"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute top-20 right-0 w-96 h-96 bg-lavender/5 rounded-full blur-3xl" />
      </div>

      <AnimatedContainer variant="slideUp" className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Featured Projects
        </h2>
        <div className="w-12 h-1 bg-gradient-to-r from-champagne to-espresso rounded-full mb-6" />

        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setCategoryFilter(null)}
            className={`relative isolate rounded-lg px-4 py-2 transition-colors ${
              categoryFilter === null
                ? 'text-ink font-semibold'
                : 'text-slate-300 hover:text-foreground'
            }`}
          >
            {categoryFilter === null && <motion.span layoutId="project-category" className="absolute inset-0 z-0 rounded-lg bg-button-gold" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
            <span className="relative z-10">All Projects</span>
          </motion.button>
          {categories.map((category) => (
            <motion.button
              key={category}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setCategoryFilter(category)}
              className={`relative isolate rounded-lg px-4 py-2 transition-colors ${
                categoryFilter === category
                  ? 'text-ink font-semibold'
                  : 'text-slate-300 hover:text-foreground'
              }`}
            >
              {categoryFilter === category && <motion.span layoutId="project-category" className="absolute inset-0 z-0 rounded-lg bg-button-gold" transition={{ type: 'spring', stiffness: 380, damping: 30 }} />}
              <span className="relative z-10">{category}</span>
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
            <motion.div whileHover={{ y: -4 }} transition={{ duration: 0.2 }}>
              <SpotlightCard
                className={`glass-dark rounded-xl border transition-all ${
                project.featured
                  ? 'border-champagne/40 hover:border-champagne shadow-md shadow-black/10'
                  : 'border-hairline hover:border-silver/50'
              } rounded-xl`}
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
                          <span className="px-2 py-1 rounded text-xs font-semibold bg-champagne/10 text-champagne border border-champagne/30">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="text-lg text-champagne mb-1">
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
                        className="text-champagne"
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
                        <TechnologyBadge
                          key={i}
                          label={tech}
                          className="px-2 py-1 text-xs rounded bg-surface-raised/50 text-slate-400 border border-hairline"
                        />
                      ))}
                    {Object.values(project.technologies).flat().length > 6 && (
                      <span className="px-2 py-1 text-xs rounded bg-surface-raised/50 text-slate-400 border border-hairline">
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
                        className="bg-champagne/[0.04] rounded-lg p-3 border border-champagne/15"
                      >
                        <p className="text-sm text-champagne font-semibold">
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
                      {architectureFlows[project.name] && (
                        <div className="rounded-xl border border-champagne/15 bg-champagne/[0.03] p-4">
                                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-champagne">Architecture preview</p>
                          <div className="flex flex-wrap items-center gap-2">
                            {architectureFlows[project.name].map((step, stepIndex) => (
                              <React.Fragment key={step}>
                                {stepIndex > 0 && <span aria-hidden="true" className="text-espresso">→</span>}
                                <TechnologyBadge label={step} className="rounded-md border border-hairline bg-surface-raised/40 px-2.5 py-1.5 text-xs text-slate-300" />
                              </React.Fragment>
                            ))}
                          </div>
                        </div>
                      )}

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
                                <span className="text-champagne font-bold mt-1">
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
                                <p className="text-sm text-champagne font-semibold mb-2 capitalize">
                                  {category}
                                </p>
                                <div className="flex flex-wrap gap-2">
                                  {techs.map((tech, i) => (
                                    <TechnologyBadge
                                      key={i}
                                      label={tech}
                                      className="px-3 py-1 text-sm rounded-full bg-champagne/10 text-champagne border border-champagne/25"
                                    />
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
                              <span className="text-espresso font-bold flex-shrink-0">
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
                              className="flex items-center gap-2 px-4 py-2 rounded-lg bg-champagne/10 text-champagne border border-champagne/25 hover:border-champagne/50 hover:bg-champagne/15 transition-colors"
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
              </SpotlightCard>
            </motion.div>
          </AnimatedContainer>
        ))}
      </div>
    </section>
  );
};
