"use client";
import React, { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { useSocialLinks, useActiveResume } from "@/hooks/usePortfolioData";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import { Download, ExternalLink } from "lucide-react";

function HeroInner({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const { data: socialLinks } = useSocialLinks();
  const { data: activeResume } = useActiveResume();

  useEffect(() => {
    if (!ref.current) return;
    const vh = window.innerHeight;
    const p = Math.max(0, Math.min(1, scrollY / vh));
    setProgress(p);
  }, [scrollY]);

  return (
    <div className="relative h-screen w-full bg-architect-grid">
      {/* Spline 3D Background */}
      <Script
        type="module"
        src="https://unpkg.com/@splinetool/viewer/build/spline-viewer.js"
        strategy="afterInteractive"
      />
      <div className="absolute inset-0 z-0">
        {/* @ts-ignore - spline-viewer is a web component */}
        <spline-viewer
          url="https://prod.spline.design/FVZWbQH2B6ndj9UU/scene.splinecode"
          events-target="global"
          style={{ width: '100%', height: '100%' }}
        />
      </div>

      <div
        ref={ref}
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden z-10"
        style={{
          opacity: 1 - progress * 1.5,
          transform: `scale(${1 - progress * 0.1}) translateY(${progress * 100}px)`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <h1 className="text-[25vw] font-serif whitespace-nowrap leading-none tracking-tighter">CRAFT</h1>
        </div>

        <div className="z-10 flex flex-col items-center text-center">
          <p className="font-mono tracking-[0.4em] text-[#c5a880] text-[10px] mb-8 uppercase border border-[#c5a880]/30 px-4 py-1 rounded-full animate-fade-in">
            Creative Developer
          </p>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tight leading-none mb-8 animate-slide-up">
            Mechanical<br />Precision
          </h1>
          <div className="max-w-md text-sm opacity-60 font-sans leading-relaxed px-4 animate-fade-in-delay">
            Engineered digital experiences built with mathematical precision,
            architectural rigor, and uncompromising aesthetic standards.
          </div>

          {/* Social links + Resume */}
          <div className="mt-10 flex items-center gap-6 animate-fade-in-delay-2">
            {activeResume && (
              <a
                href={activeResume.fileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-6 py-3 bg-[#c5a880] text-black rounded-sm font-mono text-[10px] tracking-[0.2em] uppercase hover:bg-white transition-colors duration-300"
              >
                <Download size={14} /> Resume
              </a>
            )}
            {socialLinks && socialLinks.filter(l => l.isActive).slice(0, 4).map((link) => (
              <a
                key={link._id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-full border border-[#c5a880]/30 flex items-center justify-center hover:bg-[#c5a880] hover:text-black transition-all duration-300 group"
                title={link.platform}
              >
                <span className="font-mono text-[9px] uppercase tracking-wider group-hover:scale-110 transition-transform">
                  {link.platform.slice(0, 2)}
                </span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function HeroSection({ scrollY }: { scrollY: number }) {
  return (
    <ErrorBoundary sectionName="Hero">
      <HeroInner scrollY={scrollY} />
    </ErrorBoundary>
  );
}
