"use client";

import React from "react";

/**
 * BackgroundSpotlight Component
 * 
 * Clones the atmospheric background layer featuring fixed position spotlights,
 * a central glow, and diagonal light beams that provide deep visual depth.
 * 
 * Consistent with Next.js 15, TypeScript, and Tailwind CSS.
 */
export default function BackgroundSpotlight() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0 bg-black">
      {/* Top Left Spotlight Gradient */}
      <div 
        className="absolute top-0 left-0 w-[500px] h-[500px] opacity-60"
        style={{
          background: "radial-gradient(circle at 0% 0%, rgba(59, 130, 246, 0.15), transparent 70%)"
        }}
      />

      {/* Top Right Spotlight Gradient */}
      <div 
        className="absolute top-0 right-0 w-[500px] h-[500px] opacity-60"
        style={{
          background: "radial-gradient(circle at 100% 0%, rgba(59, 130, 246, 0.15), transparent 70%)"
        }}
      />

      {/* Central Large Top Spotlight (bg-spotlight from theme) */}
      <div 
        className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] opacity-40"
        style={{
          background: "radial-gradient(circle at 50% -20%, rgba(59, 130, 246, 0.4), transparent 70%)"
        }}
      />

      {/* Main Central Atmospheric Glow (Orb area) */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-full h-full flex items-center justify-center opacity-20 pointer-events-none">
        <div className="w-[800px] h-[800px] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      {/* Diagonal Light Beams - Left Side */}
      <div 
        className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-white/20 via-white/5 to-transparent origin-top rotate-[-15deg]"
        style={{ height: "200vh" }}
      />

      {/* Diagonal Light Beams - Right Side */}
      <div 
        className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-white/20 via-white/5 to-transparent origin-top rotate-[15deg]"
        style={{ height: "200vh" }}
      />

      {/* Additional Architectural Depth Lines */}
      <div className="absolute inset-0 opacity-[0.03]">
        <div className="absolute top-0 left-0 w-full h-full bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:100px_100px]" />
      </div>

      {/* Vignette Overlay for Depth */}
      <div className="absolute inset-0 shadow-[inset_0_0_150px_rgba(0,0,0,0.8)]" />
    </div>
  );
}