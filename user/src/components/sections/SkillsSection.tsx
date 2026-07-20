"use client";
import React, { useEffect, useRef, useState } from "react";
import { X, MoveRight } from "lucide-react";
import { useSkills } from "@/hooks/usePortfolioData";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { SectionLoader } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { ErrorState } from "@/components/ErrorState";
import type { Skill } from "@/lib/types";
import { CometCard } from "../ui/comet-card";

function SkillDetailView({ skill, onClose }: { skill: { category: string; skills: Skill[] }; onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollP, setScrollP] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    setScrollP(scrollLeft / (scrollWidth - clientWidth || 1));
  };

  return (
    <div className="w-full h-full bg-[#0d0c0c]/90 backdrop-blur-xl flex flex-col items-center justify-center relative p-8 md:p-24">
      <button onClick={onClose} className="absolute top-12 right-12 md:top-24 md:right-24 text-[#c5a880] hover:text-white transition-colors flex items-center gap-4 group">
        <span className="font-mono text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">Return</span>
        <div className="w-12 h-12 rounded-full border border-[#c5a880]/30 flex items-center justify-center group-hover:bg-[#c5a880] group-hover:text-black transition-all">
          <X size={20} />
        </div>
      </button>

      <div className="w-full max-w-7xl mb-12 flex justify-between items-end border-b border-[#c5a880]/20 pb-8">
        <div>
          <div className="font-mono text-[10px] tracking-[0.2em] text-[#c5a880] uppercase mb-4">Category Breakdown</div>
          <h2 className="font-serif text-5xl md:text-7xl">{skill.category}</h2>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[#c5a880]/50 font-mono text-[10px] tracking-widest uppercase">
          Scroll horizontally to inspect <MoveRight size={16} />
        </div>
      </div>

      <div ref={scrollRef} onScroll={handleScroll} className="w-full max-w-7xl flex gap-8 overflow-x-auto snap-x snap-mandatory py-12 hide-scrollbar perspective-container">
        {skill.skills.map((s, i) => {
          const cardP = (scrollP * (skill.skills.length - 1)) - i;
          const distance = Math.abs(cardP);
          const rotateY = cardP * -20;
          const translateZ = distance * -100;
          const opacity = Math.max(0.2, 1 - distance * 0.4);
          return (
            <div key={s._id} className="snap-center min-w-[320px] md:min-w-[400px] h-[400px] glass-panel p-10 flex flex-col justify-between transform-3d transition-transform duration-100 ease-out" style={{ transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px)`, opacity }}>
              <div>
                <div className="font-mono text-[#c5a880] text-xs mb-6">[{String(i + 1).padStart(2, "0")}]</div>
                <h3 className="font-serif text-3xl mb-4">{s.name}</h3>
                {s.icon && <div className="inline-block border border-[#c5a880]/30 text-[#c5a880] font-mono text-[10px] px-3 py-1 rounded-full uppercase tracking-widest mb-6">{s.icon}</div>}
              </div>
              <div>
                <div className="flex justify-between text-[10px] font-mono tracking-widest uppercase text-[#c5a880]/70 mb-2">
                  <span>Proficiency</span><span>{s.proficiency}%</span>
                </div>
                <div className="w-full h-1 bg-[#c5a880]/10 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-[#c5a880] to-[#e8d5b7] rounded-full transition-all duration-1000" style={{ width: `${s.proficiency}%` }} />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function SkillsInner({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState<{ category: string; skills: Skill[] } | null>(null);
  const { data: skills, isLoading, isError, error } = useSkills();

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const totalScroll = rect.height - vh;
    const currentScroll = -rect.top;
    setProgress(Math.max(0, Math.min(1, currentScroll / totalScroll)));
  }, [scrollY]);

  // Group skills by category
  const grouped = React.useMemo(() => {
    if (!skills) return [];
    const map = new Map<string, Skill[]>();
    skills.forEach((s) => {
      const arr = map.get(s.category) || [];
      arr.push(s);
      map.set(s.category, arr);
    });
    return Array.from(map.entries()).map(([category, items]) => ({ category, skills: items }));
  }, [skills]);

  const radius = 380;
  const cylinderRotation = progress * 360;

  if (isError) return (
    <div ref={ref} className="relative h-[250vh] w-full bg-architect-grid z-10">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center">
        <ErrorState title="Skills Unavailable" message={(error as Error)?.message || "Could not load skills data."} onRetry={() => window.location.reload()} />
      </div>
    </div>
  );

  return (
    <div ref={ref} className="relative h-[250vh] w-full bg-architect-grid z-10">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden perspective-container">
        <div className={`absolute top-24 text-center transition-opacity duration-500 ${selectedCategory ? "opacity-0" : "opacity-100"}`}>
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide mb-4">Core Capabilities</h2>
          <p className="font-mono text-[10px] tracking-widest text-[#c5a880] uppercase">Select a category to inspect</p>
        </div>

        {isLoading ? (
          <SectionLoader />
        ) : !grouped.length ? (
          <EmptyState title="No Skills Yet" description="Skills will appear here once they are added." />
        ) : (
          <>
            <div className={`relative w-[300px] h-[400px] transform-3d transition-all duration-700 ease-out mt-16 ${selectedCategory ? "scale-50 opacity-0 pointer-events-none translate-y-32" : "scale-100 opacity-100"}`} style={{ transform: `rotateX(-8deg) rotateY(${cylinderRotation}deg)` }}>
              {grouped.map((group, index) => {
                const angle = (360 / grouped.length) * index;
                return (
                  // <CometCard>

                  <div key={group.category} className="absolute top-0 left-0 w-full h-full transform-3d cursor-pointer group" style={{ transform: `rotateY(${angle}deg) translateZ(${radius}px)` }} onClick={() => setSelectedCategory(group)}>
                    <div className="glass-panel w-full h-full p-8 rounded-xl flex flex-col items-center justify-center text-center gap-6 border-t border-[#c5a880]/20 hover:border-[#c5a880] transition-colors duration-300">
                      <div className="w-12 h-12 rounded-full border border-[#c5a880]/30 flex items-center justify-center text-[#c5a880] opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 font-mono text-lg">
                        {group.skills.length}
                      </div>
                      <h3 className="font-serif text-2xl">{group.category}</h3>
                      <p className="font-mono text-[10px] text-[#c5a880] tracking-widest uppercase">{group.skills.length} Skills</p>
                    </div>
                  </div>
                  // </CometCard>
                );
              })}
            </div>

            <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 delay-100 ${selectedCategory ? "opacity-100 scale-100 pointer-events-auto" : "opacity-0 scale-110 pointer-events-none"}`}>
              {selectedCategory && <SkillDetailView skill={selectedCategory} onClose={() => setSelectedCategory(null)} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
}

export default function SkillsSection({ scrollY }: { scrollY: number }) {
  return <SkillsInner scrollY={scrollY} />;
}
