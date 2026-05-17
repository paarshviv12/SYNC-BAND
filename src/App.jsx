import React, { useEffect, useRef } from "react";
import Navbar from "./components/Navbar.jsx";
import ParticleBackground from "./components/ParticleBackground.jsx";
import Scene3D from "./components/Scene3D.jsx";
import Lenis from "lenis";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger);

const SECTIONS = [
  { id: "intro", label: "INTRO" },
  { id: "origin", label: "ORIGIN" },
  { id: "hardware", label: "HARDWARE" },
  { id: "software", label: "SOFTWARE" }
];

export default function App() {
  const welcomeRef = useRef();
  const fidgetRef = useRef();
  const containerRef = useRef();

  // 1. Force Scroll to Top and Clear Hash on load/reload
  useEffect(() => {
    if (window.location.hash) {
      window.history.replaceState("", document.title, window.location.pathname + window.location.search);
    }
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, []);

  // 2. Lenis Smooth Scroll Setup
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.8,
    });

    function raf(time) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    // Sync ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    return () => {
      lenis.destroy();
    };
  }, []);

  // 3. Ultra-Optimized GSAP ScrollTriggers (ZERO React State Updates during scroll!)
  useGSAP(() => {
    // Stage 1: Welcome Entrance Reveal (Runs on inner welcomeRef child node)
    gsap.fromTo(
      welcomeRef.current,
      { opacity: 0, y: 50 },
      {
        opacity: 1,
        y: 0,
        duration: 1.4,
        ease: "power3.out",
      }
    );

    // Stage 1: Fade out Welcome text on scroll (Operates on separate parent container to prevent property locking!)
    gsap.to("#welcome-scrub-target", {
      scrollTrigger: {
        trigger: "#welcome-section",
        start: "top top",
        end: "bottom center",
        scrub: true,
      },
      opacity: 0,
      y: -60,
    });

    // Stage 2: Animate Fidget section floating items
    gsap.fromTo(
      ".fidget-feature",
      { opacity: 0, scale: 0.95 },
      {
        scrollTrigger: {
          trigger: "#fidget-section",
          start: "top center",
          end: "center center",
          scrub: true,
        },
        opacity: 0.7,
        scale: 1,
        stagger: 0.1,
      }
    );

    // Pure GSAP Scroll Spy Side Menu (Translates in and out with absolute zero React re-renders)
    ScrollTrigger.create({
      trigger: "#intro",
      start: "top center",
      endTrigger: "#software",
      end: "bottom center",
      onEnter: () => gsap.to("#side-menu", { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }),
      onLeaveBack: () => gsap.to("#side-menu", { opacity: 0, x: -20, duration: 0.4, ease: "power2.in" }),
      onLeave: () => gsap.to("#side-menu", { opacity: 0, x: -20, duration: 0.4, ease: "power2.in" }),
      onEnterBack: () => gsap.to("#side-menu", { opacity: 1, x: 0, duration: 0.4, ease: "power2.out" }),
    });

    // Pure GSAP highlighting loop for side menu links
    SECTIONS.forEach((sec) => {
      ScrollTrigger.create({
        trigger: `#${sec.id}`,
        start: "top center",
        end: "bottom center",
        onEnter: () => {
          gsap.to(".menu-link", { color: "#6b7280", scale: 1, x: 0, duration: 0.25 }); // Fade inactive
          gsap.to(`#menu-link-${sec.id}`, { color: "#22d3ee", scale: 1.05, x: 4, duration: 0.25 }); // Highlight active in cyan
        },
        onEnterBack: () => {
          gsap.to(".menu-link", { color: "#6b7280", scale: 1, x: 0, duration: 0.25 });
          gsap.to(`#menu-link-${sec.id}`, { color: "#22d3ee", scale: 1.05, x: 4, duration: 0.25 });
        }
      });
    });

  }, { scope: containerRef });

  return (
    <div ref={containerRef} className="relative w-full bg-black text-white overflow-x-hidden selection:bg-cyan/30">
      <Navbar />
      
      {/* Fixed Silver Line Art Backdrop - The Creation of Adam */}
      <div className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center opacity-30">
        <img 
          src="/backdrop_adam.png" 
          alt="Creation of Adam Silver Line Art" 
          className="w-full h-full object-cover object-center mix-blend-screen" 
        />
      </div>

      {/* 3D Scene fixed in the background (Performance completely decoupled from React state!) */}
      <Scene3D />


      {/* STATIC INDEX MENU (LEFT SIDE - Managed fully via high-performance GSAP ScrollTriggers) */}
      <div 
        id="side-menu"
        className="fixed bottom-16 left-12 z-20 flex flex-col space-y-2 text-xs font-sans tracking-wider uppercase font-light pointer-events-auto opacity-0 -translate-x-10 transition-all duration-500"
      >
        <span className="text-gray-600 font-medium mb-1 tracking-[0.2em] text-[10px]">Index</span>
        {SECTIONS.map((sec) => (
          <a
            key={sec.id}
            id={`menu-link-${sec.id}`}
            href={`#${sec.id}`}
            className="menu-link transition-all duration-300 tracking-[0.15em] text-gray-500 hover:text-white"
          >
            {sec.label}
          </a>
        ))}
      </div>

      {/* Scrollable Content Container */}
      <div className="relative z-10 w-full">
        
        {/* STAGE 1: Welcome To New Era (Full Screen) */}
        <section 
          id="welcome-section" 
          className="relative w-full h-screen flex flex-col justify-center items-center px-12 pointer-events-none"
        >
          {/* Dedicated parent scrub target to prevent property conflicts with entrance anim! */}
          <div id="welcome-scrub-target" className="relative w-full h-full min-h-screen flex flex-col items-center justify-center overflow-hidden">

            <div ref={welcomeRef} className="text-center space-y-4 z-10 flex flex-col items-center justify-center px-4 w-full">
              {/* Single, massive, ultra-elegant Title exactly styled like the serif logo in the image! */}
              <h1 className="text-6xl md:text-[8rem] lg:text-[9.5rem] font-cormorant font-light text-white leading-[0.9] tracking-normal select-none drop-shadow-none">
                Welcome to the <br className="hidden md:block" /> New Era
              </h1>
              <p className="text-gray-600 text-xs md:text-sm font-outfit tracking-[0.25em] uppercase pt-6 opacity-60">
                [ Scroll to explore wearable intelligence ]
              </p>
            </div>
          </div>
        </section>

        {/* STAGE 2: Fidget with Ring & Float Features (Full Screen) */}
        <section 
          id="fidget-section" 
          ref={fidgetRef}
          className="relative w-full h-screen flex justify-between items-center px-16 pointer-events-none"
        >
          {/* FLOATING FEATURES (LEFT SIDE) */}
          <div className="flex flex-col space-y-8 z-10 text-left justify-center h-full pointer-events-auto">
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">01 / CONCEPT</span>
              <h4 className="text-xl md:text-2xl font-serif font-light text-white group-hover:text-cyan transition-colors">Philosophy</h4>
            </div>
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">02 / CORE</span>
              <h4 className="text-xl md:text-2xl font-serif font-light text-white group-hover:text-cyan transition-colors">Technology</h4>
            </div>
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">03 / FORM</span>
              <h4 className="text-xl md:text-2xl font-serif font-light text-white group-hover:text-cyan transition-colors">Design Detail</h4>
            </div>
          </div>

          {/* Fidget Instructions (Center Bottom Overlay) */}
          <div className="absolute bottom-16 left-1/2 transform -translate-x-1/2 text-center z-10 pointer-events-none animate-pulse">
            <p className="text-[9px] uppercase tracking-[0.3em] text-gray-500 font-light">
              ✦ click and drag to inspect the band ✦
            </p>
          </div>

          {/* FLOATING FEATURES (RIGHT SIDE) */}
          <div className="flex flex-col space-y-8 z-10 text-right justify-center h-full pointer-events-auto">
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">04 / ANATOMY</span>
              <h4 className="text-xl md:text-2xl font-serif font-light text-white group-hover:text-cyan transition-colors">Technical Specs</h4>
            </div>
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">05 / RESERVE</span>
              <h4 className="text-xl md:text-2xl font-serif font-light text-white group-hover:text-cyan transition-colors">Pre-order</h4>
            </div>
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">06 / INQUIRE</span>
              <h4 className="text-xl md:text-2xl font-serif font-light text-white group-hover:text-cyan transition-colors">E-mail</h4>
            </div>
          </div>
        </section>

        {/* STAGE 3: Editorial Content (Static Side-Menu Active, 3D Ring Off-Screen) */}
        
        {/* SECTION 1: Product Intro (Cinematic, Centered) */}
        <section id="intro" className="relative w-full min-h-screen flex flex-col justify-center items-center px-12 py-32 pointer-events-none">
          <div className="max-w-4xl w-full pointer-events-auto space-y-12 text-center">
            <h2 className="text-xs uppercase tracking-[0.25em] text-cyan font-semibold">Intro</h2>
            
            <p className="text-xl md:text-3xl lg:text-4xl font-sans tracking-wide leading-relaxed font-light text-gray-300">
              / <span className="font-serif italic text-cyan">SYNC</span> is an AI-powered emotional and physiological <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">safety wearable</span> designed to detect stress escalation, panic indicators, and abnormal spikes before situations become dangerous /
            </p>

            <div className="text-right text-xs text-gray-500 font-sans tracking-[0.25em] pr-8 font-light italic">
              ...SYNC safety system
            </div>
          </div>
        </section>

        {/* SECTION 2: Product Origin (Cinematic, Centered) */}
        <section id="origin" className="w-full min-h-screen flex flex-col justify-center items-center px-12 py-32 pointer-events-none">
          <div className="max-w-4xl w-full pointer-events-auto space-y-12 text-center">
            <h2 className="text-xs uppercase tracking-[0.25em] text-cyan font-semibold">01 / Origin</h2>
            
            <p className="text-xl md:text-3xl lg:text-4xl font-sans tracking-wide leading-relaxed font-light text-gray-300">
              / we observed that <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">current smartwatches</span> and fitness wearables only monitor physical activity. however, rising cases of emotional instability showed a <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">critical void</span> in preventive safety. this led us to develop a wearable focused on <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">predicting emotional escalation</span> before crisis occurs /
            </p>

            <div className="text-right text-xs text-gray-500 font-sans tracking-[0.25em] pr-8 font-light italic">
              ...SYNC preventive void
            </div>
          </div>
        </section>

        {/* SECTION 3: Hardware Tech (Cinematic, Centered) */}
        <section id="hardware" className="w-full min-h-screen flex flex-col justify-center items-center px-12 py-32 pointer-events-none">
          <div className="max-w-5xl w-full pointer-events-auto space-y-12 text-center">
            <h2 className="text-xs uppercase tracking-[0.25em] text-cyan font-semibold">02 / Components</h2>
            
            <p className="text-xl md:text-3xl lg:text-4xl font-sans tracking-wide leading-relaxed font-light text-gray-300">
              / engineered with advanced <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">biometric sensors</span>, a custom heart-rate & BP monitoring chip, and an <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">AI processing microchip</span>. bound seamlessly with a bluetooth/wifi module, precise GPS tracking, and a responsive <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">haptic vibration motor</span> /
            </p>

            <div className="text-right text-xs text-gray-500 font-sans tracking-[0.25em] pr-8 font-light italic">
              ...hardware components
            </div>
          </div>
        </section>

        {/* SECTION 4: Software Stack (Cinematic, Centered) */}
        <section id="software" className="w-full min-h-screen flex flex-col justify-center items-center px-12 py-32 pointer-events-none">
          <div className="max-w-4xl w-full pointer-events-auto space-y-12 text-center">
            <h2 className="text-xs uppercase tracking-[0.25em] text-cyan font-semibold">03 / Analytics</h2>
            
            <p className="text-xl md:text-3xl lg:text-4xl font-sans tracking-wide leading-relaxed font-light text-gray-300">
              / built upon our proprietary <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">AI prediction algorithm</span> and emergency response system. fully synchronized with a mobile companion app for <span className="font-serif italic underline underline-offset-[10px] text-white decoration-white/40">cloud-based emotional analytics</span> in real-time /
            </p>

            <div className="text-right text-xs text-gray-500 font-sans tracking-[0.25em] pr-8 font-light italic">
              ...software stack
            </div>

            {/* Elegant Floating CTAs */}
            <div className="flex justify-center space-x-6 pt-12">
              <button className="btn-glass px-8 py-3 text-xs tracking-widest text-cyan uppercase font-light hover:scale-105 transition-all duration-300">
                Explore Analytics
              </button>
              <button className="btn-glass px-8 py-3 text-xs tracking-widest text-white uppercase font-light hover:scale-105 transition-all duration-300">
                Pre-Order
              </button>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
}
