"use client";
// import Cube from '@/components/cube';
import React, { useEffect, useRef, useState } from "react";
import { MoveRight, Code, PenTool, Database, Globe, Layers, Cpu, Smartphone, Monitor, X, ChevronRight } from "lucide-react";

// --- DUMMY DATA ---
const SKILLS = [
  {
    name: "Frontend Arch1.", icon: Monitor, desc: "React, Next.js, Vue",
    details: [
      { id: "f1", title: "Component Systems", tech: "React 19 / Hooks", text: "Building isolated, testable, and highly reusable components." },
      { id: "f2", title: "Server-Side Rendering", tech: "Next.js / App Router", text: "Optimizing initial load times and SEO with hybrid rendering." },
      { id: "f3", title: "Motion Engineering", tech: "Framer / GSAP", text: "Crafting fluid, mathematically precise 60fps animations." },
      { id: "f4", title: "State Design", tech: "Zustand / Redux", text: "Managing complex, deeply nested synchronous and async states." },
    ]
  },
  {
    name: "Frontend Arch6.", icon: Monitor, desc: "React, Next.js, Vue",
    details: [
      { id: "f1", title: "Component Systems", tech: "React 19 / Hooks", text: "Building isolated, testable, and highly reusable components." },
      { id: "f2", title: "Server-Side Rendering", tech: "Next.js / App Router", text: "Optimizing initial load times and SEO with hybrid rendering." },
      { id: "f3", title: "Motion Engineering", tech: "Framer / GSAP", text: "Crafting fluid, mathematically precise 60fps animations." },
      { id: "f4", title: "State Design", tech: "Zustand / Redux", text: "Managing complex, deeply nested synchronous and async states." },
    ]
  },
  {
    name: "Frontend Arch3.", icon: Monitor, desc: "React, Next.js, Vue",
    details: [
      { id: "f1", title: "Component Systems", tech: "React 19 / Hooks", text: "Building isolated, testable, and highly reusable components." },
      { id: "f2", title: "Server-Side Rendering", tech: "Next.js / App Router", text: "Optimizing initial load times and SEO with hybrid rendering." },
      { id: "f3", title: "Motion Engineering", tech: "Framer / GSAP", text: "Crafting fluid, mathematically precise 60fps animations." },
      { id: "f4", title: "State Design", tech: "Zustand / Redux", text: "Managing complex, deeply nested synchronous and async states." },
    ]
  },
  {
    name: "Frontend Arch5.", icon: Monitor, desc: "React, Next.js, Vue",
    details: [
      { id: "f1", title: "Component Systems", tech: "React 19 / Hooks", text: "Building isolated, testable, and highly reusable components." },
      { id: "f2", title: "Server-Side Rendering", tech: "Next.js / App Router", text: "Optimizing initial load times and SEO with hybrid rendering." },
      { id: "f3", title: "Motion Engineering", tech: "Framer / GSAP", text: "Crafting fluid, mathematically precise 60fps animations." },
      { id: "f4", title: "State Design", tech: "Zustand / Redux", text: "Managing complex, deeply nested synchronous and async states." },
    ]
  },
  {
    name: "Frontend Arch2.", icon: Monitor, desc: "React, Next.js, Vue",
    details: [
      { id: "f1", title: "Component Systems", tech: "React 19 / Hooks", text: "Building isolated, testable, and highly reusable components." },
      { id: "f2", title: "Server-Side Rendering", tech: "Next.js / App Router", text: "Optimizing initial load times and SEO with hybrid rendering." },
      { id: "f3", title: "Motion Engineering", tech: "Framer / GSAP", text: "Crafting fluid, mathematically precise 60fps animations." },
      { id: "f4", title: "State Design", tech: "Zustand / Redux", text: "Managing complex, deeply nested synchronous and async states." },
    ]
  },
  {
    name: "Frontend Arch.", icon: Monitor, desc: "React, Next.js, Vue",
    details: [
      { id: "f1", title: "Component Systems", tech: "React 19 / Hooks", text: "Building isolated, testable, and highly reusable components." },
      { id: "f2", title: "Server-Side Rendering", tech: "Next.js / App Router", text: "Optimizing initial load times and SEO with hybrid rendering." },
      { id: "f3", title: "Motion Engineering", tech: "Framer / GSAP", text: "Crafting fluid, mathematically precise 60fps animations." },
      { id: "f4", title: "State Design", tech: "Zustand / Redux", text: "Managing complex, deeply nested synchronous and async states." },
    ]
  },
  {
    name: "Backend Systems", icon: Database, desc: "Node, Python, Go",
    details: [
      { id: "b1", title: "Microservices", tech: "Node.js / Docker", text: "Decoupling monolithic architectures into scalable microservices." },
      { id: "b2", title: "Data Pipelines", tech: "Python / Pandas", text: "Ingesting and transforming high-velocity data streams." },
      { id: "b3", title: "High Concurrency", tech: "Golang / Goroutines", text: "Building heavily multi-threaded backends for real-time apps." },
    ]
  },
  {
    name: "UI/UX Design", icon: PenTool, desc: "Figma, Framer",
    details: [
      { id: "u1", title: "Design Systems", tech: "Figma / Variables", text: "Architecting token-based design systems for brand consistency." },
      { id: "u2", title: "Rapid Prototyping", tech: "Framer / Principle", text: "Creating interactive, high-fidelity prototypes for stakeholder buy-in." },
      { id: "u3", title: "User Research", tech: "A/B Testing / Analytics", text: "Data-driven decisions to optimize user conversion funnels." },
    ]
  },
  {
    name: "Cloud Infra", icon: Globe, desc: "AWS, Docker, CI/CD",
    details: [
      { id: "c1", title: "Containerization", tech: "Docker / K8s", text: "Orchestrating deployments across distributed environments." },
      { id: "c2", title: "Serverless", tech: "AWS Lambda / Vercel", text: "Deploying highly scalable, zero-maintenance compute functions." },
      { id: "c3", title: "Continuous Integration", tech: "GitHub Actions", text: "Automating testing, linting, and deployment pipelines." },
    ]
  },
];

