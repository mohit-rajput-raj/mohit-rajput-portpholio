"use client";
import React, { useState, useEffect, useRef } from "react";
import { useTestimonials } from "@/hooks/usePortfolioData";
import { ErrorState } from "@/components/ErrorState";
import { SectionLoader } from "@/components/LoadingSkeleton";
import { EmptyState } from "@/components/EmptyState";
import { Star, ChevronLeft, ChevronRight } from "lucide-react";

function TestimonialsInner() {
  const { data: testimonials, isLoading, isError, error } = useTestimonials();
  const [active, setActive] = useState(0);
  const intervalRef = useRef<any>(null);



  const list = testimonials ?? [];

  // Auto-advance
  useEffect(() => {
    if (list.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setActive((p) => (p + 1) % list.length);
    }, 6000);
    return () => clearInterval(intervalRef.current);
  }, [list.length]);

  if (isError) return <ErrorState title="Error" message="Failed to load testimonials" onRetry={() => window.location.reload()} />;

  const go = (dir: number) => {
    clearInterval(intervalRef.current);
    setActive((p) => (p + dir + list.length) % list.length);
  };

  const current = list[active];

  return (
    <div className="relative min-h-[80vh] w-full bg-[#0d0c0c] border-t border-[#c5a880]/10 py-24 md:py-32 px-8 md:px-24 overflow-hidden">
      <div className="absolute inset-0 bg-architect-grid opacity-30" />

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="font-mono text-[10px] tracking-[0.3em] text-[#c5a880] uppercase mb-4">Client Testimonials</div>
          <h2 className="font-serif text-5xl md:text-7xl">Voices of Trust</h2>
        </div>

        {isLoading ? (
          <SectionLoader />
        ) : !list.length ? (
          <EmptyState title="No Testimonials Yet" description="Client testimonials will appear here." />
        ) : current ? (
          <div className="flex flex-col items-center text-center">
            <div className="glass-panel p-12 md:p-16 rounded-3xl max-w-3xl w-full relative animate-fade-in" key={current._id}>
              {/* Quote mark */}
              <div className="absolute top-8 left-10 font-serif text-8xl text-[#c5a880]/10 leading-none select-none">&ldquo;</div>

              {/* Stars */}
              <div className="flex justify-center gap-1 mb-8">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} size={16} className={i < current.rating ? "text-[#c5a880] fill-[#c5a880]" : "text-[#c5a880]/20"} />
                ))}
              </div>

              <p className="font-serif text-xl md:text-2xl leading-relaxed opacity-80 mb-10 italic">
                &ldquo;{current.feedback}&rdquo;
              </p>

              <div className="flex items-center justify-center gap-4">
                {current.avatar ? (
                  <img src={current.avatar} alt={current.clientName} className="w-14 h-14 rounded-full object-cover border-2 border-[#c5a880]/30" />
                ) : (
                  <div className="w-14 h-14 rounded-full border-2 border-[#c5a880]/30 flex items-center justify-center bg-[#c5a880]/10">
                    <span className="font-serif text-xl text-[#c5a880]">{current.clientName.charAt(0)}</span>
                  </div>
                )}
                <div className="text-left">
                  <div className="font-serif text-lg">{current.clientName}</div>
                  <div className="text-xs opacity-50">
                    {current.position}{current.company ? ` at ${current.company}` : ""}
                  </div>
                </div>
              </div>
            </div>

            {/* Nav */}
            {list.length > 1 && (
              <div className="flex items-center gap-6 mt-10">
                <button onClick={() => go(-1)} className="w-12 h-12 rounded-full border border-[#c5a880]/30 flex items-center justify-center hover:bg-[#c5a880] hover:text-black transition-all">
                  <ChevronLeft size={20} />
                </button>
                <div className="flex gap-2">
                  {list.map((_, i) => (
                    <button key={i} onClick={() => { clearInterval(intervalRef.current); setActive(i); }} className={`w-2 h-2 rounded-full transition-all duration-500 ${i === active ? "bg-[#c5a880] w-6" : "bg-[#c5a880]/30"}`} />
                  ))}
                </div>
                <button onClick={() => go(1)} className="w-12 h-12 rounded-full border border-[#c5a880]/30 flex items-center justify-center hover:bg-[#c5a880] hover:text-black transition-all">
                  <ChevronRight size={20} />
                </button>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function TestimonialsSection() {
  return <TestimonialsInner />;
}
