"use client";
import React, { useRef, useState, useEffect } from "react";
import { useWorkExperience } from "@/hooks/usePortfolioData";
import { ErrorState } from "@/components/ErrorState";
import { SectionLoader } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { ChevronRight } from "lucide-react";
import { CometCard } from "../ui/comet-card";

function formatDate(d?: string) {
  if (!d) return "Present";
  return new Date(d).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

function ExperienceInner({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const { data: workExp, isLoading, isError, error } = useWorkExperience();

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = Math.max(0, Math.min(1, (vh - rect.top) / (rect.height)));
    setProgress(p);
  }, [scrollY]);



  const sorted = React.useMemo(() => {
    if (!workExp) return [];
    return [...workExp].sort((a, b) => new Date(b.startDate).getTime() - new Date(a.startDate).getTime());
  }, [workExp]);

  if (isError) return <ErrorState title="Error" message={(error as Error)?.message || "Failed to load work experience"} onRetry={() => window.location.reload()} />;

  const active = sorted[activeIdx];

  return (
    <div ref={ref} className="relative min-h-screen w-full bg-[#0a0908] border-t border-[#c5a880]/10 py-24 md:py-32 px-8 md:px-24 overflow-hidden">
      {/* Background */}
      <div className="absolute top-0 right-0 font-serif text-[20vw] opacity-[0.02] leading-none pointer-events-none select-none">EXP</div>

      <div className="max-w-7xl mx-auto">
        <div className="mb-16">
          <div className="font-mono text-[10px] tracking-[0.3em] text-[#c5a880] uppercase mb-4">Career Timeline</div>
          <h2 className="font-serif text-5xl md:text-7xl">Work Experience</h2>
        </div>

        {isLoading ? (
          <SectionLoader />
        ) : !sorted.length ? (
          <EmptyState title="No Experience Added" description="Work experience entries will be displayed here." />
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-[300px_1fr] gap-12">
            {/* Timeline nav */}
            <div className="flex flex-col gap-1">
              {sorted.map((exp, i) => (

                <button key={exp._id} onClick={() => setActiveIdx(i)} className={`text-left p-4 rounded-lg transition-all duration-500 group ${i === activeIdx ? "glass-panel border-l-2 !border-l-[#c5a880]" : "hover:bg-white/5 border-l-2 border-l-transparent"}`}>
                  <div className="font-mono text-[9px] tracking-[0.2em] uppercase text-[#c5a880]/60 mb-1">{formatDate(exp.startDate)} — {exp.isCurrent ? "Present" : formatDate(exp.endDate)}</div>
                  <div className={`font-serif text-lg transition-colors ${i === activeIdx ? "text-[#c5a880]" : "text-[#f5efe6]/70"}`}>{exp.position}</div>
                  <div className="text-xs opacity-50">{exp.company}</div>
                </button>
                // </CometCard>
              ))}
            </div>

            {/* Detail panel */}
            {active && (
              <CometCard>


                <div className="glass-panel p-10 md:p-14 rounded-2xl animate-fade-in" key={active._id}>
                  <div className="flex items-start justify-between mb-8">
                    <div>
                      <h3 className="font-serif text-3xl md:text-4xl mb-2">{active.position}</h3>
                      <div className="font-mono text-sm text-[#c5a880]">{active.company} {active.location && `· ${active.location}`}</div>
                    </div>
                    {active.isCurrent && (
                      <span className="px-3 py-1 border border-green-500/30 text-green-400 font-mono text-[9px] tracking-widest uppercase rounded-full">Active</span>
                    )}
                  </div>

                  {active.description && <p className="text-sm opacity-70 leading-relaxed mb-8">{active.description}</p>}

                  {active.responsibilities?.length > 0 && (
                    <div className="mb-8">
                      <div className="font-mono text-[10px] tracking-[0.2em] text-[#c5a880]/70 uppercase mb-4">Key Responsibilities</div>
                      <ul className="space-y-3">
                        {active.responsibilities.map((r, i) => (
                          <li key={i} className="flex items-start gap-3 text-sm opacity-70">
                            <ChevronRight size={14} className="text-[#c5a880] mt-0.5 shrink-0" />{r}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {active.technologies?.length > 0 && (
                    <div>
                      <div className="font-mono text-[10px] tracking-[0.2em] text-[#c5a880]/70 uppercase mb-4">Tech Stack</div>
                      <div className="flex flex-wrap gap-2">
                        {active.technologies.map((t) => (
                          <span key={t} className="px-3 py-1.5 border border-[#c5a880]/20 rounded-full font-mono text-[10px] tracking-widest uppercase text-[#c5a880]/80 hover:bg-[#c5a880]/10 transition-colors">{t}</span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </CometCard>

            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ExperienceSection({ scrollY }: { scrollY: number }) {
  return <ExperienceInner scrollY={scrollY} />;
}
