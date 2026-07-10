export interface Project {
  id: string;
  title: string;
  category: string;
  year: string;
  duration: string;
  client: string;
  role: string;
  videoUrl: string; // Embed or simulation URL
  previewGifUrl?: string; // High-quality looping video / GIF representation
  thumbnailUrl: string; // Visual thumbnail representation
  description: string;
  detailedDescription: string;
  challenges: string[];
  solutions: string[];
  toolsUsed: string[];
  beforeImage: string; // Color grading before/after
  afterImage: string;
  timelineSnapshot?: string; // Image showing timeline composition
}

export interface ProcessStep {
  id: number;
  title: string;
  description: string;
  iconName: string; // lucide icon name representation
  details: string;
  beforeLabel?: string;
  afterLabel?: string;
  beforeMedia?: string;
  afterMedia?: string;
}

export interface Specialization {
  id: string;
  title: string;
  category: 'tools' | 'services';
  description: string;
  iconName: string;
  proficiency: number; // percentage
  examples: string[];
}

export interface Experience {
  role: string;
  company: string;
  period: string;
  description: string;
  bulletPoints: string[];
}

export interface Education {
  degree: string;
  institution: string;
  period: string;
  details: string;
}

export interface Credit {
  role: string;
  name: string;
}
