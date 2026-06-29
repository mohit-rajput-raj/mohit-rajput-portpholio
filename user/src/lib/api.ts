import axios from "axios";
import type {
  Education,
  Project,
  Skill,
  WorkExperience,
  Certificate,
  SocialLink,
  Blog,
  Testimonial,
  Resume,
} from "./types";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8080/api";

const api = axios.create({
  baseURL: API_BASE,
  timeout: 15000,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor for standardized error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const message =
      error.response?.data?.message ||
      error.message ||
      "An unexpected error occurred";
    // console.error(`[API Error] ${error.config?.url}: ${message}`);
    return Promise.reject(new Error(message));
  },
);

// ============================================
// API Functions
// ============================================

export const fetchEducations = async (): Promise<Education[]> => {
  const { data } = await api.get("/educations");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchProjects = async (): Promise<Project[]> => {
  const { data } = await api.get("/projects");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchSkills = async (): Promise<Skill[]> => {
  const { data } = await api.get("/skills");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchWorkExperience = async (): Promise<WorkExperience[]> => {
  const { data } = await api.get("/work-experience");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchCertificates = async (): Promise<Certificate[]> => {
  const { data } = await api.get("/certificates");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchSocialLinks = async (): Promise<SocialLink[]> => {
  const { data } = await api.get("/social-links");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchBlogs = async (): Promise<Blog[]> => {
  const { data } = await api.get("/blogs");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchTestimonials = async (): Promise<Testimonial[]> => {
  const { data } = await api.get("/testimonials");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchResumes = async (): Promise<Resume[]> => {
  const { data } = await api.get("/resumes");
  return Array.isArray(data) ? data : (data.data ?? []);
};

export const fetchActiveResume = async (): Promise<Resume | null> => {
  try {
    const { data } = await api.get("/resumes/active");
    return data?.data ?? data ?? null;
  } catch {
    return null;
  }
};

// POST: Send contact message
export const sendMessage = async (payload: {
  name: string;
  email: string;
  subject?: string;
  message: string;
}): Promise<{ success: boolean }> => {
  const { data } = await api.post("/messages", payload);
  return data;
};

// POST: Track analytics event
export const trackEvent = async (payload: {
  eventType: string;
  pageUrl?: string;
  referrer?: string;
}): Promise<void> => {
  try {
    await api.post("/analytics", payload);
  } catch {
    // Silently fail analytics
  }
};
