"use client";
import React, { useEffect, useRef, useState } from "react";
import { MoveRight, ExternalLink } from "lucide-react";
import { useProjects } from "@/hooks/usePortfolioData";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SectionLoader } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";

function ProjectsInner({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const { data: projects, isLoading, isError, error } = useProjects();

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const totalScroll = rect.height - vh;
    const currentScroll = -rect.top;
    setProgress(Math.max(0, Math.min(1, currentScroll / totalScroll)));
  }, [scrollY]);



  const sorted = React.useMemo(() => {
    if (!projects) return [];
    return [...projects].sort((a, b) => a.order - b.order);
  }, [projects]);

  if (isError) return (
    <div ref={ref} className="relative h-[100vh] w-full bg-[#0d0c0c] border-y border-[#c5a880]/20 flex items-center justify-center">
      <ErrorState title="Projects Unavailable" message={(error as Error)?.message || "Could not load projects data."} onRetry={() => window.location.reload()} />
    </div>
  );

  return (
    <div ref={ref} className="relative h-[400vh] w-full bg-[#0a0a0a]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center bg-[#0d0c0c] border-y border-[#c5a880]/20">
        <div className="absolute top-1/2 left-0 -translate-y-1/2 font-serif text-[30vw] opacity-[0.03] whitespace-nowrap pointer-events-none" style={{ transform: `translateY(-50%) translateX(${progress * -50}%)` }}>
          SELECTED WORKS
        </div>

        <div className="absolute top-24 left-12 md:left-24 z-10">
          <h2 className="font-serif text-5xl md:text-7xl mb-2">Architectural<br />Case Studies</h2>
          <div className="font-mono text-[10px] text-[#c5a880] tracking-[0.2em] uppercase">Horizontal Progression [{Math.round(progress * 100)}%]</div>
        </div>

        {isLoading ? (
          <div className="mt-32"><SectionLoader /></div>
        ) : !sorted.length ? (
          <div className="mt-32"><EmptyState title="No Projects Yet" description="Projects will appear here once published." /></div>
        ) : (
          <div className="flex gap-16 px-12 md:px-24 w-max mt-32" style={{ transform: `translateX(calc(${progress * -100}% + ${progress * 50}vw))` }}>
            {sorted.toReversed().map((project, i) => (
              <div key={project._id} className="w-[80vw] md:w-[50vw] max-w-2xl shrink-0 group cursor-pointer">
                <div className="w-full aspect-[4/3] bg-[#1a1816] rounded-sm overflow-hidden relative mb-8 border border-white/5">
                  {project.images?.[0] ? (
                    <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-700" />
                  ) : (
                    <>
                      <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(197,168,128,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-[bg-pan_3s_linear_infinite]" />
                      <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-[#c5a880] opacity-50 uppercase tracking-widest">
                        PROJECT // {String(i + 1).padStart(2, "0")}
                      </div>
                    </>
                  )}
                  <div className="absolute inset-0 bg-[#c5a880] mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                  {/* Tech tags overlay */}
                  <div className="absolute bottom-4 left-4 flex flex-wrap gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    {project.technologies?.slice(0, 4).map((tech) => (
                      <span key={tech} className="px-2 py-1 bg-black/70 backdrop-blur-sm text-[9px] font-mono text-[#c5a880] tracking-widest uppercase rounded">{tech}</span>
                    ))}
                  </div>
                </div>

                <div className="flex justify-between items-start border-b border-[#c5a880]/30 pb-6 mb-6">
                  <div>
                    <div className="font-mono text-[10px] text-[#c5a880] tracking-[0.2em] uppercase mb-3">
                      0{i + 1} // {project.isFeatured ? "FEATURED" : "PROJECT"}
                    </div>
                    <h3 className="font-serif text-4xl md:text-5xl group-hover:text-[#c5a880] transition-colors duration-300">{project.title}</h3>
                  </div>
                  <div className="flex gap-3">
                    {project.githubUrl && (
                      <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#c5a880] hover:text-[#c5a880] transition-all duration-300">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" /><path d="M9 18c-4.51 2-5-2-7-2" /></svg>
                      </a>
                    )}
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" onClick={(e) => e.stopPropagation()} className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:border-[#c5a880] hover:-rotate-45 transition-all duration-300">
                        <MoveRight size={16} className="text-[#c5a880]" />
                      </a>
                    )}
                  </div>
                </div>
                <p className="font-sans text-sm opacity-60 w-3/4">{project.description}</p>
              </div>
            ))}
            <div className="w-[20vw] shrink-0" />
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProjectsSection({ scrollY }: { scrollY: number }) {
  return <ProjectsInner scrollY={scrollY} />;
}
