"use client";

import React from "react";
import { toast } from "sonner";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { Badge } from "@/components/ui/badge";
import {
  CategorySection,
  ItemCard,
} from "@/components/dashboard/category-section";
import {
  GraduationCapIcon,
  FolderKanbanIcon,
  WrenchIcon,
  BriefcaseIcon,
  MailIcon,
  AwardIcon,
  Share2Icon,
  PenLineIcon,
  QuoteIcon,
  FileTextIcon,
  StarIcon,
  ExternalLinkIcon,
  MapPinIcon,
  CalendarIcon,
} from "lucide-react";

// Forms
import { EducationForm } from "@/components/forms/education-form";
import { ProjectForm } from "@/components/forms/project-form";
import { SkillForm } from "@/components/forms/skill-form";
import { WorkExpForm } from "@/components/forms/workexp-form";
import { CertificateForm } from "@/components/forms/certificate-form";
import { SocialLinkForm } from "@/components/forms/sociallink-form";
import { BlogForm } from "@/components/forms/blog-form";
import { TestimonialForm } from "@/components/forms/testimonial-form";
import { ResumeForm } from "@/components/forms/resume-form";

// API
import {
  educationApi,
  projectApi,
  skillApi,
  workExpApi,
  messageApi,
  certificateApi,
  socialLinkApi,
  blogApi,
  testimonialApi,
  resumeApi,
  type Education,
  type Project,
  type Skill,
  type WorkExp,
  type Message,
  type Certificate,
  type SocialLink,
  type Blog,
  type Testimonial,
  type Resume,
} from "@/lib/api";

// ─── Helpers ──────────────────────────────────────────────────
function formatDate(d?: string) {
  if (!d) return "";
  return new Date(d).toLocaleDateString("en-IN", {
    month: "short",
    year: "numeric",
  });
}

