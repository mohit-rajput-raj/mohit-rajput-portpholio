// "use client";
// import React, { useEffect, useState, useRef } from "react";
// import Script from "next/script";

// /**
//  * SplineCompanion — the 3D doll that emerges from the door transition
//  * and becomes a sticky companion on the side of the screen.
//  *
//  * Animation phases (driven by scroll):
//  *  0) HIDDEN       — before the door section
//  *  1) EMERGE       — doors open, model scales up from center (comes through the door)
//  *  2) TRANSITION   — model slides to the bottom-right corner and shrinks
//  *  3) STICKY       — model stays fixed in the corner as user scrolls the rest of the page
//  */

// interface SplineCompanionProps {
//   scrollY: number;
//   doorSectionRef: React.RefObject<HTMLDivElement | null>;
// }

// export default function SplineCompanion({ scrollY, doorSectionRef }: SplineCompanionProps) {
//   const [phase, setPhase] = useState<"hidden" | "emerge" | "transition" | "sticky">("hidden");
//   const [emergeProgress, setEmergeProgress] = useState(0); // 0→1 during emerge
//   const [transitionProgress, setTransitionProgress] = useState(0); // 0→1 during transition to corner
//   const [scriptLoaded, setScriptLoaded] = useState(false);

//   useEffect(() => {
//     if (!doorSectionRef.current) return;

//     const rect = doorSectionRef.current.getBoundingClientRect();
//     const vh = window.innerHeight;
//     const sectionTop = scrollY + rect.top;
//     const sectionHeight = rect.height;

//     // How far we've scrolled into the door section
//     const scrollIntoSection = scrollY - sectionTop + vh;
//     const sectionProgress = Math.max(0, Math.min(1, scrollIntoSection / sectionHeight));

//     // The door section uses progress < 0.5 for opening, > 0.5 for closing
//     // We want the model to emerge as doors open (0.3 → 0.6 of section progress)
//     // Then transition to sticky after section ends

//     if (sectionProgress <= 0.15) {
//       // Before doors start opening meaningfully
//       setPhase("hidden");
//       setEmergeProgress(0);
//       setTransitionProgress(0);
//     } else if (sectionProgress <= 0.6) {
//       // Doors are opening — model emerges from center
//       setPhase("emerge");
//       // Map 0.15→0.6 to 0→1
//       const ep = Math.max(0, Math.min(1, (sectionProgress - 0.15) / 0.45));
//       setEmergeProgress(ep);
//       setTransitionProgress(0);
//     } else if (sectionProgress <= 1.0) {
//       // Doors closing — model transitions to the side
//       setPhase("transition");
//       setEmergeProgress(1);
//       // Map 0.6→1.0 to 0→1
//       const tp = Math.max(0, Math.min(1, (sectionProgress - 0.6) / 0.4));
//       setTransitionProgress(tp);
//     } else {
//       // Past the door section — model is sticky
//       setPhase("sticky");
//       setEmergeProgress(1);
//       setTransitionProgress(1);
//     }
//   }, [scrollY, doorSectionRef]);

//   // Calculate visual properties based on phase
//   const getStyles = (): React.CSSProperties => {
//     const base: React.CSSProperties = {
//       position: "fixed",
//       zIndex: 45,
//       pointerEvents: phase === "sticky" ? "auto" : "none",
//       willChange: "transform, opacity, width, height",
//     };

//     if (phase === "hidden") {
//       return {
//         ...base,
//         top: "50%",
//         left: "50%",
//         width: "0px",
//         height: "0px",
//         opacity: 0,
//         transform: "translate(-50%, -50%) scale(0)",
//       };
//     }

//     if (phase === "emerge") {
//       // Emerge from center — scale up with easing
//       const eased = easeOutCubic(emergeProgress);
//       const size = eased * 420; // Max size during emerge
//       const opacity = Math.min(1, emergeProgress * 2);

//       return {
//         ...base,
//         top: "50%",
//         left: "50%",
//         width: `${size}px`,
//         height: `${size}px`,
//         opacity,
//         transform: `translate(-50%, -50%) scale(${0.3 + eased * 0.7})`,
//         filter: `blur(${(1 - eased) * 4}px)`,
//         borderRadius: "50%",
//         overflow: "hidden",
//       };
//     }

//     if (phase === "transition") {
//       // Slide from center to bottom-right corner
//       const eased = easeInOutCubic(transitionProgress);

