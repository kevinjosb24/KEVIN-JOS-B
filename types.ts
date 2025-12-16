export interface Project {
  title: string;
  description: string;
  tech: string[];
}

export interface Experience {
  role: string;
  company: string;
  location: string;
  period: string;
  details: string[];
}

export interface Education {
  degree: string;
  institution: string;
  location: string;
  year: string;
  score?: string;
}

export interface SkillCategory {
  category: string;
  items: string[];
}

export interface Certification {
  name: string;
  issuer?: string;
}