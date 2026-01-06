"use client";

import React from 'react';
import { Sparkles, Zap, Brain, Rocket } from 'lucide-react';
import { GlowCard as CustomGlowCard } from '@/components/ui/GlowCard';

/**
 * FeatureCards Component
 * 
 * Clones the grid of four "Glow Card" components from KnowGrow AI Academy.
 * Features:
 * - 4-column grid layout (becomes 1 or 2 on smaller screens)
 * - Interactive glow spotlight effect using the GlowCard UI component
 * - Specific AI icons with brand-aligned accent colors
 */

const features = [
  {
    title: 'AI-Powered Course Creation',
    subtitle: 'Personalized Roadmaps & Content',
    description: 'KnowGrow automatically generates your learning roadmap, course content, videos, documents, and cheat sheets—tailored to your level and goals.',
    icon: Sparkles,
    iconColor: 'text-blue-400',
    glowColor: 'blue' as const,
  },
  {
    title: '24/7 AI Learning Coach',
    subtitle: 'Always There to Help',
    description: 'Get instant doubt clarification, concept explanations, and learning support anytime with your personal AI tutor.',
    icon: Zap,
    iconColor: 'text-yellow-400',
    glowColor: 'orange' as const,
  },
  {
    title: 'Smart Learning Assistants',
    subtitle: 'Specialized AI for Every Need',
    description: 'Dedicated AI assistants for quizzes, project guidance, practice tasks, and concept testing—all working together for you.',
    icon: Brain,
    iconColor: 'text-purple-400',
    glowColor: 'purple' as const,
  },
  {
    title: 'Adaptive Learning Engine',
    subtitle: 'Learns How You Learn',
    description: 'KnowGrow tracks your behavior and confidence level, then adjusts explanations and pace to make difficult concepts easier to understand.',
    icon: Rocket,
    iconColor: 'text-red-400',
    glowColor: 'red' as const,
  },
];

const FeatureCard = ({ 
  title, 
  subtitle, 
  description, 
  icon: Icon, 
  iconColor,
  glowColor
}: { 
  title: string; 
  subtitle: string; 
  description: string; 
  icon: any; 
  iconColor: string;
  glowColor: 'blue' | 'purple' | 'green' | 'red' | 'orange';
}) => {
  return (
    <CustomGlowCard 
      glowColor={glowColor}
      customSize={true}
      className="h-full bg-white/[0.02] border-white/5 hover:border-white/20 transition-all duration-500 group overflow-hidden"
    >
      <div className="relative z-10 flex flex-col h-full">
        {/* Icon Container */}
        <div 
          className="
            w-10 
            h-10 
            rounded-xl 
            bg-white/5 
            flex 
            items-center 
            justify-center 
            mb-4 
            group-hover:scale-110 
            transition-transform 
            duration-500
          "
        >
          <Icon className={`w-5 h-5 ${iconColor}`} />
        </div>
  
        {/* Text Header */}
        <div>
          <h3 className="text-xl font-bold mb-1 font-display text-white">
            {title}
          </h3>
          <p className="text-sm font-medium text-white/40 mb-3 tracking-normal">
            {subtitle}
          </p>
        </div>
  
        {/* Description Body */}
        <p className="text-sm text-white/60 leading-relaxed">
          {description}
        </p>
      </div>
    </CustomGlowCard>
  );
};

export default function FeatureCards() {
  return (
    <section className="relative z-10 w-full mb-32">
      {/* Section Title */}
      <div className="max-w-6xl mx-auto px-6 mb-20 text-center">
        <h2 className="text-4xl font-bold tracking-tight text-white font-display">
          What KnowGrow Does
        </h2>
      </div>

      {/* Features Grid */}
      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <FeatureCard 
              key={index}
              title={feature.title}
              subtitle={feature.subtitle}
              description={feature.description}
              icon={feature.icon}
              iconColor={feature.iconColor}
              glowColor={feature.glowColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
