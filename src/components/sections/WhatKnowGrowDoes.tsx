"use client";

import React, { useRef, useEffect } from "react";
import { Sparkles, Zap, Brain, Rocket } from "lucide-react";

/**
 * GlowCard Component
 * Replicates the glassmorphism and glow effect from the original site.
 */
const GlowCard = ({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) => {
  return (
    <div
      className={`
        rounded-2xl 
        relative 
        grid 
        grid-rows-[1fr_auto] 
        shadow-[0_1rem_2rem_-1rem_black] 
        p-8 
        gap-4 
        backdrop-blur-[5px]
        border border-white/5 
        hover:border-white/20 
        transition-all 
        duration-500 
        group
        bg-transparent
        ${className}
      `}
    >
      {/* Background glow placeholder (active on hover via CSS/JS) */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl bg-gradient-to-br from-white/[0.03] to-transparent -z-10" />
      {children}
    </div>
  );
};

/**
 * VoicePoweredOrb Component
 * Canvas-based visualization for the central AI orb.
 */
const VoicePoweredOrb = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const render = () => {
      time += 0.02;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const centerY = canvas.height / 2;
      const radius = 80;

      // Outer glow
      const gradient = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.8,
        centerX,
        centerY,
        radius * 1.5
      );
      gradient.addColorStop(0, "rgba(59, 130, 246, 0.4)");
      gradient.addColorStop(0.5, "rgba(168, 85, 247, 0.2)");
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.5, 0, Math.PI * 2);
      ctx.fill();

      // The Orb ring with multi-color gradients
      ctx.lineWidth = 4;
      
      // Animated ring 1
      ctx.beginPath();
      ctx.strokeStyle = `rgba(96, 165, 250, ${0.6 + Math.sin(time) * 0.2})`;
      ctx.arc(centerX, centerY, radius + Math.sin(time * 0.5) * 5, 0, Math.PI * 2);
      ctx.stroke();

      // Animated ring 2 (inner)
      ctx.beginPath();
      ctx.strokeStyle = `rgba(168, 85, 247, ${0.4 + Math.cos(time) * 0.2})`;
      ctx.arc(centerX, centerY, radius - 5 + Math.cos(time * 0.7) * 3, 0, Math.PI * 2);
      ctx.stroke();

      // Core darkness
      ctx.fillStyle = "#000000";
      ctx.beginPath();
      ctx.arc(centerX, centerY, radius - 10, 0, Math.PI * 2);
      ctx.fill();

      animationFrameId = window.requestAnimationFrame(render);
    };

    render();

    return () => {
      window.cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="relative w-full h-full flex items-center justify-center">
      <canvas ref={canvasRef} width={256} height={256} className="max-w-full" />
    </div>
  );
};

/**
 * WaveVisual Component
 * Replicates the horizontal wave lines and play button.
 */
const WaveVisual = () => {
  return (
    <div className="relative flex flex-col items-center justify-center w-full py-20 overflow-hidden">
      {/* Central Orb */}
      <div className="relative w-64 h-64 mb-16 flex items-center justify-center">
        <VoicePoweredOrb />
        <div className="absolute inset-0 bg-blue-500/20 blur-[60px] rounded-full -z-10"></div>
      </div>

      {/* Wave Lines Container */}
      <div className="relative w-full max-w-4xl h-60 flex items-center justify-center">
        {/* Horizontal Wave Lines */}
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-400/30 to-transparent"
            style={{
              transform: `translateY(${(i - 3.5) * 6}px)`,
              opacity: 1 - Math.abs(i - 3.5) * 0.2,
            }}
          />
        ))}

        {/* Play Button */}
        <div className="z-10 w-12 h-12 rounded-full glass-card flex items-center justify-center cursor-pointer border-white/20 bg-white/5 backdrop-blur-md">
          <div className="ml-1 w-0 h-0 border-t-[8px] border-t-transparent border-l-[12px] border-l-white border-b-[8px] border-b-transparent"></div>
        </div>
      </div>

      {/* Center Vertical Line Divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-white/20 via-white/5 to-transparent"></div>
    </div>
  );
};

/**
 * Main Section Component: What KnowGrow Does
 */
const WhatKnowGrowDoes = () => {
  const features = [
    {
      icon: <Sparkles className="w-5 h-5 text-blue-400" />,
      title: "AI-Powered Course Creation",
      subtitle: "Personalized Roadmaps & Content",
      description:
        "KnowGrow automatically generates your learning roadmap, course content, videos, documents, and cheat sheets—tailored to your level and goals.",
    },
    {
      icon: <Zap className="w-5 h-5 text-yellow-400" />,
      title: "24/7 AI Learning Coach",
      subtitle: "Always There to Help",
      description:
        "Get instant doubt clarification, concept explanations, and learning support anytime with your personal AI tutor.",
    },
    {
      icon: <Brain className="w-5 h-5 text-purple-400" />,
      title: "Smart Learning Assistants",
      subtitle: "Specialized AI for Every Need",
      description:
        "Dedicated AI assistants for quizzes, project guidance, practice tasks, and concept testing—all working together for you.",
    },
    {
      icon: <Rocket className="w-5 h-5 text-red-400" />,
      title: "Adaptive Learning Engine",
      subtitle: "Learns How You Learn",
      description:
        "KnowGrow tracks your behavior and confidence level, then adjusts explanations and pace to make difficult concepts easier to understand.",
    },
  ];

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 mb-32">
      {/* Section Title */}
      <h2 className="text-4xl font-bold text-center tracking-tight mb-20 text-white font-display">
        What KnowGrow Does
      </h2>

      {/* Wave & Orb Visual */}
      <WaveVisual />

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mt-20">
        {features.map((feature, index) => (
          <GlowCard key={index} className="space-y-4">
            {/* Icon Container */}
            <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-500">
              {feature.icon}
            </div>

            {/* Content Container */}
            <div>
              <h3 className="text-xl font-bold mb-1 text-white font-display">
                {feature.title}
              </h3>
              <p className="text-sm font-medium text-white/40 mb-3 tracking-wide">
                {feature.subtitle}
              </p>
            </div>

            {/* Description */}
            <p className="text-sm text-white/60 leading-relaxed font-body">
              {feature.description}
            </p>
          </GlowCard>
        ))}
      </div>
    </section>
  );
};

export default WhatKnowGrowDoes;