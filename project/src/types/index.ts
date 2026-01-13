export interface NavItem {
  id: string;
  label: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface WorkExperience {
  company: string;
  position: string;
  period: string;
  description: string;
}

export interface Education {
  institution: string;
  degree: string;
  period: string;
}

export interface Certificate {
  name: string;
}

export interface Language {
  name: string;
  proficiency: string;
}

export interface ProfileData {
  name: string;
  title: string;
  location: string;
  email: string;
  phone: string;
  bio: string;
  skills: Skill[];
  workExperience: WorkExperience[];
  education: Education[];
  certificates: Certificate[];
  languages: Language[];
}