//       // Start: center of screen, 420px
//       // End: bottom-right corner, 200px
//       const startSize = 420;
//       const endSize = 200;
//       const size = startSize - (startSize - endSize) * eased;

//       // Move from center (50%, 50%) to corner position
//       // Using viewport coordinates
//       const startX = 50; // %
//       const startY = 50; // %
//       const endX = 88; // % (right side)
//       const endY = 78; // % (near bottom)

//       const x = startX + (endX - startX) * eased;
//       const y = startY + (endY - startY) * eased;

//       return {
//         ...base,
//         top: `${y}%`,
//         left: `${x}%`,
//         width: `${size}px`,
//         height: `${size}px`,
//         opacity: 1,
//         transform: `translate(-50%, -50%) scale(1)`,
//         borderRadius: `${12 + eased * 12}px`,
//         overflow: "hidden",
//         boxShadow: `0 ${8 + eased * 16}px ${20 + eased * 40}px rgba(0, 0, 0, ${0.3 + eased * 0.4}),
//                      0 0 ${eased * 60}px rgba(197, 168, 128, ${eased * 0.15})`,
//       };
//     }

//     // STICKY phase
//     return {
//       ...base,
//       bottom: "24px",
//       right: "24px",
//       top: "auto",
//       left: "auto",
//       width: "200px",
//       height: "200px",
//       opacity: 1,
//       transform: "translate(0, 0) scale(1)",
//       borderRadius: "24px",
//       overflow: "hidden",
//       boxShadow: `0 24px 60px rgba(0, 0, 0, 0.7),
//                    0 0 60px rgba(197, 168, 128, 0.15),
//                    inset 0 0 0 1px rgba(197, 168, 128, 0.1)`,
//       cursor: "grab",
//     };
//   };

//   // Glow ring around the companion in sticky mode
//   const getGlowStyles = (): React.CSSProperties => {
//     if (phase !== "sticky" && phase !== "transition") {
//       return { opacity: 0 };
//     }

//     const p = phase === "transition" ? transitionProgress : 1;

//     return {
//       position: "absolute",
//       inset: "-3px",
//       borderRadius: "inherit",
//       background: `conic-gradient(from 0deg, transparent, rgba(197, 168, 128, ${0.3 * p}), transparent, rgba(197, 168, 128, ${0.2 * p}), transparent)`,
//       animation: phase === "sticky" ? "spin-slow 8s linear infinite" : "none",
//       opacity: p,
//       zIndex: -1,
//     };
//   };

//   return (
//     <>
//       <Script
//         type="module"
//         src="https://unpkg.com/@splinetool/viewer/build/spline-viewer.js"
//         strategy="afterInteractive"
//         onLoad={() => setScriptLoaded(true)}
//       />

//       <div
//         className="spline-companion"
//         style={getStyles()}
//       >
//         {/* Animated glow border */}
//         <div style={getGlowStyles()} />

//         {/* Spline viewer */}
//         <div style={{
//           width: "100%",
//           height: "100%",
//           position: "relative",
//           borderRadius: "inherit",
//           overflow: "hidden",
//         }}>
//           {/* @ts-ignore - spline-viewer is a web component */}
//           <spline-viewer
//             url="https://prod.spline.design/FVZWbQH2B6ndj9UU/scene.splinecode"
//             events-target="global"
//             style={{
//               width: "100%",
//               height: "100%",
//               display: "block",
//             }}
//           />
//         </div>

//         {/* Subtle label that appears in sticky mode */}
//         {(phase === "sticky" || (phase === "transition" && transitionProgress > 0.7)) && (
//           <div
//             style={{
//               position: "absolute",
//               bottom: "8px",
//               left: "50%",
//               transform: "translateX(-50%)",
//               fontSize: "8px",
//               fontFamily: "monospace",
//               letterSpacing: "0.2em",
//               textTransform: "uppercase",
//               color: "rgba(197, 168, 128, 0.5)",
//               whiteSpace: "nowrap",
//               opacity: phase === "sticky" ? 1 : (transitionProgress - 0.7) / 0.3,
//               pointerEvents: "none",
//             }}
//           >
//             ● COMPANION ACTIVE
//           </div>
//         )}
//       </div>
//     </>
//   );
// }

// // Easing functions
// function easeOutCubic(t: number): number {
//   return 1 - Math.pow(1 - t, 3);
// }

// function easeInOutCubic(t: number): number {
//   return t < 0.5
//     ? 4 * t * t * t
//     : 1 - Math.pow(-2 * t + 2, 3) / 2;
// }
