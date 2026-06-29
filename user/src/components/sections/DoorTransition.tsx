"use client";
import React, { useEffect, useRef, useState } from "react";

export default function DoorTransitionSection({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const totalScroll = rect.height;
    const currentScroll = vh - rect.top;
    const p = Math.max(0, Math.min(1, currentScroll / totalScroll));
    setProgress(p);
  }, [scrollY]);

  const doorState = progress < 0.5 ? progress * 2 : (1 - progress) * 2;

  return (
    <div ref={ref} className="relative h-[150vh] w-full z-20">
      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">
        <div className={`absolute inset-0 bg-architect-grid transition-opacity duration-0 ${progress > 0.5 ? "opacity-100" : "opacity-0"}`} />
        <div className="door door-left" style={{ transform: `translateX(${(1 - doorState) * -100}%)` }}>
          <div className="door-center-line" />
          <div className="w-24 h-48 border-r border-[#c5a880]/30 bg-[#0d0c0c] rounded-l-full translate-x-24 shadow-[inset_-10px_0_40px_rgba(0,0,0,0.8)]" />
        </div>
        <div className="door door-right" style={{ transform: `translateX(${(1 - doorState) * 100}%)` }}>
          <div className="door-center-line" />
          <div className="w-24 h-48 border-l border-[#c5a880]/30 bg-[#0d0c0c] rounded-r-full -translate-x-24 shadow-[inset_10px_0_40px_rgba(0,0,0,0.8)] flex items-center pl-6">
            <span className="font-serif text-[#c5a880] text-3xl opacity-50" style={{ opacity: doorState }}>III</span>
          </div>
        </div>
      </div>
    </div>
  );
}
