
export type TemplateType = 'modern' | 'classic' | 'creative' | 'minimal' | 'ats' | 'dark' | 'executive' | 'sidebar-right' | 'geometric';

export interface Education {
  id: string;
  school: string;
  degree: string;
  start: string;
  end: string;
  description: string;
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  start: string;
  end: string;
  description: string;
}

export interface Project {
  id: string;
  name: string;
  link: string;
  description: string;
}

export interface ResumeData {
  id: string;
  personalInfo: {
    fullName: string;
    jobTitle: string;
    email: string;
    phone: string;
    address: string;
    photo: string;
  };
  summary: string;
  education: Education[];
  experience: Experience[];
  skills: string[];
  projects: Project[];
  certifications: string[];
  languages: string[];
  references: string[];
  theme: {
    accentColor: string;
    fontFamily: string;
    fontSize: 'sm' | 'base' | 'lg';
  };
  template: TemplateType;
  sectionOrder: string[];
  hiddenSections: string[];
}
