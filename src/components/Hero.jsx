// src/components/Hero.jsx
import React, { useRef, useEffect, useState } from "react";
import Spline from "@splinetool/react-spline";

export default function Hero() {
  const splineRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [glow, setGlow] = useState(0.6);

  // Scroll‑based scaling and glow intensity
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const max = document.body.scrollHeight - window.innerHeight;
      const progress = Math.min(scrollY / max, 1);
      setScale(1 + 0.08 * progress); // up to +8%
      setGlow(0.6 + 0.4 * progress); // increase glow
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Mouse‑based subtle orientation tweak
  useEffect(() => {
    const handleMouse = (e) => {
      if (!splineRef.current) return;
      const { innerWidth, innerHeight } = window;
      const x = (e.clientX / innerWidth - 0.5) * 0.05; // ±0.025 rad
      const y = (e.clientY / innerHeight - 0.5) * 0.05;
      splineRef.current.cameraOrbit = `${x}rad ${y + 0.2}rad 500`; // simple orbit tweak
    };
    window.addEventListener("mousemove", handleMouse);
    return () => window.removeEventListener("mousemove", handleMouse);
  }, []);

  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden">
      {/* Radial cyan glow behind the object */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="rounded-full w-[800px] h-[800px] animate-pulse"
          style={{
            background: `rgba(79, 246, 255, ${glow})`,
            filter: "blur(120px)",
          }}
        />
      </div>

      {/* Spline 3D object */}
      <div
        className="relative w-[480px] h-[480px] md:w-[620px] md:h-[620px]"
        style={{ transform: `scale(${scale})`, transition: "transform 0.2s ease-out" }}
      >
        <Spline
          ref={splineRef}
          scene="https://prod.spline.design/your-placeholder-scene/scene.splinecode"
        />
      </div>

      {/* Text overlay */}
      <div className="absolute bottom-16 text-center space-y-4">
        <h1 className="text-4xl md:text-6xl font-medium text-cyan tracking-wider">
          Engineering Motion Beyond Reality
        </h1>
        <p className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto">
          Where mechanical precision meets cinematic digital design.
        </p>
        <div className="flex justify-center space-x-4 mt-6">
          <button className="btn-glass text-cyan">
            Explore
          </button>
          <button className="btn-glass text-cyan">
            View Prototype
          </button>
        </div>
      </div>
    </section>
  );
}
