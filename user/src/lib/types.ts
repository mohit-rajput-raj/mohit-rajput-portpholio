// ============================================
// TypeScript types matching backend schemas
// ============================================

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  grade?: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  _id: string;
  title: string;
  description: string;
  technologies: string[];
  liveUrl?: string;
  githubUrl?: string;
  images: string[];
  isFeatured: boolean;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiency: number;
  icon?: string;
  order: number;
  createdAt: string;
  updatedAt: string;
}

export interface WorkExperience {
  _id: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent: boolean;
  description?: string;
  responsibilities: string[];
  technologies: string[];
  createdAt: string;
  updatedAt: string;
}

export interface Certificate {
  _id: string;
  title: string;
  issuer: string;
  issueDate?: string;
  expirationDate?: string;
  credentialId?: string;
  credentialUrl?: string;
  description?: string;
  image?: string;
  createdAt: string;
  updatedAt: string;
}

export interface SocialLink {
  _id: string;
  platform: string;
  url: string;
  icon?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  summary?: string;
  author: string;
  tags: string[];
  coverImage?: string;
  status: "draft" | "published";
  views: number;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Testimonial {
  _id: string;
  clientName: string;
  company?: string;
  position?: string;
  feedback: string;
  avatar?: string;
  rating: number;
  isFeatured: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Resume {
  _id: string;
  title: string;
  fileUrl: string;
  version?: string;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface Message {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}

// API Response wrapper
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success?: boolean;
}
