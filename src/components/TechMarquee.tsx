import React from 'react';
import { TechnologyBadge } from '@/components/TechnologyBadge';

const coreStack = [
  'Java 21',
  'Spring Boot',
  'Microservices',
  'Apache Kafka',
  'AWS',
  'React',
  'TypeScript',
  'PostgreSQL',
  'SQL Server',
  'Docker',
  'OpenTelemetry',
  'Spring AI',
  'OAuth 2.0',
  'System Design',
  'Redis',
];

const MarqueeRow: React.FC<{ reverse?: boolean }> = ({ reverse = false }) => (
  <div className="tech-marquee-row flex w-max py-2" data-reverse={reverse}>
    {[0, 1].map((copy) => (
      <div
        key={copy}
        aria-hidden={copy === 1}
        className="flex shrink-0 gap-3 pr-3"
      >
        {coreStack.map((technology) => (
          <TechnologyBadge
            key={`${copy}-${technology}`}
            label={technology}
            className="whitespace-nowrap rounded-full border border-hairline bg-surface-raised/40 px-4 py-2 text-sm text-slate-300 transition-colors hover:border-champagne/40 hover:text-champagne hover:shadow-sm hover:shadow-champagne/10"
          />
        ))}
      </div>
    ))}
  </div>
);

export const TechMarquee: React.FC = () => (
  <section aria-label="Technology stack" className="relative mx-auto max-w-6xl overflow-hidden py-5">
    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-canvas to-transparent sm:w-24" />
    <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-canvas to-transparent sm:w-24" />
    <div className="overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_7%,black_93%,transparent)]">
      <MarqueeRow />
      <MarqueeRow reverse />
    </div>
  </section>
);