const PROJECTS = [
  { title: "CHRONOS", category: "E-Commerce", year: "2025", desc: "A high-end configurator for luxury mechanical timepieces.", imgId: "1" },
  { title: "VERDANT", category: "Architecture", year: "2024", desc: "An eco-luxury architectural catalog with interactive 3D models.", imgId: "2" },
  { title: "AETHER", category: "Utility", year: "2024", desc: "A minimalist workspace utility designed for deep focus.", imgId: "3" },
  { title: "NEXUS", category: "Web3", year: "2023", desc: "Decentralized finance dashboard with real-time charting.", imgId: "4" },
  { title: "ECLIPSE", category: "Editorial", year: "2023", desc: "Digital magazine platform featuring complex typography layouts.", imgId: "5" },
];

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

      {/* Global Technical HUD - Reduces blank spaces and adds a professional touch */}
      <div className="fixed top-0 left-0 w-full h-full pointer-events-none z-50">
        <div className="absolute top-8 left-8 font-serif text-xl tracking-[0.2em] font-bold">A. SMITH</div>
        <div className="absolute top-8 right-8 text-xs tracking-widest font-mono opacity-40">SYS.REV // 0.9.4</div>
        <div className="absolute bottom-8 left-8 text-[10px] tracking-widest font-mono opacity-30 flex flex-col gap-1">
          <span>SCROLL_Y: {Math.round(scrollY)}px</span>
          {/* <span>VIEW_PORT: {typeof window !== 'undefined' ? window.innerHeight : 0}vh</span> */}
          <span>RENDER_TARGET: WEBGL_NATIVE</span>
        </div>
        <div className="absolute bottom-8 right-8 text-[10px] tracking-widest font-mono opacity-30 text-right">
          <span>LAT: 34.0522 N</span>
          <span>LON: -118.2437 W</span>
        </div>
      </div>

      <HeroSection scrollY={scrollY} />
      <AboutSection scrollY={scrollY} />
      <DoorTransitionSection scrollY={scrollY} />
      <SkillsSection scrollY={scrollY} />
      <ProjectsHorizontalSection scrollY={scrollY} />
      <ContactSection scrollY={scrollY} />

    </main>
  );
}

