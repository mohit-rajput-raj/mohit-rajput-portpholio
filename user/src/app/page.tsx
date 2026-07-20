"use client";
import React, { Suspense, useEffect, useState } from "react";
import { SectionLoader } from "@/components/LoadingSkeleton";
import HeroSection from "@/components/sections/HeroSection";
import AboutSection from "@/components/sections/AboutSection";
import DoorTransitionSection from "@/components/sections/DoorTransition";
import SkillsSection from "@/components/sections/SkillsSection";
import ProjectsSection from "@/components/sections/ProjectsSection";
import ExperienceSection from "@/components/sections/ExperienceSection";
import EducationSection from "@/components/sections/EducationSection";
import CertificatesSection from "@/components/sections/CertificatesSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import BlogSection from "@/components/sections/BlogSection";
import ContactSection from "@/components/sections/ContactSection";

export default function Portfolio() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <main className="bg-[#0d0c0c] text-[#f5efe6] font-sans selection:bg-[#c5a880] selection:text-black">
      {/* Global HUD */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50">
        <div className="absolute top-8 left-8 font-serif text-xl tracking-[0.2em] font-bold">MOHIT.</div>
        <div className="absolute top-8 right-8 text-xs tracking-widest font-mono opacity-40">SYS.REV // 1.0.0</div>
        <div className="absolute bottom-8 left-8 text-[10px] tracking-widest font-mono opacity-30 flex flex-col gap-1">
          <span>SCROLL_Y: {Math.round(scrollY)}px</span>
          <span>RENDER_TARGET: WEBGL_NATIVE</span>
        </div>
        <div className="absolute bottom-8 right-8 text-[10px] tracking-widest font-mono opacity-30 text-right flex flex-col">
          <span>STATUS: ONLINE</span>
          <span>PORTFOLIO v1.0</span>
        </div>
      </div>

      <Suspense fallback={<SectionLoader />}>
        <HeroSection scrollY={scrollY} />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <AboutSection scrollY={scrollY} />
      </Suspense>

      {/* <DoorTransitionSection scrollY={scrollY} /> */}

      <Suspense fallback={<SectionLoader />}>
        <SkillsSection scrollY={scrollY} />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ProjectsSection scrollY={scrollY} />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ExperienceSection scrollY={scrollY} />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <EducationSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <CertificatesSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <TestimonialsSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <BlogSection />
      </Suspense>

      <Suspense fallback={<SectionLoader />}>
        <ContactSection scrollY={scrollY} />
      </Suspense>
    </main>
  );
}
