"use client";

import React, { useEffect, useRef } from "react";
import { motion } from "framer-motion";

/**
 * FeatureVisual Component
 * Clones the "What KnowGrow Does" section header and the interactive voice-powered orb visual.
 * Features:
 * - Centered section title with precise typography.
 * - Animated voice orb with pulsing gradients.
 * - Horizontal wave lines with motion.
 * - Central play button with glassmorphism.
 * - Vertical gradient divider line.
 */
export default function FeatureVisual() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  // Orb animation logic
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.01;
      const { width, height } = canvas;
      ctx.clearRect(0, 0, width, height);

      const centerX = width / 2;
      const centerY = height / 2;
      const radius = 90;

      // Glow pulse effect
      const pulse = Math.sin(time * 2) * 5;
      
      // Outer Glow
      const glowGradient = ctx.createRadialGradient(
        centerX, centerY, radius * 0.8,
        centerX, centerY, radius + 30 + pulse
      );
      glowGradient.addColorStop(0, "rgba(59, 130, 246, 0.2)");
      glowGradient.addColorStop(1, "rgba(59, 130, 246, 0)");
      
      ctx.fillStyle = glowGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius + 40, 0, Math.PI * 2);
      ctx.fill();

      // The Rotating Gradient Ring
      ctx.save();
      ctx.translate(centerX, centerY);
      ctx.rotate(time * 0.5);
      
      const ringGradient = ctx.createSweepGradient ? 
        // @ts-ignore - Some modern browsers support sweep gradient directly in certain contexts
        // Fallback to multiple arcs if not supported
        null : null;

      // Manual sweep approximation with arcs for better compatibility
      for (let i = 0; i < 360; i += 2) {
        const angle = (i * Math.PI) / 180;
        const nextAngle = ((i + 3) * Math.PI) / 180;
        
        ctx.beginPath();
        const colorValue = (i + time * 100) % 360;
        ctx.strokeStyle = `hsla(${colorValue}, 70%, 70%, 0.8)`;
        ctx.lineWidth = 3;
        ctx.arc(0, 0, radius, angle, nextAngle);
        ctx.stroke();
      }
      ctx.restore();

      // Central core
      const coreGradient = ctx.createRadialGradient(
        centerX, centerY, 0,
        centerX, centerY, radius * 0.9
      );
      coreGradient.addColorStop(0, "rgba(10, 10, 10, 0.9)");
      coreGradient.addColorStop(1, "rgba(0, 0, 0, 1)");
      
      ctx.fillStyle = coreGradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius - 1, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative space-y-12 mb-32 pt-20">
      {/* Section Header */}
      <motion.h2 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-4xl font-bold text-center tracking-tight mb-20 font-display text-white"
        style={{ fontSize: '2.5rem', lineHeight: '1.2', letterSpacing: '-0.025em' }}
      >
        What KnowGrow Does
      </motion.h2>

      {/* Wave Visual Container */}
      <div className="relative flex flex-col items-center justify-center w-full py-20 overflow-hidden">
        
        {/* Voice Powered Orb */}
        <div className="relative w-64 h-64 mb-16 flex items-center justify-center">
          <div className="relative w-full h-full z-10">
            <canvas 
              ref={canvasRef} 
              width={256} 
              height={256} 
              className="w-full h-full"
            />
          </div>
          {/* Static Background Blur */}
          <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full -z-10"></div>
        </div>

        {/* Horizontal Wave Lines */}
        <div className="relative w-full max-w-4xl h-60 flex items-center justify-center">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
              initial={{ scaleX: 0.8, opacity: 0.2 }}
              animate={{ 
                scaleX: [0.8, 1.1, 0.8],
                opacity: [0.2, 0.5, 0.2],
                y: (i - 4) * 4 // Slightly offset lines vertically
              }}
              transition={{
                duration: 3 + i * 0.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: i * 0.1
              }}
            />
          ))}

          {/* Central Play Button */}
          <motion.div 
            whileHover={{ scale: 1.1 }}
            className="z-10 w-12 h-12 rounded-full backdrop-blur-md bg-white/5 flex items-center justify-center cursor-pointer border border-white/20 shadow-lg"
          >
            <div className="ml-1 w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent"></div>
          </motion.div>
        </div>

        {/* Vertical Gradient Divider Line */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-white/20 via-white/5 to-transparent z-0"></div>
      </div>
    </div>
  );
}