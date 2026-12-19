import React from 'react';
import { skillsData } from '@/data/skills';
import { AnimatedContainer } from '@/components/animations/AnimatedContainer';
import { SpotlightCard } from '@/components/SpotlightCard';
import { TechnologyBadge } from '@/components/TechnologyBadge';

const aiCategoryNames = [
  'Generative AI & LLMs',
  'Spring AI & LLM Integration',
  'RAG & Document Processing',
  'Model Context Protocol (MCP)',
] as const;

const aiToolkit = aiCategoryNames.map((name) => {
  const category = skillsData[name];
  const skills = category.items
    .filter((item) => 'projects' in item && item.projects.includes('AI Document Intelligence'))
    .map((item) => item.name);

  return { name, skills };
});

export const AIEngineeringToolkit: React.FC = () => (
  <section id="ai-toolkit" className="section-padding mx-auto max-w-6xl">
    <AnimatedContainer variant="slideUp" className="mb-10">
      <h2 className="text-4xl font-bold md:text-5xl">AI Engineering Toolkit</h2>
      <p className="mt-4 max-w-3xl text-lg text-slate-400">
        AI, RAG, and MCP skills used in the AI-Powered Loan Document Intelligence personal project.
      </p>
      <div className="mt-6 h-1 w-12 rounded-full bg-gradient-to-r from-champagne to-espresso" />
    </AnimatedContainer>

    <div className="grid gap-5 md:grid-cols-2">
      {aiToolkit.map((category, index) => (
        <AnimatedContainer key={category.name} variant="slideUp" delay={index * 0.08}>
          <SpotlightCard className="glass-dark h-full rounded-xl border border-hairline p-6 transition-colors hover:border-champagne/40">
            <h3 className="mb-4 text-xl font-semibold text-slate-100">{category.name}</h3>
            <div className="flex flex-wrap gap-2">
              {category.skills.map((skill) => (
                <TechnologyBadge key={skill} label={skill} className="rounded-full border border-hairline bg-surface-raised/40 px-3 py-1.5 text-sm text-slate-300" />
              ))}
              {category.name === 'Spring AI & LLM Integration' && (
                <TechnologyBadge label="Structured Outputs" className="rounded-full border border-hairline bg-surface-raised/40 px-3 py-1.5 text-sm text-slate-300" />
              )}
              {category.name === 'RAG & Document Processing' && (
                <TechnologyBadge label="Grounded Responses" className="rounded-full border border-hairline bg-surface-raised/40 px-3 py-1.5 text-sm text-slate-300" />
              )}
            </div>
          </SpotlightCard>
        </AnimatedContainer>
      ))}
    </div>
  </section>
);
