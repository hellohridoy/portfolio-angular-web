export interface Profile {
  id: string;
  name: string;
  title: string;
  summary: string;
  heroTitle: string;
  heroSubtitle: string;
  heroDescription: string;
  phone?: string;
  email?: string;
  location?: string;
  avatarUrl?: string;
}

export interface Skill {
  id: number;
  name: string;
  level: number;
  category?: string;
}

export interface ProgrammingSkill {
  id: number;
  name: string;
  level: number;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  image_url?: string;
  live_url?: string;
  repo_url?: string;
  category?: string;
}

export interface SocialLink {
  id: number;
  platform: string;
  url: string;
}

export interface Certificate {
  id: number;
  title: string;
  issuer: string;
  type: string;
  date_earned?: string;
  credential_id?: string;
  verify_url?: string;
}

export interface Education {
  id: number;
  degree_type: string;
  institution: string;
  subject: string;
  year_start?: number;
  year_end?: number;
}
