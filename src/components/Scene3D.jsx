// src/components/Scene3D.jsx
import React, { useRef, useEffect, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment, PerspectiveCamera, Cylinder, OrbitControls } from '@react-three/drei';
import * as THREE from 'three';

// Helper to place components on the inside of the ring
function RingComponent({ angle, yOffset, children }) {
  const radius = 1.38; // sitting just inside the inner band (radius 1.40)
  const x = Math.cos(angle) * radius;
  const z = Math.sin(angle) * radius;
  const rotationY = -angle - Math.PI / 2;

  return (
    <group position={[x, yOffset, z]} rotation={[0, rotationY, 0]}>
      {children}
    </group>
  );
}

function SmartRing({ totalScrollRef }) {
  const groupRef = useRef();

  useFrame((state, delta) => {
    if (!groupRef.current) return;
    
    // 1. High-Performance Scroll progress from cached total scroll bounds
    const scrollY = window.scrollY;
    const totalScroll = totalScrollRef.current;
    const scrollProgress = totalScroll > 0 ? Math.min(scrollY / totalScroll, 1) : 0;
    
    // 2. Slow autonomous Y rotation
    groupRef.current.rotation.y -= 0.08 * delta;
    
    // 3. Dynamic transition based on scroll progress (Fully reversible on scroll-up!)
    if (scrollProgress < 0.20) {
      // INTRO STAGE: Ring rises and scales up
      const t = scrollProgress / 0.20; // 0 to 1
      groupRef.current.position.y = -3.5 + t * 3.5; 
      groupRef.current.scale.setScalar(t * 0.75); 
      
      // base tilt angles
      groupRef.current.rotation.x = 0.55;
      groupRef.current.rotation.z = 0.15;
    } else {
      // FIDGET STAGE & BEYOND: Centered, floating indefinitely! Never scrolls away.
      groupRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.04;
      groupRef.current.scale.setScalar(0.75);
      
      groupRef.current.rotation.x = 0.55;
      groupRef.current.rotation.z = 0.15;
    }
  });

  // Re-engineered highly polished, shiny dark-silver metal material
  const shinyDarkSilverMaterial = (
    <meshPhysicalMaterial 
      color="#ffffff" 
      metalness={1.0}
      roughness={0.0} 
      clearcoat={1.0}
      clearcoatRoughness={0.0}
      envMapIntensity={8.0} 
      side={THREE.DoubleSide}
    />
  );

  return (
    <group ref={groupRef}>
      {/* 1. Flat Outer Band Cylinder */}
      <Cylinder args={[1.52, 1.52, 0.35, 64, 1, true]}>
        {shinyDarkSilverMaterial}
      </Cylinder>

      {/* 2. Flat Inner Band Cylinder */}
      <Cylinder args={[1.40, 1.40, 0.43, 64, 1, true]}>
        <meshStandardMaterial color="#080808" metalness={0.4} roughness={0.6} side={THREE.DoubleSide} />
      </Cylinder>

      {/* 3. Top Capping Ring */}
      <mesh position={[0, 0.225, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.40, 1.47, 64]} />
        {shinyDarkSilverMaterial}
      </mesh>

      {/* 4. Bottom Capping Ring */}
      <mesh position={[0, -0.225, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.40, 1.47, 64]} />
        {shinyDarkSilverMaterial}
      </mesh>

      {/* 5. Smooth Curved Top Edge */}
      <mesh position={[0, 0.175, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.47, 0.05, 16, 64]} />
        {shinyDarkSilverMaterial}
      </mesh>

      {/* 6. Smooth Curved Bottom Edge */}
      <mesh position={[0, -0.175, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[1.47, 0.05, 16, 64]} />
        {shinyDarkSilverMaterial}
      </mesh>
      
      {/* CIRCUITS, BUTTONS AND LED SENSORS */}
      <RingComponent angle={0} yOffset={0}>
        <mesh rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.12, 0.12, 0.05, 32]} />
          <meshStandardMaterial color="#b0b0b0" metalness={0.9} roughness={0.1} />
        </mesh>
        <mesh position={[0, 0, 0.02]} rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.06, 0.06, 0.06, 32]} />
          <meshStandardMaterial color="#d4af37" metalness={1.0} roughness={0.1} />
        </mesh>
      </RingComponent>

      <RingComponent angle={Math.PI / 4} yOffset={0.02}>
        <mesh>
          <boxGeometry args={[0.09, 0.15, 0.04]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[0.04, 0.05, 0.02]} />
          <meshBasicMaterial color="#00ff66" />
        </mesh>
      </RingComponent>

      <RingComponent angle={Math.PI / 2.5} yOffset={-0.05}>
        <mesh>
          <boxGeometry args={[0.08, 0.12, 0.04]} />
          <meshStandardMaterial color="#1a1a1a" metalness={0.8} roughness={0.3} />
        </mesh>
        <mesh position={[0, 0, 0.025]}>
          <boxGeometry args={[0.03, 0.04, 0.02]} />
          <meshBasicMaterial color="#ff2233" />
        </mesh>
      </RingComponent>

      <RingComponent angle={Math.PI / 2 + 0.3} yOffset={-0.08}>
        <mesh rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.03, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={1.0} roughness={0.15} />
        </mesh>
      </RingComponent>
      <RingComponent angle={Math.PI / 2 + 0.45} yOffset={-0.08}>
        <mesh rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.03, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={1.0} roughness={0.15} />
        </mesh>
      </RingComponent>
      <RingComponent angle={Math.PI / 2 + 0.6} yOffset={-0.08}>
        <mesh rotation={[Math.PI/2, 0, 0]}>
          <cylinderGeometry args={[0.02, 0.02, 0.03, 16]} />
          <meshStandardMaterial color="#d4af37" metalness={1.0} roughness={0.15} />
        </mesh>
      </RingComponent>

      <RingComponent angle={Math.PI} yOffset={0.04}>
        <mesh>
          <boxGeometry args={[0.22, 0.09, 0.03]} />
          <meshStandardMaterial color="#151515" metalness={0.2} roughness={0.8} />
        </mesh>
        <mesh position={[0, 0.05, 0]}>
          <boxGeometry args={[0.24, 0.015, 0.02]} />
          <meshStandardMaterial color="#999" metalness={1.0} roughness={0.2} />
        </mesh>
        <mesh position={[0, -0.05, 0]}>
          <boxGeometry args={[0.24, 0.015, 0.02]} />
          <meshStandardMaterial color="#999" metalness={1.0} roughness={0.2} />
        </mesh>
      </RingComponent>

      <RingComponent angle={Math.PI + 0.35} yOffset={-0.08}>
        <mesh>
          <boxGeometry args={[0.1, 0.08, 0.03]} />
          <meshStandardMaterial color="#252525" metalness={0.5} roughness={0.5} />
        </mesh>
      </RingComponent>

      <RingComponent angle={Math.PI * 1.55} yOffset={0}>
        <mesh>
          <boxGeometry args={[0.12, 0.22, 0.02]} />
          <meshStandardMaterial color="#111" metalness={0.9} roughness={0.4} />
        </mesh>
        <mesh position={[0, 0.06, 0.015]}>
          <boxGeometry args={[0.04, 0.08, 0.01]} />
          <meshBasicMaterial color="#ffaa00" />
        </mesh>
      </RingComponent>

    </group>
  );
}

