import React from 'react';
import { SYSTEM_DESIGN_CONCEPTS } from '@/lib/constants';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';
import { SpotlightCard } from '@/components/SpotlightCard';
import { TechnologyBadge } from '@/components/TechnologyBadge';

export const SystemDesignToolkit: React.FC = () => (
  <section id="system-design" className="section-padding mx-auto max-w-6xl">
    <AnimatedContainer variant="slideUp" className="mb-10">
      <h2 className="text-4xl font-bold md:text-5xl">System Design</h2>
      <p className="mt-4 max-w-3xl text-lg text-slate-400">
        Architecture, reliability, data consistency, and scaling concepts.
      </p>
      <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-champagne to-espresso" />
    </AnimatedContainer>

    <div className="grid gap-5 md:grid-cols-2">
      {SYSTEM_DESIGN_CONCEPTS.map((group, index) => (
        <AnimatedContainer key={group.group} variant="slideUp" delay={index * 0.08}>
          <SpotlightCard className="glass-dark h-full rounded-xl border border-hairline p-6 transition-colors hover:border-champagne/40">
            <h3 className="mb-4 text-xl font-semibold text-slate-100">{group.group}</h3>
            <div className="flex flex-wrap gap-2">
              {group.topics.map((topic) => (
                <TechnologyBadge key={topic} label={topic} className="rounded-full border border-hairline bg-surface-raised/40 px-3 py-1.5 text-sm text-slate-300" />
              ))}
            </div>
          </SpotlightCard>
        </AnimatedContainer>
      ))}
    </div>
  </section>
);
