import axios from "axios";

const API_BASE = "http://localhost:8080/api";

export async function apiFetch<T>(
  endpoint: string,
  options?: RequestInit
): Promise<{ success: boolean; data?: T; message?: string }> {
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };

    if (options?.headers) {
      if (options.headers instanceof Headers) {
        options.headers.forEach((value, key) => {
          headers[key] = value;
        });
      } else if (Array.isArray(options.headers)) {
        options.headers.forEach(([key, value]) => {
          headers[key] = value;
        });
      } else {
        Object.assign(headers, options.headers);
      }
    }

    let requestData: any = undefined;
    if (options?.body) {
      if (typeof options.body === "string") {
        try {
          requestData = JSON.parse(options.body);
        } catch {
          requestData = options.body;
        }
      } else {
        requestData = options.body;
      }
    }

    const response = await axios({
      url: `${API_BASE}${endpoint}`,
      method: options?.method || "GET",
      headers,
      data: requestData,
      signal: (options?.signal as any) || undefined,
      withCredentials: options?.credentials === "include",
    });

    return response.data;
  } catch (error: any) {
    return {
      success: false,
      message: error.response?.data?.message || error.message || "An error occurred",
    };
  }
}

// ─── Education ───────────────────────────────────────────────
export const educationApi = {
  getAll: () => apiFetch<Education[]>("/educations"),
  create: (data: EducationInput) =>
    apiFetch<Education>("/educations", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: EducationInput) =>
    apiFetch<Education>("/educations/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/educations/" + id, { method: "DELETE" }),
};

// ─── Projects ────────────────────────────────────────────────
export const projectApi = {
  getAll: () => apiFetch<Project[]>("/projects"),
  create: (data: ProjectInput) =>
    apiFetch<Project>("/projects", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: ProjectInput) =>
    apiFetch<Project>("/projects/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/projects/" + id, { method: "DELETE" }),
};

// ─── Skills ──────────────────────────────────────────────────
export const skillApi = {
  getAll: () => apiFetch<Skill[]>("/skills"),
  create: (data: SkillInput) =>
    apiFetch<Skill>("/skills", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: SkillInput) =>
    apiFetch<Skill>("/skills/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/skills/" + id, { method: "DELETE" }),
};

// ─── Work Experience ─────────────────────────────────────────
export const workExpApi = {
  getAll: () => apiFetch<WorkExp[]>("/work-experience"),
  create: (data: WorkExpInput) =>
    apiFetch<WorkExp>("/work-experience", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: WorkExpInput) =>
    apiFetch<WorkExp>("/work-experience/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/work-experience/" + id, { method: "DELETE" }),
};

// ─── Messages ────────────────────────────────────────────────
export const messageApi = {
  getAll: () => apiFetch<Message[]>("/messages"),
  delete: (id: string) =>
    apiFetch("/messages/" + id, { method: "DELETE" }),
};

// ─── Certificates ────────────────────────────────────────────
export const certificateApi = {
  getAll: () => apiFetch<Certificate[]>("/certificates"),
  create: (data: CertificateInput) =>
    apiFetch<Certificate>("/certificates", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: CertificateInput) =>
    apiFetch<Certificate>("/certificates/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/certificates/" + id, { method: "DELETE" }),
};

// ─── Social Links ────────────────────────────────────────────
export const socialLinkApi = {
  getAll: () => apiFetch<SocialLink[]>("/social-links"),
  create: (data: SocialLinkInput) =>
    apiFetch<SocialLink>("/social-links", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: SocialLinkInput) =>
    apiFetch<SocialLink>("/social-links/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/social-links/" + id, { method: "DELETE" }),
};

// ─── Blogs ───────────────────────────────────────────────────
export const blogApi = {
  getAll: () => apiFetch<Blog[]>("/blogs"),
  create: (data: BlogInput) =>
    apiFetch<Blog>("/blogs", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: BlogInput) =>
    apiFetch<Blog>("/blogs/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/blogs/" + id, { method: "DELETE" }),
};

// ─── Testimonials ────────────────────────────────────────────
export const testimonialApi = {
  getAll: () => apiFetch<Testimonial[]>("/testimonials"),
  create: (data: TestimonialInput) =>
    apiFetch<Testimonial>("/testimonials", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: TestimonialInput) =>
    apiFetch<Testimonial>("/testimonials/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/testimonials/" + id, { method: "DELETE" }),
};

// ─── Resumes ─────────────────────────────────────────────────
export const resumeApi = {
  getAll: () => apiFetch<Resume[]>("/resumes"),
  create: (data: ResumeInput) =>
    apiFetch<Resume>("/resumes", { method: "POST", body: JSON.stringify(data) }),
  update: (id: string, data: ResumeInput) =>
    apiFetch<Resume>("/resumes/" + id, { method: "PUT", body: JSON.stringify(data) }),
  delete: (id: string) =>
    apiFetch("/resumes/" + id, { method: "DELETE" }),
};

// ═══════════════════════════════════════════════════════════════
// Types
// ═══════════════════════════════════════════════════════════════

export interface Education {
  _id: string;
  institution: string;
  degree: string;
  fieldOfStudy?: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  grade?: string;
  description?: string;
}
export type EducationInput = Omit<Education, "_id">;

export interface Project {
  _id: string;
  title: string;
  description: string;
  technologies?: string[];
  liveUrl?: string;
  githubUrl?: string;
  images?: string[];
  isFeatured?: boolean;
  order?: number;
}
export type ProjectInput = Omit<Project, "_id">;

export interface Skill {
  _id: string;
  name: string;
  category: string;
  proficiency?: number;
  icon?: string;
  order?: number;
}
export type SkillInput = Omit<Skill, "_id">;

export interface WorkExp {
  _id: string;
  company: string;
  position: string;
  location?: string;
  startDate: string;
  endDate?: string;
  isCurrent?: boolean;
  description?: string;
  responsibilities?: string[];
  technologies?: string[];
}
export type WorkExpInput = Omit<WorkExp, "_id">;

export interface Message {
  _id: string;
  name: string;
  email: string;
  subject?: string;
  message: string;
  isRead?: boolean;
  createdAt?: string;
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
}
export type CertificateInput = Omit<Certificate, "_id">;

export interface SocialLink {
  _id: string;
  platform: string;
  url: string;
  icon?: string;
  isActive?: boolean;
}
export type SocialLinkInput = Omit<SocialLink, "_id">;

export interface Blog {
  _id: string;
  title: string;
  slug: string;
  content: string;
  summary?: string;
  author?: string;
  tags?: string[];
  coverImage?: string;
  status?: "draft" | "published";
  views?: number;
  publishedAt?: string;
}
export type BlogInput = Omit<Blog, "_id">;

export interface Testimonial {
  _id: string;
  clientName: string;
  company?: string;
  position?: string;
  feedback: string;
  avatar?: string;
  rating?: number;
  isFeatured?: boolean;
}
export type TestimonialInput = Omit<Testimonial, "_id">;

export interface Resume {
  _id: string;
  title: string;
  fileUrl: string;
  version?: string;
  isActive?: boolean;
}
export type ResumeInput = Omit<Resume, "_id">;
