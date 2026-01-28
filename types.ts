
export interface Education {
  institution: string;
  location: string;
  degree: string;
  period: string;
  score: string;
}

export interface Skill {
  category: string;
  items: string[];
}

export interface Project {
  title: string;
  description: string;
  tools: string[];
  type: string;
}

export interface Reward {
  title: string;
  event: string;
  date: string;
  rank: string;
}

export interface ResumeData {
  name: string;
  role: string;
  location: string;
  email: string;
  summary: string;
  education: Education[];
  skills: Skill[];
  projects: Project[];
  rewards: Reward[];
}
