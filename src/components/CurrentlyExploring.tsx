import React from 'react';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';

const exploringTopics = [
  'AI Engineering',
  'Advanced System Design',
  'AWS Cloud Architecture',
  'Kubernetes',
];

export const CurrentlyExploring: React.FC = () => (
  <section aria-labelledby="exploring-heading" className="section-padding mx-auto max-w-6xl">
    <AnimatedContainer variant="slideUp">
      <div className="learning-card relative overflow-hidden rounded-xl border border-lavender/20 bg-lavender/[0.03] p-5 transition-colors sm:flex sm:items-center sm:justify-between sm:gap-6">
        <span aria-hidden="true" className="learning-shimmer absolute inset-x-0 top-0 h-px" />
        <div>
          <div className="flex flex-wrap items-center gap-3">
            <h2 id="exploring-heading" className="text-lg font-semibold text-slate-100">Currently exploring</h2>
            <span className="inline-flex items-center gap-2 rounded-full border border-lavender/30 bg-lavender/[0.08] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wide text-lavender">
              <span className="relative flex h-2 w-2">
                <span aria-hidden="true" className="learning-pulse absolute inset-0 rounded-full bg-lavender" />
                <span className="relative h-2 w-2 rounded-full bg-lavender" />
              </span>
              In Progress
            </span>
          </div>
          <p className="mt-2 text-sm text-slate-400">
            Building deeper knowledge in AI, advanced system design, AWS cloud architecture, and Kubernetes.
          </p>
        </div>
        <div className="mt-4 flex flex-wrap gap-2 sm:mt-0">
          {exploringTopics.map((topic) => (
            <span key={topic} className="inline-flex items-center gap-2 rounded-full border border-lavender/20 bg-lavender/[0.06] px-3 py-1.5 text-xs text-lavender transition-colors hover:border-lavender/50 hover:bg-lavender/10">
              <span aria-hidden="true" className="learning-indicator h-2 w-2 rounded-full border border-lavender border-t-transparent" />
              {topic}
            </span>
          ))}
        </div>
      </div>
    </AnimatedContainer>
  </section>
);