// ==========================================
// 1. HERO SECTION (Parallax Out)
// ==========================================
function HeroSection({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const vh = window.innerHeight;
    // Progress from 0 (top) to 1 (scrolled 100vh)
    const p = Math.max(0, Math.min(1, scrollY / vh));
    setProgress(p);
  }, [scrollY]);

  return (
    <div className="relative h-screen w-full bg-architect-grid">
      <div
        ref={ref}
        className="sticky top-0 h-screen w-full flex flex-col items-center justify-center overflow-hidden"
        style={{
          // Creative Out: Fades out and scales down as you scroll away
          opacity: 1 - progress * 1.5,
          transform: `scale(${1 - progress * 0.1}) translateY(${progress * 100}px)`,
        }}
      >
        <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
          <h1 className="text-[25vw] font-serif whitespace-nowrap leading-none tracking-tighter">CRAFT</h1>
        </div>

        <div className="z-10 flex flex-col items-center text-center">
          <p className="font-mono tracking-[0.4em] text-[#c5a880] text-[10px] mb-8 uppercase border border-[#c5a880]/30 px-4 py-1 rounded-full">Creative Developer</p>
          <h1 className="font-serif text-6xl md:text-8xl lg:text-9xl tracking-tight leading-none mb-8">
            Mechanical<br />Precision
          </h1>

          <div className="max-w-md text-sm opacity-60 font-sans leading-relaxed px-4">
            Engineered digital experiences built with mathematical precision, architectural rigor, and uncompromising aesthetic standards.
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 2. ABOUT SECTION (Overlap Reveal)
// ==========================================
function AboutSection({ scrollY }: { scrollY: number }) {
  return (
    <div className="relative h-[120vh] w-full z-10 bg-[#0d0c0c] border-t border-[#c5a880]/20 shadow-[0_-20px_50px_rgba(0,0,0,0.8)]">
      {/* Dense background text */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-[0.02]">
        <div className="w-[200%] h-[200%] text-[10px] font-mono leading-none break-all" style={{ wordBreak: 'break-all' }}>
          {Array(500).fill("01001000 01100101 01101100 01101100 01101111 ").join("")}
        </div>
      </div>

      <div className="sticky top-0 h-screen flex items-center justify-center px-8 md:px-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 md:gap-24 w-full max-w-7xl">
          <div className="flex flex-col justify-center">
            <h2 className="font-serif text-5xl md:text-7xl mb-8 leading-tight">
              Shaping digital<br />spaces with<br />intent.
            </h2>
            <div className="w-12 h-[1px] bg-[#c5a880] mb-8" />
            <p className="font-sans text-lg opacity-70 leading-relaxed max-w-md">
              I believe in the convergence of aesthetic beauty and engineering excellence. Every interface is a machine, and every line of code is an architectural decision.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <div className="glass-panel p-12 rounded-2xl w-full max-w-md relative overflow-hidden">
              <div className="relative z-10 flex flex-col gap-10">
                <div className="border-l-2 border-[#c5a880] pl-6">
                  <div className="text-5xl font-serif text-white mb-2">05+</div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880]">Years of Experience</div>
                </div>
                <div className="border-l-2 border-[#c5a880]/40 pl-6">
                  <div className="text-5xl font-serif text-white mb-2">40+</div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880]">Selected Projects</div>
                </div>
                <div className="border-l-2 border-[#c5a880]/20 pl-6">
                  <div className="text-5xl font-serif text-white mb-2">12</div>
                  <div className="font-mono text-[10px] tracking-[0.2em] uppercase text-[#c5a880]">Industry Awards</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 3. DOOR TRANSITION (About -> Skills)
// ==========================================
function DoorTransitionSection({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    // We want progress to go from 0 to 1 as the section passes through the viewport
    const totalScroll = rect.height;
    const currentScroll = vh - rect.top;
    const p = Math.max(0, Math.min(1, currentScroll / totalScroll));
    setProgress(p);
  }, [scrollY]);

  // progress goes 0 -> 1 over 150vh.
  // 0 to 0.5: doors close.
  // 0.5 to 1: doors open.
  const doorState = progress < 0.5 ? progress * 2 : (1 - progress) * 2; // 0 (open) -> 1 (closed) -> 0 (open)

  return (
    <div ref={ref} className="relative h-[150vh] w-full z-20">
      <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">

        {/* Background reveals the Skills grid when doors are closed (>0.5) */}
        <div className={`absolute inset-0 bg-architect-grid transition-opacity duration-0 ${progress > 0.5 ? 'opacity-100' : 'opacity-0'}`} />

        <div className="door door-left" style={{ transform: `translateX(${(1 - doorState) * -100}%)` }}>
          <div className="door-center-line" />
          <div className="w-24 h-48 border-r border-[#c5a880]/30 bg-[#0d0c0c] rounded-l-full translate-x-24 shadow-[inset_-10px_0_40px_rgba(0,0,0,0.8)]" />
        </div>

        <div className="door door-right" style={{ transform: `translateX(${(1 - doorState) * 100}%)` }}>
          <div className="door-center-line" />
          <div className="w-24 h-48 border-l border-[#c5a880]/30 bg-[#0d0c0c] rounded-r-full -translate-x-24 shadow-[inset_10px_0_40px_rgba(0,0,0,0.8)] flex items-center pl-6">
            {/* Center text that appears when closed */}
            <span className="font-serif text-[#c5a880] text-3xl opacity-50" style={{ opacity: doorState }}>III</span>
          </div>
        </div>

      </div>
    </div>
  );
}

// ==========================================
// 4. SKILLS SECTION (3D Cylinder & Shuffling Details)
// ==========================================
function SkillsSection({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [selectedSkill, setSelectedSkill] = useState<any>(null);

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const totalScroll = rect.height - vh;
    const currentScroll = -rect.top;
    const p = Math.max(0, Math.min(1, currentScroll / totalScroll));
    setProgress(p);
  }, [scrollY]);

  const radius = 380;
  const cylinderRotation = progress * 360; // Full rotation over the section

  return (
    <div ref={ref} className="relative h-[250vh] w-full bg-architect-grid z-10">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden perspective-container">

        {/* Title */}
        <div className={`absolute top-24 text-center transition-opacity duration-500 ${selectedSkill ? 'opacity-0' : 'opacity-100'}`}>
          <h2 className="font-serif text-4xl md:text-5xl tracking-wide mb-4">Core Capabilities</h2>
          <p className="font-mono text-[10px] tracking-widest text-[#c5a880] uppercase">Select an architecture to inspect</p>
        </div>

        {/* 3D Cylinder */}
        <div
          className={`relative w-[300px] h-[400px] transform-3d transition-all duration-700 ease-out mt-16 ${selectedSkill ? 'scale-50 opacity-0 pointer-events-none translate-y-32' : 'scale-100 opacity-100'}`}
          style={{ transform: `rotateX(-8deg) rotateY(${cylinderRotation}deg)` }}
        >
          {SKILLS.map((skill, index) => {
            const angle = (360 / SKILLS.length) * index;
            return (
              <div
                key={skill.name}
                className="absolute top-0 left-0 w-full h-full transform-3d cursor-pointer group"
                style={{ transform: `rotateY(${angle}deg) translateZ(${radius}px)` }}
                onClick={() => setSelectedSkill(skill)}
              >
                <div className="glass-panel w-full h-full p-8 rounded-xl flex flex-col items-center justify-center text-center gap-6 border-t border-[#c5a880]/20 hover:border-[#c5a880] transition-colors duration-300">
                  <skill.icon className="w-12 h-12 text-[#c5a880] opacity-50 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300" />
                  <h3 className="font-serif text-2xl">{skill.name}</h3>
                  <p className="font-mono text-[10px] text-[#c5a880] tracking-widest uppercase">{skill.desc}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Selected Skill Detail Shuffle Overlay */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center transition-all duration-700 delay-100 ${selectedSkill ? 'opacity-100 scale-100 pointer-events-auto' : 'opacity-0 scale-110 pointer-events-none'}`}>
          <SkillDetailView skill={selectedSkill} onClose={() => setSelectedSkill(null)} />
        </div>

      </div>
    </div>
  );
}

function SkillDetailView({ skill, onClose }: { skill: any, onClose: () => void }) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrollP, setScrollP] = useState(0);

  const handleScroll = () => {
    if (!scrollRef.current) return;
    const { scrollLeft, scrollWidth, clientWidth } = scrollRef.current;
    const p = scrollLeft / (scrollWidth - clientWidth || 1);
    setScrollP(p);
  };

  if (!skill) return null;

  return (
    <div className="w-full h-full bg-[#0d0c0c]/90 backdrop-blur-xl flex flex-col items-center justify-center relative p-8 md:p-24">
      <button
        onClick={onClose}
        className="absolute top-12 right-12 md:top-24 md:right-24 text-[#c5a880] hover:text-white transition-colors flex items-center gap-4 group"
      >
        <span className="font-mono text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">Return</span>
        <div className="w-12 h-12 rounded-full border border-[#c5a880]/30 flex items-center justify-center group-hover:bg-[#c5a880] group-hover:text-black transition-all">
          <X size={20} />
        </div>
      </button>

      <div className="w-full max-w-7xl mb-12 flex justify-between items-end border-b border-[#c5a880]/20 pb-8">
        <div>
          <div className="font-mono text-[10px] tracking-[0.2em] text-[#c5a880] uppercase mb-4">System Breakdown</div>
          <h2 className="font-serif text-5xl md:text-7xl">{skill.name}</h2>
        </div>
        <div className="hidden md:flex items-center gap-4 text-[#c5a880]/50 font-mono text-[10px] tracking-widest uppercase">
          Scroll horizontally to inspect <MoveRight size={16} />
        </div>
      </div>

      {/* Horizontal Auto-Scroll Container where cards Shuffle */}
      <div
        ref={scrollRef}
        onScroll={handleScroll}
        className="w-full max-w-7xl flex gap-8 overflow-x-auto snap-x snap-mandatory py-12 hide-scrollbar perspective-container"
      >
        {skill.details.map((detail: any, i: number) => {
          // Local 3D Shuffling math based on horizontal scroll!
          // When card is centered, it's flat. When pushed to sides, it rotates and scales down.
          // Approximate distance from center:
          const cardP = (scrollP * (skill.details.length - 1)) - i;
          const distance = Math.abs(cardP);
          const rotateY = cardP * -20;
          const translateZ = distance * -100;
          const opacity = Math.max(0.2, 1 - distance * 0.4);

          return (
            <div
              key={detail.id}
              className="snap-center min-w-[320px] md:min-w-[400px] h-[450px] glass-panel p-10 flex flex-col justify-between transform-3d transition-transform duration-100 ease-out"
              style={{
                transform: `rotateY(${rotateY}deg) translateZ(${translateZ}px)`,
                opacity: opacity
              }}
            >
              <div>
                <div className="font-mono text-[#c5a880] text-xs mb-8">[{detail.id.toUpperCase()}]</div>
                <h3 className="font-serif text-3xl mb-4">{detail.title}</h3>
                <div className="inline-block border border-[#c5a880]/30 text-[#c5a880] font-mono text-[10px] px-3 py-1 rounded-full uppercase tracking-widest mb-6">
                  {detail.tech}
                </div>
              </div>
              <p className="font-sans text-sm opacity-70 leading-relaxed">
                {detail.text}
              </p>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ==========================================
// 5. PROJECTS (Massive Horizontal Scroll & Circle Reveal)
// ==========================================
function ProjectsHorizontalSection({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    const totalScroll = rect.height - vh;
    const currentScroll = -rect.top;
    const p = Math.max(0, Math.min(1, currentScroll / totalScroll));
    setProgress(p);
  }, [scrollY]);

  // Creative Circle Reveal: 
  // At progress 0, the section is revealed from a central circle expanding outward.
  // Actually, to make it reveal AS we scroll into it, we use the negative scroll space before progress hits 0.
  // Let's simplify and use the sticky wrapper translation for the "Creative In" effect.

  return (
    <div ref={ref} className="relative h-[400vh] w-full bg-[#0a0a0a]">
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-center bg-[#0d0c0c] border-y border-[#c5a880]/20">

        {/* Background Typography */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 font-serif text-[30vw] opacity-[0.03] whitespace-nowrap pointer-events-none"
          style={{ transform: `translateY(-50%) translateX(${progress * -50}%)` }}>
          SELECTED WORKS 2025
        </div>

        <div className="absolute top-24 left-12 md:left-24 z-10">
          <h2 className="font-serif text-5xl md:text-7xl mb-2">Architectural<br />Case Studies</h2>
          <div className="font-mono text-[10px] text-[#c5a880] tracking-[0.2em] uppercase">Horizontal Progression [{Math.round(progress * 100)}%]</div>
        </div>

        {/* Horizontal Track */}
        <div
          className="flex gap-16 px-12 md:px-24 w-max mt-32"
          style={{ transform: `translateX(calc(${progress * -100}% + ${progress * 50}vw))` }}
        >
          {PROJECTS.map((project, i) => (
            <div key={i} className="w-[80vw] md:w-[50vw] max-w-2xl shrink-0 group cursor-pointer">
              {/* Image Placeholder */}
              <div className="w-full aspect-[4/3] bg-[#1a1816] rounded-sm overflow-hidden relative mb-8 border border-white/5">
                <div className="absolute inset-0 bg-[linear-gradient(45deg,transparent_25%,rgba(197,168,128,0.05)_50%,transparent_75%)] bg-[length:250%_250%] animate-[bg-pan_3s_linear_infinite]" />
                {/* Center Data */}
                <div className="absolute inset-0 flex items-center justify-center font-mono text-[10px] text-[#c5a880] opacity-50 uppercase tracking-widest">
                  IMG_DATA_REF // {project.imgId}
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-[#c5a880] mix-blend-overlay opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </div>

              {/* Data Row */}
              <div className="flex justify-between items-start border-b border-[#c5a880]/30 pb-6 mb-6">
                <div>
                  <div className="font-mono text-[10px] text-[#c5a880] tracking-[0.2em] uppercase mb-3">0{i + 1} // {project.category}</div>
                  <h3 className="font-serif text-4xl md:text-5xl group-hover:text-[#c5a880] transition-colors duration-300">{project.title}</h3>
                </div>
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center group-hover:border-[#c5a880] group-hover:-rotate-45 transition-all duration-300">
                  <MoveRight size={20} className="text-[#c5a880]" />
                </div>
              </div>
              <p className="font-sans text-sm opacity-60 w-3/4">{project.desc}</p>
            </div>
          ))}

          {/* Empty spacer at the end */}
          <div className="w-[20vw] shrink-0" />
        </div>
      </div>
    </div>
  );
}

// ==========================================
// 6. CONTACT SECTION (3D Fold Reveal)
// ==========================================
function ContactSection({ scrollY }: { scrollY: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const vh = window.innerHeight;
    // Reveal progress as it enters viewport
    const p = Math.max(0, Math.min(1, (vh - rect.top) / vh));
    setProgress(p);
  }, [scrollY]);

  // Creative Transition: 3D Unfold. Starts folded back (-60deg) and unfolds to 0deg
  const unfoldRotation = (1 - progress) * -60;
  const unfoldOpacity = progress;

  return (
    <div ref={ref} className="relative h-screen w-full bg-[#050505] perspective-container overflow-hidden">
      <div
        className="w-full h-full flex flex-col items-center justify-center px-8 text-center transform-3d origin-bottom"
        style={{
          transform: `rotateX(${unfoldRotation}deg)`,
          opacity: unfoldOpacity
        }}
      >
        <div className="max-w-4xl w-full relative z-10">
          <h2 className="font-serif text-6xl md:text-8xl mb-8 leading-tight">
            Initiate a<br />New Protocol.
          </h2>

          <p className="font-sans text-sm md:text-lg opacity-70 mb-16 max-w-md mx-auto">
            Currently accepting architectural and engineering commissions. Access the secure communication channel below.
          </p>

          <div className="flex flex-col md:flex-row gap-4 items-center justify-center max-w-xl mx-auto w-full border-t border-b border-[#c5a880]/30 py-8">
            <input
              type="email"
              placeholder="ENTER SECURE EMAIL //"
              className="bg-transparent border-none outline-none flex-1 w-full text-center md:text-left font-mono text-sm tracking-widest placeholder:opacity-40 text-[#c5a880]"
            />
            <button className="bg-[#c5a880] text-black px-12 py-4 rounded-sm font-mono text-[10px] tracking-[0.3em] uppercase hover:bg-white hover:text-black transition-colors shrink-0">
              Transmit
            </button>
          </div>
        </div>

        {/* Dense footer data */}
        <div className="absolute bottom-8 w-full flex justify-between px-12 font-mono text-[10px] tracking-[0.2em] uppercase opacity-40">
          <div className="flex gap-8">
            <a href="#" className="hover:text-[#c5a880] transition-colors">X.COM/TERMINAL</a>
            <a href="#" className="hover:text-[#c5a880] transition-colors">GITHUB/SOURCE</a>
          </div>
          <div>ENCRYPTION: ACTIVE // 2025</div>
        </div>
      </div>
    </div>
  );
}
