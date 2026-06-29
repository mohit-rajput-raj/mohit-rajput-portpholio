"use client";
import { useQuery } from "@tanstack/react-query";
import {
  fetchEducations,
  fetchProjects,
  fetchSkills,
  fetchWorkExperience,
  fetchCertificates,
  fetchSocialLinks,
  fetchBlogs,
  fetchTestimonials,
  fetchResumes,
  fetchActiveResume,
} from "@/lib/api";

// Shared config: infinite stale time = data never refetches unless manually invalidated
const QUERY_CONFIG = {
  staleTime: Infinity,
  gcTime: Infinity,
  refetchOnWindowFocus: false,
  refetchOnReconnect: false,
  retry: 2,
} as const;

export function useEducations() {
  return useQuery({
    queryKey: ["educations"],
    queryFn: fetchEducations,
    ...QUERY_CONFIG,
  });
}

export function useProjects() {
  return useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
    ...QUERY_CONFIG,
  });
}

export function useSkills() {
  return useQuery({
    queryKey: ["skills"],
    queryFn: fetchSkills,
    ...QUERY_CONFIG,
  });
}

export function useWorkExperience() {
  return useQuery({
    queryKey: ["workExperience"],
    queryFn: fetchWorkExperience,
    ...QUERY_CONFIG,
  });
}

export function useCertificates() {
  return useQuery({
    queryKey: ["certificates"],
    queryFn: fetchCertificates,
    ...QUERY_CONFIG,
  });
}

export function useSocialLinks() {
  return useQuery({
    queryKey: ["socialLinks"],
    queryFn: fetchSocialLinks,
    ...QUERY_CONFIG,
  });
}

export function useBlogs() {
  return useQuery({
    queryKey: ["blogs"],
    queryFn: fetchBlogs,
    ...QUERY_CONFIG,
  });
}

export function useTestimonials() {
  return useQuery({
    queryKey: ["testimonials"],
    queryFn: fetchTestimonials,
    ...QUERY_CONFIG,
  });
}

export function useResumes() {
  return useQuery({
    queryKey: ["resumes"],
    queryFn: fetchResumes,
    ...QUERY_CONFIG,
  });
}

export function useActiveResume() {
  return useQuery({
    queryKey: ["activeResume"],
    queryFn: fetchActiveResume,
    ...QUERY_CONFIG,
  });
}