// ─── Page ─────────────────────────────────────────────────────
export default function DashboardPage() {
  const queryClient = useQueryClient();

  const { data: store, isLoading: loading } = useQuery({
    queryKey: ["portfolioData"],
    queryFn: async () => {
      const [
        eduRes,
        projRes,
        skillRes,
        weRes,
        msgRes,
        certRes,
        slRes,
        blogRes,
        testRes,
        resRes,
      ] = await Promise.all([
        educationApi.getAll(),
        projectApi.getAll(),
        skillApi.getAll(),
        workExpApi.getAll(),
        messageApi.getAll(),
        certificateApi.getAll(),
        socialLinkApi.getAll(),
        blogApi.getAll(),
        testimonialApi.getAll(),
        resumeApi.getAll(),
      ]);

      return {
        educations: eduRes.data || [],
        projects: projRes.data || [],
        skills: skillRes.data || [],
        workExps: weRes.data || [],
        messages: msgRes.data || [],
        certificates: certRes.data || [],
        socialLinks: slRes.data || [],
        blogs: blogRes.data || [],
        testimonials: testRes.data || [],
        resumes: resRes.data || [],
      };
    },
  });

  const {
    educations = [],
    projects = [],
    skills = [],
    workExps = [],
    messages = [],
    certificates = [],
    socialLinks = [],
    blogs = [],
    testimonials = [],
    resumes = [],
  } = store || {};

  // ─── editing state ───────────────────────────────────────
  const [editingItem, setEditingItem] = React.useState<{ type: string; data: any } | null>(null);
  const [openSection, setOpenSection] = React.useState<string | null>(null);

  const handleEdit = (type: string, data: any) => {
    setEditingItem({ type, data });
    setOpenSection(type);
  };

  const handleAddClick = (type: string) => {
    setEditingItem(null);
    setOpenSection(type);
  };

  // ─── generic handlers ────────────────────────────────────
  const handleCreate = async <T,>(
    apiFn: (data: T) => Promise<{ success: boolean; message?: string }>,
    data: T,
    label: string
  ) => {
    const res = await apiFn(data);
    if (res.success) {
      toast.success(`${label} added successfully`);
      queryClient.invalidateQueries({ queryKey: ["portfolioData"] });
    } else {
      toast.error(res.message || `Failed to add ${label}`);
    }
  };

  const handleUpdate = async <T,>(
    apiFn: (id: string, data: T) => Promise<{ success: boolean; message?: string }>,
    id: string,
    data: T,
    label: string
  ) => {
    const res = await apiFn(id, data);
    if (res.success) {
      toast.success(`${label} updated successfully`);
      queryClient.invalidateQueries({ queryKey: ["portfolioData"] });
    } else {
      toast.error(res.message || `Failed to update ${label}`);
    }
  };

  const handleDelete = async (
    apiFn: (id: string) => Promise<{ success: boolean; message?: string }>,
    id: string,
    label: string
  ) => {
    const res = await apiFn(id);
    if (res.success) {
      toast.success(`${label} deleted`);
      queryClient.invalidateQueries({ queryKey: ["portfolioData"] });
    } else {
      toast.error(res.message || `Failed to delete ${label}`);
    }
  };

  // ═══════════════════════════════════════════════════════════
  return (
    <div className="min-h-screen bg-background">
      {/* Top bar */}
      <header className="sticky top-0 z-40 border-b bg-background/80 backdrop-blur-lg">
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 py-3">
          <div>
            <h1 className="text-lg font-bold tracking-tight">Portfolio Admin</h1>
            <p className="text-xs text-muted-foreground">
              Manage all your portfolio content in one place
            </p>
          </div>
          <Badge variant="outline" className="text-xs">
            {educations.length + projects.length + skills.length + workExps.length + certificates.length + socialLinks.length + blogs.length + testimonials.length + resumes.length} items total
          </Badge>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-6 py-8 flex flex-col gap-10">
        {/* ─── Education ─────────────────────────────────────── */}
        <CategorySection
          title="Education"
          description="Academic qualifications and degrees"
          icon={<GraduationCapIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 260)"
          isLoading={loading}
          sheetOpen={openSection === "education"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("education");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("education")}
          sheetTitle={editingItem?.type === "education" ? "Edit Education" : "Add Education"}
          items={educations.map((e) => (
            <ItemCard key={e._id} onDelete={() => handleDelete(educationApi.delete, e._id, "Education")} onEdit={() => handleEdit("education", e)}>
              <div>
                <p className="font-medium text-sm leading-tight">{e.degree}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{e.institution}</p>
              </div>
              <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                <CalendarIcon className="size-3" />
                {formatDate(e.startDate)} – {e.isCurrent ? "Present" : formatDate(e.endDate)}
              </div>
              {e.grade && <Badge variant="secondary" className="mt-2 text-[10px]">{e.grade}</Badge>}
            </ItemCard>
          ))}
          sheetContent={
            <EducationForm
              initialData={editingItem?.type === "education" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "education") {
                  await handleUpdate(educationApi.update, editingItem.data._id, d, "Education");
                } else {
                  await handleCreate(educationApi.create, d, "Education");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Projects ──────────────────────────────────────── */}
        <CategorySection
          title="Projects"
          description="Showcase your best work"
          icon={<FolderKanbanIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 150)"
          isLoading={loading}
          sheetOpen={openSection === "project"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("project");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("project")}
          sheetTitle={editingItem?.type === "project" ? "Edit Project" : "Add Project"}
          items={projects.map((p) => (
            <ItemCard key={p._id} onDelete={() => handleDelete(projectApi.delete, p._id, "Project")} onEdit={() => handleEdit("project", p)}>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-medium text-sm leading-tight">{p.title}</p>
                  {p.isFeatured && <StarIcon className="size-3 text-amber-500 fill-amber-500" />}
                </div>
                {p.images && p.images.length > 0 && (
                  <img src={p.images[0]} alt={p.title} className="w-full h-24 object-cover rounded-md mt-2" />
                )}
                <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2">
                  {p.description}
                </p>
              </div>
              <div className="flex flex-wrap gap-1 mt-2">
                {p.technologies?.slice(0, 3).map((t) => (
                  <Badge key={t} variant="secondary" className="text-[10px]">{t}</Badge>
                ))}
                {(p.technologies?.length || 0) > 3 && (
                  <Badge variant="outline" className="text-[10px]">+{(p.technologies?.length || 0) - 3}</Badge>
                )}
              </div>
              <div className="flex gap-2 mt-2">
                {p.liveUrl && (
                  <a href={p.liveUrl} target="_blank" rel="noreferrer" className="text-xs text-primary flex items-center gap-0.5 hover:underline">
                    <ExternalLinkIcon className="size-3" /> Live
                  </a>
                )}
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noreferrer" className="text-xs text-muted-foreground flex items-center gap-0.5 hover:underline">
                    GitHub
                  </a>
                )}
              </div>
            </ItemCard>
          ))}
          sheetContent={
            <ProjectForm
              initialData={editingItem?.type === "project" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "project") {
                  await handleUpdate(projectApi.update, editingItem.data._id, d, "Project");
                } else {
                  await handleCreate(projectApi.create, d, "Project");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Skills ────────────────────────────────────────── */}
        <CategorySection
          title="Skills"
          description="Technical and soft skills"
          icon={<WrenchIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 30)"
          isLoading={loading}
          sheetOpen={openSection === "skill"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("skill");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("skill")}
          sheetTitle={editingItem?.type === "skill" ? "Edit Skill" : "Add Skill"}
          items={skills.map((s) => (
            <ItemCard key={s._id} onDelete={() => handleDelete(skillApi.delete, s._id, "Skill")} onEdit={() => handleEdit("skill", s)} className="!w-48">
              <div className="flex items-center gap-3">
                <div className="flex items-center justify-center size-10 rounded-md border shrink-0 bg-muted/20 overflow-hidden">
                  {s.icon ? (
                    <>
                      <img
                        src={s.icon}
                        alt={s.name}
                        className="size-6 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                          const span = e.currentTarget.nextElementSibling as HTMLSpanElement;
                          if (span) span.style.display = "block";
                        }}
                      />
                      <span className="text-[10px] text-muted-foreground font-medium text-center hidden">no_icon</span>
                    </>
                  ) : (
                    <span className="text-[10px] text-muted-foreground font-medium text-center">no_icon</span>
                  )}
                </div>
                <div>
                  <p className="font-medium text-sm leading-tight">{s.name}</p>
                  <Badge variant="outline" className="mt-1 text-[10px]">{s.category}</Badge>
                </div>
              </div>
              <div className="mt-2">
                <div className="flex items-center justify-between text-[10px] text-muted-foreground mb-1">
                  <span>Proficiency</span>
                  <span>{s.proficiency ?? 0}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-muted overflow-hidden">
                  <div
                    className="h-full rounded-full bg-primary transition-all"
                    style={{ width: `${s.proficiency ?? 0}%` }}
                  />
                </div>
              </div>
            </ItemCard>
          ))}
          sheetContent={
            <SkillForm
              initialData={editingItem?.type === "skill" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "skill") {
                  await handleUpdate(skillApi.update, editingItem.data._id, d, "Skill");
                } else {
                  await handleCreate(skillApi.create, d, "Skill");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Work Experience ───────────────────────────────── */}
        <CategorySection
          title="Work Experience"
          description="Professional roles and employment history"
          icon={<BriefcaseIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 200)"
          isLoading={loading}
          sheetOpen={openSection === "workExp"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("workExp");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("workExp")}
          sheetTitle={editingItem?.type === "workExp" ? "Edit Work Experience" : "Add Work Experience"}
          items={workExps.map((w) => (
            <ItemCard key={w._id} onDelete={() => handleDelete(workExpApi.delete, w._id, "Work Experience")} onEdit={() => handleEdit("workExp", w)}>
              <div>
                <p className="font-medium text-sm leading-tight">{w.position}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{w.company}</p>
              </div>
              {w.location && (
                <div className="flex items-center gap-1 mt-1 text-xs text-muted-foreground">
                  <MapPinIcon className="size-3" />{w.location}
                </div>
              )}
              <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                <CalendarIcon className="size-3" />
                {formatDate(w.startDate)} – {w.isCurrent ? "Present" : formatDate(w.endDate)}
              </div>
            </ItemCard>
          ))}
          sheetContent={
            <WorkExpForm
              initialData={editingItem?.type === "workExp" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "workExp") {
                  await handleUpdate(workExpApi.update, editingItem.data._id, d, "Work Experience");
                } else {
                  await handleCreate(workExpApi.create, d, "Work Experience");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Certificates ──────────────────────────────────── */}
        <CategorySection
          title="Certificates"
          description="Professional certifications and credentials"
          icon={<AwardIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 80)"
          isLoading={loading}
          sheetOpen={openSection === "certificate"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("certificate");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("certificate")}
          sheetTitle={editingItem?.type === "certificate" ? "Edit Certificate" : "Add Certificate"}
          items={certificates.map((c) => (
            <ItemCard key={c._id} onDelete={() => handleDelete(certificateApi.delete, c._id, "Certificate")} onEdit={() => handleEdit("certificate", c)}>
              <div>
                <p className="font-medium text-sm leading-tight">{c.title}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{c.issuer}</p>
              </div>
              {c.image && (
                <img src={c.image} alt={c.title} className="w-full h-24 object-cover rounded-md mt-2" />
              )}
              {c.issueDate && (
                <div className="flex items-center gap-1.5 mt-2 text-xs text-muted-foreground">
                  <CalendarIcon className="size-3" />
                  Issued: {formatDate(c.issueDate)}
                </div>
              )}
              {c.credentialUrl && (
                <a href={c.credentialUrl} target="_blank" rel="noreferrer" className="text-xs text-primary flex items-center gap-0.5 mt-1 hover:underline">
                  <ExternalLinkIcon className="size-3" /> View Credential
                </a>
              )}
            </ItemCard>
          ))}
          sheetContent={
            <CertificateForm
              initialData={editingItem?.type === "certificate" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "certificate") {
                  await handleUpdate(certificateApi.update, editingItem.data._id, d, "Certificate");
                } else {
                  await handleCreate(certificateApi.create, d, "Certificate");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Social Links ──────────────────────────────────── */}
        <CategorySection
          title="Social Links"
          description="Connect your social media profiles"
          icon={<Share2Icon className="size-4" />}
          accentColor="oklch(0.55 0.18 310)"
          isLoading={loading}
          sheetOpen={openSection === "socialLink"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("socialLink");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("socialLink")}
          sheetTitle={editingItem?.type === "socialLink" ? "Edit Social Link" : "Add Social Link"}
          items={socialLinks.map((sl) => (
            <ItemCard key={sl._id} onDelete={() => handleDelete(socialLinkApi.delete, sl._id, "Social Link")} onEdit={() => handleEdit("socialLink", sl)} className="!w-48">
              <div>
                <p className="font-medium text-sm">{sl.platform}</p>
                <a href={sl.url} target="_blank" rel="noreferrer" className="text-xs text-primary truncate block mt-0.5 hover:underline">
                  {sl.url}
                </a>
              </div>
              <Badge variant={sl.isActive ? "default" : "secondary"} className="mt-2 text-[10px]">
                {sl.isActive ? "Active" : "Inactive"}
              </Badge>
            </ItemCard>
          ))}
          sheetContent={
            <SocialLinkForm
              initialData={editingItem?.type === "socialLink" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "socialLink") {
                  await handleUpdate(socialLinkApi.update, editingItem.data._id, d, "Social Link");
                } else {
                  await handleCreate(socialLinkApi.create, d, "Social Link");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Blogs ─────────────────────────────────────────── */}
        <CategorySection
          title="Blogs"
          description="Published articles and drafts"
          icon={<PenLineIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 120)"
          isLoading={loading}
          sheetOpen={openSection === "blog"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("blog");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("blog")}
          sheetTitle={editingItem?.type === "blog" ? "Edit Blog" : "Add Blog"}
          items={blogs.map((b) => (
            <ItemCard key={b._id} onDelete={() => handleDelete(blogApi.delete, b._id, "Blog")} onEdit={() => handleEdit("blog", b)}>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-medium text-sm leading-tight line-clamp-1">{b.title}</p>
                </div>
                {b.coverImage && (
                  <img src={b.coverImage} alt={b.title} className="w-full h-24 object-cover rounded-md mt-2" />
                )}
                {b.summary && (
                  <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">{b.summary}</p>
                )}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant={b.status === "published" ? "default" : "secondary"} className="text-[10px]">
                  {b.status}
                </Badge>
                {b.views !== undefined && (
                  <span className="text-[10px] text-muted-foreground">{b.views} views</span>
                )}
              </div>
              <div className="flex flex-wrap gap-1 mt-1.5">
                {b.tags?.slice(0, 3).map((t) => (
                  <Badge key={t} variant="outline" className="text-[10px]">{t}</Badge>
                ))}
              </div>
            </ItemCard>
          ))}
          sheetContent={
            <BlogForm
              initialData={editingItem?.type === "blog" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "blog") {
                  await handleUpdate(blogApi.update, editingItem.data._id, d, "Blog");
                } else {
                  await handleCreate(blogApi.create, d, "Blog");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Testimonials ──────────────────────────────────── */}
        <CategorySection
          title="Testimonials"
          description="Client reviews and feedback"
          icon={<QuoteIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 340)"
          isLoading={loading}
          sheetOpen={openSection === "testimonial"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("testimonial");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("testimonial")}
          sheetTitle={editingItem?.type === "testimonial" ? "Edit Testimonial" : "Add Testimonial"}
          items={testimonials.map((t) => (
            <ItemCard key={t._id} onDelete={() => handleDelete(testimonialApi.delete, t._id, "Testimonial")} onEdit={() => handleEdit("testimonial", t)}>
              <div className="flex gap-3 items-start">
                {t.avatar && (
                  <img src={t.avatar} alt={t.clientName} className="size-10 rounded-full object-cover shrink-0 border" />
                )}
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="font-medium text-sm">{t.clientName}</p>
                    {t.isFeatured && <StarIcon className="size-3 text-amber-500 fill-amber-500" />}
                  </div>
                  {(t.position || t.company) && (
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {t.position}{t.position && t.company ? " at " : ""}{t.company}
                    </p>
                  )}
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-1.5 line-clamp-2 italic">
                &ldquo;{t.feedback}&rdquo;
              </p>
              {t.rating && (
                <div className="flex gap-0.5 mt-2">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <StarIcon
                      key={i}
                      className={`size-3 ${
                        i < (t.rating ?? 0)
                          ? "text-amber-500 fill-amber-500"
                          : "text-muted-foreground/30"
                      }`}
                    />
                  ))}
                </div>
              )}
            </ItemCard>
          ))}
          sheetContent={
            <TestimonialForm
              initialData={editingItem?.type === "testimonial" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "testimonial") {
                  await handleUpdate(testimonialApi.update, editingItem.data._id, d, "Testimonial");
                } else {
                  await handleCreate(testimonialApi.create, d, "Testimonial");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Resumes ───────────────────────────────────────── */}
        <CategorySection
          title="Resumes"
          description="Upload and manage resume versions"
          icon={<FileTextIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 0)"
          isLoading={loading}
          sheetOpen={openSection === "resume"}
          onSheetOpenChange={(open) => {
            if (open) setOpenSection("resume");
            else { setOpenSection(null); setEditingItem(null); }
          }}
          onAddClick={() => handleAddClick("resume")}
          sheetTitle={editingItem?.type === "resume" ? "Edit Resume" : "Add Resume"}
          items={resumes.map((r) => (
            <ItemCard key={r._id} onDelete={() => handleDelete(resumeApi.delete, r._id, "Resume")} onEdit={() => handleEdit("resume", r)} className="!w-48">
              <div>
                <p className="font-medium text-sm">{r.title}</p>
                {r.version && (
                  <p className="text-xs text-muted-foreground mt-0.5">{r.version}</p>
                )}
              </div>
              <div className="flex items-center gap-2 mt-2">
                <Badge variant={r.isActive ? "default" : "secondary"} className="text-[10px]">
                  {r.isActive ? "Active" : "Inactive"}
                </Badge>
                <a href={r.fileUrl} target="_blank" rel="noreferrer" className="text-xs text-primary flex items-center gap-0.5 hover:underline">
                  <ExternalLinkIcon className="size-3" /> View
                </a>
              </div>
            </ItemCard>
          ))}
          sheetContent={
            <ResumeForm
              initialData={editingItem?.type === "resume" ? editingItem.data : undefined}
              onSubmit={async (d) => {
                if (editingItem?.type === "resume") {
                  await handleUpdate(resumeApi.update, editingItem.data._id, d, "Resume");
                } else {
                  await handleCreate(resumeApi.create, d, "Resume");
                }
                setOpenSection(null);
              }}
            />
          }
        />

        {/* ─── Messages (read-only) ──────────────────────────── */}
        <CategorySection
          title="Messages"
          description="Contact form submissions"
          icon={<MailIcon className="size-4" />}
          accentColor="oklch(0.55 0.18 50)"
          isLoading={loading}
          items={messages.map((m) => (
            <ItemCard key={m._id} onDelete={() => handleDelete(messageApi.delete, m._id, "Message")}>
              <div>
                <div className="flex items-center gap-1.5">
                  <p className="font-medium text-sm">{m.name}</p>
                  {!m.isRead && (
                    <span className="size-1.5 rounded-full bg-blue-500 shrink-0" />
                  )}
                </div>
                <p className="text-xs text-muted-foreground">{m.email}</p>
              </div>
              {m.subject && (
                <p className="text-xs font-medium mt-1.5">{m.subject}</p>
              )}
              <p className="text-xs text-muted-foreground mt-0.5 line-clamp-2">
                {m.message}
              </p>
              {m.createdAt && (
                <p className="text-[10px] text-muted-foreground mt-1.5">
                  {new Date(m.createdAt).toLocaleDateString("en-IN", {
                    day: "numeric",
                    month: "short",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </p>
              )}
            </ItemCard>
          ))}
          sheetContent={
            <div className="text-sm text-muted-foreground py-8 text-center">
              Messages are received from your portfolio contact form.
              <br />
              They cannot be created from here.
            </div>
          }
        />
      </main>
    </div>
  );
}