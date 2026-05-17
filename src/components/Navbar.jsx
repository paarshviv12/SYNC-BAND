import React from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 sync-navbar px-4 md:px-12 py-4 md:py-5 z-20 border-b border-white/5 bg-black/5 backdrop-blur-md">
      
      {/* Left Side */}
      <div className="flex-1 sync-nav-left font-outfit font-normal text-[10px] md:text-xs text-white/90 tracking-[0.25em] uppercase whitespace-nowrap">
        MUMBAI MAHARASHTRA
      </div>
      
      {/* Center Logo */}
      <div className="flex-none sync-nav-center text-xl md:text-3xl font-serif tracking-[0.45em] text-white font-medium">
        SYNC
      </div>
      
      {/* Right Side (Empty to maintain exact logo centering) */}
      <div className="flex-1 sync-nav-right"></div>
      
    </nav>
  );
}
