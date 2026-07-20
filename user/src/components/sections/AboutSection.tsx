"use client";
import React from "react";
import { useWorkExperience, useProjects, useCertificates } from "@/hooks/usePortfolioData";
import { ErrorBoundary } from "@/components/ErrorBoundary";
import Script from "next/script";

function AboutInner({ scrollY }: { scrollY: number }) {
  const { data: workExp } = useWorkExperience();
  const { data: projects } = useProjects();
  const { data: certs } = useCertificates();

  const yearsExp = workExp && workExp.length > 0
    ? Math.max(1, new Date().getFullYear() - new Date(
      workExp.reduce((oldest, w) => (new Date(w.startDate) < new Date(oldest.startDate) ? w : oldest)).startDate
    ).getFullYear())
    : "—";
  const projectCount = projects?.length ?? "—";
  const certCount = certs?.length ?? "—";

  return (
    <div className="relative h-[120vh] w-full z-10 bg-[#0d0c0c] border-t border-[#c5a880]/20 shadow-[0_-20px_50px_rgba(0,0,0,0.8)]">
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02]">
        <div className="w-[200%] h-[200%] text-[10px] font-mono leading-none break-all" style={{ wordBreak: "break-all" }}>
          {Array(500).fill("01001000 01100101 01101100 01101100 01101111 ").join("")}
        </div>
      </div>

      <div className="sticky top-0 h-screen flex items-center justify-center px-8 md:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 w-full max-w-7xl items-center">
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-tight section-reveal">
              Shaping digital<br />spaces with<br />intent.
            </h2>
            <div className="w-12 h-[1px] bg-[#c5a880] mb-8" />
            <p className="font-sans text-lg opacity-70 leading-relaxed max-w-md section-reveal">
              I believe in the convergence of aesthetic beauty and engineering excellence. Every interface is a machine, and every line of code is an architectural decision.
            </p>
          </div>

          {/* Spline Model Container with explicit bounds and aspect ratio */}
          <div className="relative w-full h-[550px] md:h-[600px] flex items-center justify-center overflow-hidden">
            <Script
              type="module"
              src="https://unpkg.com/@splinetool/viewer/build/spline-viewer.js"
              strategy="afterInteractive"
            />
            {/* @ts-ignore - spline-viewer is a web component */}
            <spline-viewer
              url="https://prod.spline.design/fJ2ptJKzT-sDkpfO/scene.splinecode"
              events-target="global"
              style={{ width: '100%', height: '100%', display: 'block', scale: '0.5' }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function AboutSection({ scrollY }: { scrollY: number }) {
  return (
    <ErrorBoundary sectionName="About">
      <AboutInner scrollY={scrollY} />
    </ErrorBoundary>
  );
}
{/* <div className="flex items-center justify-center">
            <div className="glass-panel p-12 rounded-2xl w-full max-w-md relative overflow-hidden">
              <div className="relative z-10 flex flex-col gap-10">
                <div className="border-l-2 border-[#c5a880] pl-6">
                  <div className="text-5xl font-serif text-white mb-2 counter-animate">{yearsExp}+</div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880]">Years of Experience</div>
                </div>
                <div className="border-l-2 border-[#c5a880]/40 pl-6">
                  <div className="text-5xl font-serif text-white mb-2 counter-animate">{projectCount}+</div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880]">Selected Projects</div>
                </div>
                <div className="border-l-2 border-[#c5a880]/20 pl-6">
                  <div className="text-5xl font-serif text-white mb-2 counter-animate">{certCount}</div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880]">Certifications</div>
                </div>
              </div>
            </div>
          </div> */}