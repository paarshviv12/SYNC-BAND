import React, { useEffect, useRef, useState } from "react";
import { QRCodeSVG } from 'qrcode.react';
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
  const [showQR, setShowQR] = useState(false);
  const [showPreorderSuccess, setShowPreorderSuccess] = useState(false);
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
              {/* Single, massive, ultra-thick bold Title! */}
              <h1 className="text-5xl md:text-[6.5rem] lg:text-[7.5rem] font-archivo uppercase text-white leading-[1.0] tracking-tight select-none drop-shadow-none">
                Welcome to the <br /> New Era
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
          className="relative w-full min-h-screen md:h-screen flex flex-col md:flex-row justify-between items-center px-6 md:px-16 py-32 md:py-0 pointer-events-none"
        >
          {/* FLOATING FEATURES (LEFT SIDE / TOP ON MOBILE) */}
          <div className="flex flex-col space-y-8 md:space-y-12 z-10 text-center md:text-left justify-start md:justify-center w-full md:w-auto h-auto md:h-full pointer-events-auto">
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">01 / SAFETY</span>
              <h4 className="text-xl md:text-3xl font-serif font-light text-white group-hover:text-cyan transition-colors">Offline Emergency Mode</h4>
            </div>
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">02 / STEALTH</span>
              <h4 className="text-xl md:text-3xl font-serif font-light text-white group-hover:text-cyan transition-colors">Silent Safe Mode</h4>
            </div>
          </div>

          {/* Fidget Instructions (Center Bottom Overlay) */}
          <div className="absolute bottom-12 md:bottom-16 left-1/2 transform -translate-x-1/2 text-center z-10 pointer-events-none animate-pulse w-full">
            <p className="text-[9px] uppercase tracking-[0.3em] text-gray-500 font-light">
              ✦ click and drag to inspect the band ✦
            </p>
          </div>

          {/* FLOATING FEATURES (RIGHT SIDE / BOTTOM ON MOBILE) */}
          <div className="flex flex-col space-y-8 md:space-y-12 z-10 text-center md:text-right justify-end md:justify-center w-full md:w-auto h-auto md:h-full pointer-events-auto mt-64 md:mt-0">
            <div className="fidget-feature group transition-all duration-300 hover:scale-105">
              <span className="text-[10px] tracking-[0.2em] text-cyan block mb-1">03 / WELLNESS</span>
              <h4 className="text-xl md:text-3xl font-serif font-light text-white group-hover:text-cyan transition-colors">Therapy & Mental <br className="hidden md:block" /> Health Integration</h4>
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

            <div className="pt-12 pb-6 text-[10px] md:text-xs text-gray-500 font-outfit uppercase tracking-[0.3em]">
              Release Date: <span className="text-white">September 18, 2026</span>
            </div>

            {/* Elegant Floating CTAs */}
            <div className="flex flex-col md:flex-row justify-center space-y-4 md:space-y-0 md:space-x-6">
              <button className="btn-glass px-8 py-3 text-xs tracking-widest text-cyan uppercase font-light hover:scale-105 transition-all duration-300">
                Explore Analytics
              </button>
              <button 
                onClick={() => setShowPreorderSuccess(true)}
                className="btn-glass px-8 py-3 text-xs tracking-widest text-white uppercase font-light hover:scale-105 transition-all duration-300 relative group overflow-hidden"
              >
                <span className="relative z-10">Pre-Order Now</span>
                <div className="absolute inset-0 bg-white opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>
        </section>

      </div>

      {/* Full-width Bottom Curtain QR Toggle */}
      <div 
        className={`fixed bottom-0 left-0 w-full z-[100] flex flex-col items-center transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] pointer-events-none
        ${showQR ? "translate-y-0" : "translate-y-[100%]"}`}
      >
        {/* The Toggle Button (Sticks out above the curtain!) */}
        <div className="w-full flex justify-center absolute -top-[72px]">
          <button 
            onClick={() => setShowQR(!showQR)}
            className="btn-glass px-8 py-3 flex items-center space-x-3 bg-black/80 hover:bg-black group pointer-events-auto border-white/30 shadow-[0_0_30px_rgba(0,0,0,0.8)]"
          >
            <span className="text-xl group-hover:scale-110 transition-transform duration-300">{showQR ? "✕" : "📱"}</span>
            <span className="text-xs uppercase tracking-widest font-outfit text-white/90">
              {showQR ? "Close QR" : "View on Phone"}
            </span>
          </button>
        </div>

        {/* The Full-Width Curtain */}
        <div className="w-full bg-[#050505]/95 backdrop-blur-3xl border-t border-white/10 shadow-[0_-20px_50px_rgba(0,0,0,0.5)] flex flex-col items-center justify-center pointer-events-auto pt-16 pb-12">
          <h3 className="text-white font-serif text-2xl md:text-3xl mb-8 tracking-wider font-light">Scan for Mobile Experience</h3>
          <div className="bg-white p-4 rounded-xl shadow-[0_0_40px_rgba(255,255,255,0.1)] transition-transform duration-500 hover:scale-105">
            <QRCodeSVG 
              value="https://sync-band-theta.vercel.app/?v=latest" 
              size={200}
              bgColor={"#ffffff"}
              fgColor={"#000000"}
              level={"H"}
            />
          </div>
          <p className="text-gray-500 text-[10px] uppercase tracking-[0.4em] mt-8 font-outfit">
            SYNC Wearable Intelligence
          </p>
        </div>
      </div>

      {/* Preorder Success Modal */}
      {showPreorderSuccess && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center bg-black/60 backdrop-blur-sm pointer-events-auto transition-all duration-300 opacity-100 px-4">
          <div className="bg-black/90 border border-white/20 p-8 rounded-2xl max-w-sm w-full text-center shadow-[0_0_50px_rgba(255,255,255,0.1)] transform transition-all scale-100">
            <h3 className="text-2xl font-serif text-white mb-2 tracking-wide font-light">Pre-Order Successful</h3>
            <p className="text-[10px] text-gray-400 font-outfit tracking-[0.2em] uppercase mb-8">
              Welcome to the New Era.
            </p>
            <div className="w-12 h-[1px] bg-white/20 mx-auto mb-8"></div>
            <p className="text-xs text-gray-300 font-sans tracking-wide leading-relaxed font-light mb-8">
              Your reservation for SYNC has been confirmed. We will notify you at the provided email closer to the release date.
            </p>
            <button 
              onClick={() => setShowPreorderSuccess(false)}
              className="btn-glass w-full py-3 text-xs tracking-widest text-white uppercase hover:bg-white hover:text-black transition-colors duration-300"
            >
              Close
            </button>
          </div>
        </div>
      )}

    </div>
  );
}
