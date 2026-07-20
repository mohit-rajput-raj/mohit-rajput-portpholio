"use client";
import React from "react";
import { useEducations } from "@/hooks/usePortfolioData";
import { ErrorState } from "@/components/ErrorState";
import { SectionLoader } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { CometCard } from "../ui/comet-card";

function formatDate(d?: string) {
  if (!d) return "Present";
  return new Date(d).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function EducationInner() {
  const { data: educations, isLoading, isError, error } = useEducations();



  const sorted = React.useMemo(() => {
    if (!educations) return [];
    return [...educations].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
  }, [educations]);

  if (isError) return <ErrorState title="Error" message={(error as Error)?.message || "Failed to load academic background"} onRetry={() => window.location.reload()} />;

  return (
    <div className="relative min-h-screen w-full bg-[#0d0c0c] border-t border-[#c5a880]/10 py-24 md:py-32 px-8 md:px-24 overflow-hidden">
      <div className="absolute bottom-0 left-0 font-serif text-[18vw] opacity-[0.02] leading-none pointer-events-none select-none">EDU</div>

      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="font-mono text-[10px] tracking-[0.3em] text-[#c5a880] uppercase mb-4">Academic Background</div>
          <h2 className="font-serif text-5xl md:text-7xl">Education</h2>
        </div>

        {isLoading ? (
          <SectionLoader />
        ) : !sorted.length ? (
          <EmptyState title="No Education Added" description="Education entries will appear here once added." />
        ) : (
          <div className="relative">
            {/* Vertical timeline line */}
            <div className="absolute left-6 md:left-8 top-0 bottom-0 w-px bg-gradient-to-b from-[#c5a880]/40 via-[#c5a880]/20 to-transparent" />

            <div className="flex flex-col gap-12">
              {sorted.map((edu, i) => (
                <CometCard>

                  <div key={edu._id} className="relative pl-16 md:pl-20 group animate-fade-in" style={{ animationDelay: `${i * 150}ms` }}>
                    {/* Timeline dot */}
                    <div className="absolute left-4 md:left-6 top-2 w-4 h-4 rounded-full border-2 border-[#c5a880]/50 bg-[#0d0c0c] group-hover:bg-[#c5a880] group-hover:border-[#c5a880] transition-all duration-500 z-10">
                      <div className="absolute inset-0 rounded-full bg-[#c5a880] opacity-0 group-hover:opacity-30 blur-md transition-opacity duration-500" />
                    </div>

                    <div className="glass-panel p-8 md:p-10 rounded-2xl group-hover:border-[#c5a880]/30 transition-all duration-500">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                        <div>
                          <h3 className="font-serif text-2xl md:text-3xl mb-1 group-hover:text-[#c5a880] transition-colors duration-300">{edu.degree}</h3>
                          {edu.fieldOfStudy && <div className="text-sm text-[#c5a880]/80">{edu.fieldOfStudy}</div>}
                        </div>
                        <div className="font-mono text-[10px] tracking-[0.2em] text-[#c5a880]/60 uppercase shrink-0">
                          {formatDate(edu.startDate)} — {edu.isCurrent ? "Present" : formatDate(edu.endDate)}
                        </div>
                      </div>

                      <div className="font-sans text-sm opacity-70 mb-3">{edu.institution}</div>

                      {edu.grade && (
                        <div className="inline-block border border-[#c5a880]/20 px-3 py-1 rounded-full font-mono text-[10px] tracking-widest uppercase text-[#c5a880]/70 mb-4">
                          Grade: {edu.grade}
                        </div>
                      )}

                      {edu.description && <p className="text-sm opacity-50 leading-relaxed mt-2">{edu.description}</p>}
                    </div>
                  </div>
                </CometCard>

              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default function EducationSection() {
  return <EducationInner />;
}
