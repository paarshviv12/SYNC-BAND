import React from "react";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 grid grid-cols-5 items-center px-12 py-5 z-20 text-[10px] uppercase tracking-[0.2em] text-gray-500 font-sans border-b border-white/5 bg-black/5 backdrop-blur-md">
      {/* Rewritten to display only 'MUMBAI MAHARASHTRA' with increased font size and premium Outfit font style */}
      <div className="col-span-2 text-left font-outfit font-normal text-xs text-white/90 tracking-[0.25em] uppercase">
        MUMBAI MAHARASHTRA
      </div>
      <div className="text-center text-3xl font-serif tracking-[0.45em] text-white font-medium">
        SYNC
      </div>
      <div className="text-right font-outfit font-normal text-xs text-gray-600 tracking-[0.25em] uppercase">
        release:
      </div>
      <div className="text-right font-outfit font-normal text-xs text-white/90 tracking-[0.25em] uppercase">
        September 18, 2026
      </div>
    </nav>
  );
}
