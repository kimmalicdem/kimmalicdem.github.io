export interface NavLink {
  label: string;
  href: string;
}

/** A headline result from a past role. Every figure must come from the resume. */
export interface KeyFigure {
  value: string;
  label: string;
  source: string;
}

export interface Service {
  title: string;
  description: string;
  outcome: string;
  tools: string[];
}

export interface SkillCategory {
  category: string;
  skills: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  dates: string;
  location?: string;
  bullets: string[];
  tech: string[];
}

export interface DashboardProject {
  id: string;
  image: string;
  width: number;
  height: number;
  title: string;
  period: string;
  context: string;
  focus: string[];
  tools: string[];
}

export interface ScoreCategory {
  category: string;
  score: number;
  max: number;
}

export interface ProjectImage {
  src: string;
  alt: string;
  /** Feature name, shown in the slideshow list. */
  caption: string;
  /** One or two sentences on what the feature does. */
  description: string;
}

export interface PersonalProjectData {
  title: string;
  tagline: string;
  problem: string;
  dataSource: string;
  methodology: string[];
  tools: string[];
  findings: string[];
  scoreBreakdown: ScoreCategory[];
  images: ProjectImage[];
  liveUrl?: string;
  repoUrl?: string;
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  specialty: string;
  summary: string;
  email: string;
  phone?: string;
  location: string;
  linkedin: string;
  github?: string;
  resumeUrl: string;
  resumeLastUpdated?: string;
  photo?: string;
}
