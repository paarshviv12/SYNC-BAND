// src/components/ParticleBackground.jsx
import React, { useMemo } from "react";

// generate a highly limited array of particle positions (random) to prevent GPU repaint lag
const generateParticles = (count) => {
  const particles = [];
  for (let i = 0; i < count; i++) {
    const size = Math.random() * 2 + 1; // 1-3px (smaller, sleeker)
    const left = Math.random() * 100; // percent
    const delay = Math.random() * 10; // seconds
    const duration = 10 + Math.random() * 6; // slower, calmer
    particles.push({ size, left, delay, duration, key: i });
  }
  return particles;
};

export default function ParticleBackground() {
  const particles = useMemo(() => generateParticles(25), []); // Reduced from 120 to 25 for flawless GPU rendering
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden particles">
      {particles.map(p => (
        <div
          key={p.key}
          className="particle"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`
          }}
        />
      ))}
    </div>
  );
}
