"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { VoicePoweredOrb } from "@/components/ui/VoicePoweredOrb";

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
  const [isVoiceDetected, setIsVoiceDetected] = useState(false);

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
        <div className="relative w-96 h-96 mb-16 flex items-center justify-center">
          <div className="relative w-full h-full z-10">
            <VoicePoweredOrb 
              enableVoiceControl={true}
              voiceSensitivity={1.5}
              onVoiceDetected={setIsVoiceDetected}
              className="w-full h-full"
            />
          </div>
          {/* Static Background Glow */}
          <motion.div 
            animate={{ 
              scale: isVoiceDetected ? 1.2 : 1,
              opacity: isVoiceDetected ? 0.4 : 0.2 
            }}
            className="absolute inset-0 bg-blue-500/20 blur-[80px] rounded-full -z-10"
          ></motion.div>
        </div>

        {/* Horizontal Wave Lines */}
        <div className="relative w-full max-w-4xl h-60 flex items-center justify-center">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-400/40 to-transparent"
              initial={{ scaleX: 0.8, opacity: 0.2 }}
              animate={{ 
                scaleX: isVoiceDetected ? [1, 1.3, 1] : [0.8, 1.1, 0.8],
                opacity: isVoiceDetected ? [0.4, 0.8, 0.4] : [0.2, 0.5, 0.2],
                y: (i - 4) * (isVoiceDetected ? 6 : 4) 
              }}
              transition={{
                duration: isVoiceDetected ? 1.5 + i * 0.2 : 3 + i * 0.5,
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
