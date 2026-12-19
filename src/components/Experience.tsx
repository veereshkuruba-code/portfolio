'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';
import { SpotlightCard } from '@/components/SpotlightCard';

const EXPERIENCE_DATA = [
  {
    id: 1,
    title: 'Backend & Full-Stack Engineering',
    items: [
      'Architected multi-tenant microservices ecosystem for enterprise lending platform',
      'Built REST APIs with Spring Boot following SOLID principles and clean code practices',
      'Developed React components with TypeScript for loan processing workflows',
      'Implemented server-side pagination and advanced filtering for large datasets',
      'Designed database schemas for optimal query performance',
    ],
  },
  {
    id: 2,
    title: 'API Gateway & Security',
    items: [
      'Enhanced Spring Cloud Gateway for routing across 18+ microservices',
      'Implemented JWT and OAuth 2.0 authentication mechanisms',
      'Integrated HashiCorp Vault for secure secret management',
      'Applied RBAC (Role-Based Access Control) for fine-grained permissions',
      'Secured API endpoints with request validation and sanitization',
    ],
  },
  {
    id: 3,
    title: 'Distributed Systems & Event-Driven',
    items: [
      'Implemented Apache Kafka for event streaming with 300K+ events/day',
      'Applied Outbox Pattern for guaranteed message delivery',
      'Designed Saga pattern for distributed transactions across services',
      'Built event sourcing for audit trails and business intelligence',
    ],
  },
  {
    id: 4,
    title: 'Performance & Database',
    items: [
      'Optimized API latency from 2s to 800ms (60% improvement) through query profiling',
      'Eliminated N+1 query problems using JPA eager loading and projections',
      'Implemented Redis caching strategy (cache-aside pattern) for session and master data',
      'Designed database indexes for high-throughput scenarios',
      'Tuned SQL Server and PostgreSQL for production workloads',
    ],
  },
  {
    id: 5,
    title: 'Integrations & Resilience',
    items: [
      'Integrated 7+ third-party services: CRIF, Highmark, DigiLocker, Surepass, Karza, etc.',
      'Implemented Resilience4j for circuit breakers, retries, and bulkhead patterns',
      'Applied idempotency keys for safe API retries',
      'Built dead-letter queues for failed message handling',
      'Designed fallback strategies for external API failures',
    ],
  },
  {
    id: 6,
    title: 'Observability & Production',
    items: [
      'Implemented OpenTelemetry for distributed tracing across microservices',
      'Set up Prometheus metrics collection and Grafana dashboards',
      'Configured Loki for centralized log aggregation and querying',
      'Built Tempo for trace visualization and performance analysis',
      'Reduced investigation time from 3 hours to 30-45 minutes',
    ],
  },
  {
    id: 7,
    title: 'Engineering Practices',
    items: [
      'Advocated for test-driven development with Mockito and JUnit',
      'Implemented contract testing for API reliability',
      'Set up CI/CD pipelines with Jenkins for automated deployments',
      'Practiced code reviews and architectural discussions',
      'Mentored junior engineers on microservices and system design patterns',
    ],
  },
  {
    id: 8,
    title: 'Collaboration & Delivery',
    items: [
      'Partnered with product and business analysts to gather requirements and translate lending rules into technical specifications',
      'Contributed to sprint planning, backlog grooming, and Agile/Scrum ceremonies',
      'Worked with QA teams on test case reviews, API contract verification, defect triage, and UAT support',
      'Coordinated with DevOps and platform teams on CI/CD deployments, environment setup, production releases, and incident troubleshooting',
      'Defined API contracts and OpenAPI specifications with frontend engineers',
      'Reviewed query plans and schema changes with database engineers',
      'Contributed to code reviews, junior engineer mentoring, root cause analysis, and performance tuning',
    ],
  },
];

export const Experience: React.FC = () => {
  const [expandedId, setExpandedId] = useState<number | null>(1);

  return (
    <section
      id="experience"
      className="section-padding max-w-6xl mx-auto relative"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10 opacity-20">
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-champagne/5 rounded-full blur-3xl" />
      </div>

      <AnimatedContainer variant="slideUp" className="mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4">
          Professional Experience
        </h2>
        <p className="text-lg text-slate-400 mb-4">
          Craft Silicon Pvt. Ltd. | Software Development Engineer
        </p>
        <div className="w-12 h-1 bg-gradient-to-r from-champagne to-espresso rounded-full" />
      </AnimatedContainer>

      {/* Timeline */}
      <div className="space-y-3">
        {EXPERIENCE_DATA.map((category, index) => (
          <AnimatedContainer
            key={category.id}
            variant="slideUp"
            delay={index * 0.1}
          >
            <motion.div
              className="group"
              layout
            >
              <motion.button
                onClick={() =>
                  setExpandedId(expandedId === category.id ? null : category.id)
                }
                className="w-full text-left"
              >
                <SpotlightCard className="glass hover:glass-dark rounded-xl p-6 transition-all cursor-pointer border border-hairline hover:border-champagne/40 group">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-slate-100 group-hover:text-champagne transition-colors">
                        {category.title}
                      </h3>
                      <p className="text-sm text-slate-500 mt-1">
                        {category.items.length} key responsibilities
                      </p>
                    </div>
                    <motion.div
                      animate={{
                        rotate: expandedId === category.id ? 180 : 0,
                      }}
                      transition={{ duration: 0.3 }}
                    >
                      <ChevronDown
                        size={24}
                        className="text-champagne group-hover:text-lavender"
                      />
                    </motion.div>
                  </div>
                </SpotlightCard>
              </motion.button>

              <AnimatePresence>
                {expandedId === category.id && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-2 ml-4 border-l-2 border-champagne/30"
                  >
                    <ul className="space-y-2 pl-6 py-4">
                      {category.items.map((item, itemIndex) => (
                        <motion.li
                          key={itemIndex}
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: itemIndex * 0.05 }}
                          className="flex gap-3"
                        >
                          <span className="text-champagne font-bold flex-shrink-0 mt-1">
                            •
                          </span>
                          <span className="text-slate-300 leading-relaxed">
                            {item}
                          </span>
                        </motion.li>
                      ))}
                    </ul>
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
