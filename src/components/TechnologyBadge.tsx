import React, { type CSSProperties } from 'react';
import type { IconType } from 'react-icons';
import {
  SiApache,
  SiApachekafka,
  SiApachemaven,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiGrafana,
  SiGradle,
  SiIntellijidea,
  SiJenkins,
  SiJunit5,
  SiKubernetes,
  SiLinux,
  SiNginx,
  SiNextdotjs,
  SiOpentelemetry,
  SiPostgresql,
  SiPostman,
  SiPrometheus,
  SiReact,
  SiRedis,
  SiSpring,
  SiSpringboot,
  SiSpringsecurity,
  SiTailwindcss,
  SiTanstack,
  SiTypescript,
} from 'react-icons/si';
import { DiAws, DiJava } from 'react-icons/di';
import { VscVscode } from 'react-icons/vsc';
import { FaDatabase } from 'react-icons/fa6';
import {
  Activity,
  Brain,
  CircleDot,
  Code2,
  Layers,
  Network,
  Send,
  Shield,
  Workflow,
  type LucideIcon,
} from 'lucide-react';

type TechIconDefinition = {
  icon: IconType | LucideIcon;
  color: string;
};

const brandIcons: Array<[RegExp, TechIconDefinition]> = [
  [/\bjava\b|\bjdk\b/i, { icon: DiJava, color: '#f89820' }],
  [/spring\s*boot/i, { icon: SiSpringboot, color: '#6db33f' }],
  [/spring\s*security/i, { icon: SiSpringsecurity, color: '#6db33f' }],
  [/spring/i, { icon: SiSpring, color: '#6db33f' }],
  [/apache\s*kafka|\bkafka\b/i, { icon: SiApachekafka, color: '#c9a96e' }],
  [/\bredis\b/i, { icon: SiRedis, color: '#dc382d' }],
  [/\baws\b|\bec2\b|\brds\b|\bs3\b|\bsqs\b|cloudwatch|dynamodb/i, { icon: DiAws, color: '#ff9900' }],
  [/microsoft sql server|sql server|\bssms\b/i, { icon: FaDatabase, color: '#cc2927' }],
  [/postgres|pgvector/i, { icon: SiPostgresql, color: '#4169e1' }],
  [/\bdocker\b/i, { icon: SiDocker, color: '#2496ed' }],
  [/\bkubernetes\b/i, { icon: SiKubernetes, color: '#326ce5' }],
  [/opentelemetry/i, { icon: SiOpentelemetry, color: '#425cc7' }],
  [/\bprometheus\b/i, { icon: SiPrometheus, color: '#e6522c' }],
  [/\bgrafana\b|\bloki\b|\btempo\b/i, { icon: SiGrafana, color: '#f46800' }],
  [/\breact\b/i, { icon: SiReact, color: '#61dafb' }],
  [/next\.?js/i, { icon: SiNextdotjs, color: '#edebe6' }],
  [/typescript/i, { icon: SiTypescript, color: '#3178c6' }],
  [/tailwind/i, { icon: SiTailwindcss, color: '#06b6d4' }],
  [/tanstack/i, { icon: SiTanstack, color: '#ff4154' }],
  [/github actions/i, { icon: SiGithubactions, color: '#2088ff' }],
  [/\bgit\b/i, { icon: SiGit, color: '#f05032' }],
  [/jenkins/i, { icon: SiJenkins, color: '#d24939' }],
  [/maven/i, { icon: SiApachemaven, color: '#c71a36' }],
  [/gradle/i, { icon: SiGradle, color: '#02303a' }],
  [/linux/i, { icon: SiLinux, color: '#fcc624' }],
  [/nginx/i, { icon: SiNginx, color: '#009639' }],
  [/\bapache\b/i, { icon: SiApache, color: '#d22128' }],
  [/postman/i, { icon: SiPostman, color: '#ff6c37' }],
  [/intellij/i, { icon: SiIntellijidea, color: '#fe315d' }],
  [/vs\s*code|visual studio code/i, { icon: VscVscode, color: '#007acc' }],
  [/junit/i, { icon: SiJunit5, color: '#25a162' }],
];

const conceptIcons: Array<[RegExp, TechIconDefinition]> = [
  [/outbox/i, { icon: Send, color: '#c9a96e' }],
  [/saga|workflow|orchestrat/i, { icon: Workflow, color: '#c4b5fd' }],
  [/solid|layer|structure|cqrs/i, { icon: Layers, color: '#c4b5fd' }],
  [/cap theorem|distributed|microservices|system design|scal|load balanc|replic|shard|consisten|availability|reliability|spof/i, { icon: Network, color: '#c4b5fd' }],
  [/oauth|jwt|security|identity|auth|token|vault|rbac/i, { icon: Shield, color: '#c4b5fd' }],
  [/database|sql|storage|cache|index|transaction|deadlock|postgres|dynamodb/i, { icon: FaDatabase, color: '#c9a96e' }],
  [/llm|openai|spring ai|\bai\b|rag|embedding|semantic|mcp|advisor|prompt|grounded|structured|tool calling/i, { icon: Brain, color: '#c4b5fd' }],
  [/metrics|tracing|logging|observability|monitoring|cloudwatch/i, { icon: Activity, color: '#c9a96e' }],
  [/api|rest|json|websocket|webhook|http|code|openapi/i, { icon: Code2, color: '#c9a96e' }],
];

const defaultIcon: TechIconDefinition = { icon: CircleDot, color: '#c9a96e' };

function findIcon(label: string): TechIconDefinition {
  return (
    brandIcons.find(([pattern]) => pattern.test(label))?.[1] ??
    conceptIcons.find(([pattern]) => pattern.test(label))?.[1] ??
    defaultIcon
  );
}

export const TechnologyIcon: React.FC<{ label: string }> = ({ label }) => {
  const { icon: Icon, color } = findIcon(label);
  const style = { '--tech-icon-brand': color } as CSSProperties & {
    '--tech-icon-brand': string;
  };

  return (
    <Icon
      aria-hidden="true"
      className="h-3.5 w-3.5 shrink-0 text-silver transition-colors duration-300 group-hover:text-[var(--tech-icon-brand)]"
      style={style}
    />
  );
};

export const TechnologyBadge: React.FC<{
  label: string;
  className?: string;
}> = ({ label, className = '' }) => (
  <span className={`group inline-flex items-center gap-2 ${className}`}>
    <TechnologyIcon label={label} />
    <span>{label}</span>
  </span>
);
