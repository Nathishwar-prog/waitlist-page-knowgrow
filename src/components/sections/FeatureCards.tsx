import React from 'react';
import { Sparkles, Zap, Brain, Rocket } from 'lucide-react';

/**
 * FeatureCards Component
 * 
 * Clones the grid of four "Glow Card" components from KnowGrow AI Academy.
 * Features:
 * - 4-column grid layout (becomes 1 or 2 on smaller screens)
 * - Glassmorphism effect (backdrop-blur, subtle borders)
 * - Hover-activated scale and border transitions
 * - Specific AI icons with brand-aligned accent colors
 */

const features = [
  {
    title: 'AI-Powered Course Creation',
    subtitle: 'Personalized Roadmaps & Content',
    description: 'KnowGrow automatically generates your learning roadmap, course content, videos, documents, and cheat sheets—tailored to your level and goals.',
    icon: Sparkles,
    iconColor: 'text-blue-400',
  },
  {
    title: '24/7 AI Learning Coach',
    subtitle: 'Always There to Help',
    description: 'Get instant doubt clarification, concept explanations, and learning support anytime with your personal AI tutor.',
    icon: Zap,
    iconColor: 'text-yellow-400',
  },
  {
    title: 'Smart Learning Assistants',
    subtitle: 'Specialized AI for Every Need',
    description: 'Dedicated AI assistants for quizzes, project guidance, practice tasks, and concept testing—all working together for you.',
    icon: Brain,
    iconColor: 'text-purple-400',
  },
  {
    title: 'Adaptive Learning Engine',
    subtitle: 'Learns How You Learn',
    description: 'KnowGrow tracks your behavior and confidence level, then adjusts explanations and pace to make difficult concepts easier to understand.',
    icon: Rocket,
    iconColor: 'text-red-400',
  },
];

const GlowCard = ({ 
  title, 
  subtitle, 
  description, 
  icon: Icon, 
  iconColor 
}: { 
  title: string; 
  subtitle: string; 
  description: string; 
  icon: any; 
  iconColor: string;
}) => {
  return (
    <div 
      className="
        rounded-2xl 
        relative 
        grid 
        grid-rows-[auto_auto_1fr] 
        shadow-[0_1rem_2rem_-1rem_black] 
        backdrop-blur-[5px]
        h-full 
        p-8 
        border 
        border-white/5 
        hover:border-white/20 
        transition-all 
        duration-500 
        group 
        overflow-hidden
        bg-white/[0.02]
      "
    >
      {/* Background Glow Effect - Simulated via absolute positioning */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/[0.01] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
      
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
          relative
          z-10
        "
      >
        <Icon className={`w-5 h-5 ${iconColor}`} />
      </div>

      {/* Text Header */}
      <div className="relative z-10">
        <h3 className="text-xl font-bold mb-1 font-display text-white">
          {title}
        </h3>
        <p className="text-sm font-medium text-white/40 mb-3 tracking-normal">
          {subtitle}
        </p>
      </div>

      {/* Description Body */}
      <p className="text-sm text-white/60 leading-relaxed relative z-10">
        {description}
      </p>
    </div>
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
            <GlowCard 
              key={index}
              title={feature.title}
              subtitle={feature.subtitle}
              description={feature.description}
              icon={feature.icon}
              iconColor={feature.iconColor}
            />
          ))}
        </div>
      </div>
    </section>
  );
}