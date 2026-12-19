export type Project = {
  id: number;
  name: string;
  subtitle: string;
  category: string;
  description: string;
  year: string;
  impact?: string[];
  technologies: Record<string, string[]>;
  contributions: string[];
  image?: string;
  featured: boolean;
  links?: {
    learning?: string;
    mcp?: string;
  };
};

export type Experience = {
  id: number;
  title: string;
  items: string[];
};

export type Skill = {
  category: string;
  items: string[];
  level?: 'Hands-on' | 'Practiced' | 'Knowledge';
};

export type ToolCategory = {
  name: string;
  skills: string[];
  level?: string;
};

export type SocialLink = {
  name: string;
  url: string;
  icon: string;
};