export default function Scene3D() {
  const totalScrollRef = useRef(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const calculateHeight = () => {
      totalScrollRef.current = document.documentElement.scrollHeight - window.innerHeight;
    };
    calculateHeight();
    window.addEventListener("resize", calculateHeight);
    
    // Smooth visibility toggle: keeps Canvas mounted with display: flex but hides it with 
    // visibility: hidden. This preserves WebGL dimensions perfectly, preventing size collapse,
    // eliminating sync lag, and guaranteeing flawless reversible scroll-up!
    const handleScrollPerformance = () => {
      const scrollY = window.scrollY;
      const windowHeight = window.innerHeight;
      
      if (scrollY > windowHeight * 10.5) {
        setVisible(false);
      } else {
        setVisible(true);
      }
    };

    window.addEventListener("scroll", handleScrollPerformance);
    handleScrollPerformance();

    const timer = setTimeout(calculateHeight, 600);
    return () => {
      window.removeEventListener("resize", calculateHeight);
      window.removeEventListener("scroll", handleScrollPerformance);
      clearTimeout(timer);
    };
  }, []);

  return (
    <div 
      className="fixed inset-0 z-0 pointer-events-none flex items-center justify-center transition-all duration-300"
      style={{ 
        visibility: visible ? 'visible' : 'hidden', // keeps layout dimensions perfectly intact!
        opacity: visible ? 1 : 0
      }} 
    >
      {/* Subtle radial glow */}
      <div 
        className="absolute w-[800px] h-[800px] rounded-full"
        style={{
          background: `radial-gradient(circle, rgba(79, 246, 255, 0.02) 0%, rgba(0,0,0,0) 70%)`,
          filter: "blur(140px)",
        }}
      />
      <Canvas 
        dpr={1} 
        style={{ position: 'absolute', inset: 0, pointerEvents: 'auto' }} 
      >
        <PerspectiveCamera makeDefault position={[0, 0, 4.2]} fov={40} />
        
        <Environment preset="city" />
        
        <ambientLight intensity={0.4} />
        <spotLight position={[5, 10, 5]} angle={0.3} penumbra={1} intensity={6.5} color="#ffffff" />
        <spotLight position={[-5, -10, -5]} angle={0.3} penumbra={1} intensity={1.5} color="#aaaaff" />
        <directionalLight position={[0, 5, 2]} intensity={2.0} color="#ffffff" />
        
        <SmartRing totalScrollRef={totalScrollRef} />
        
        <OrbitControls 
          enableZoom={false} 
          enablePan={false} 
          makeDefault 
          minPolarAngle={Math.PI / 4} 
          maxPolarAngle={Math.PI * 3/4}
        />
      </Canvas>
    </div>
  );
}
