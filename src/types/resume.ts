
export interface ResumeData {
  personalInfo: {
    name: string;
    title: string;
    email: string;
    phone: string;
    location: string;
    website?: string;
    linkedin?: string;
    github?: string;
    summary: string;
  };
  experience: WorkExperience[];
  education: Education[];
  skills: Skill[];
  projects?: Project[];
  certifications?: Certification[];
  languages?: Language[];
  interests?: string[];
}

export interface WorkExperience {
  id: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate: string | "Present";
  description: string;
  achievements?: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  location?: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate: string | "Present";
  gpa?: string;
  achievements?: string[];
}

export interface Skill {
  id: string;
  name: string;
  level?: number; // 1-5
  category?: string;
}

export interface Project {
  id: string;
  name: string;
  description: string;
  url?: string;
  technologies?: string[];
  startDate?: string;
  endDate?: string | "Present";
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiryDate?: string;
  url?: string;
}

export interface Language {
  id: string;
  name: string;
  proficiency: string; // Beginner, Intermediate, Advanced, Native
}

export interface ResumeTemplate {
  id: string;
  name: string;
  thumbnail: string;
  category: "Professional" | "Simple" | "Creative" | "Modern";
  component: React.ComponentType<{ resumeData: ResumeData }>;
}
