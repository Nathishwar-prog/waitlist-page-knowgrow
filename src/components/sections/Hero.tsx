import React from 'react';
import { ChevronRight } from 'lucide-react';
import { GlowCard } from '@/components/ui/GlowCard';
import { VoicePoweredOrb } from '@/components/ui/VoicePoweredOrb';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white pt-24 pb-40 lg:pt-32 lg:pb-52">
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {/* Spotlights */}
        <div 
          className="absolute top-0 left-0 w-[500px] h-[500px] opacity-60" 
          style={{
            background: 'radial-gradient(circle at 10% 10%, rgba(59, 130, 246, 0.15), transparent 70%)'
          }}
        />
        <div 
          className="absolute top-0 right-0 w-[500px] h-[500px] opacity-60" 
          style={{
            background: 'radial-gradient(circle at 90% 10%, rgba(59, 130, 246, 0.15), transparent 70%)'
          }}
        />
        <div 
          className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-[800px] opacity-40" 
          style={{
            background: 'radial-gradient(circle at 50% -20%, rgba(59, 130, 246, 0.2), transparent 70%)'
          }}
        />
        
        {/* Diagonal Accent Lines */}
        <div 
          className="absolute top-0 left-1/4 w-[1px] h-full bg-gradient-to-b from-white/20 to-transparent transform -rotate-[15deg] origin-top"
        />
        <div 
          className="absolute top-0 right-1/4 w-[1px] h-full bg-gradient-to-b from-white/20 to-transparent transform rotate-[15deg] origin-top"
        />
      </div>

      <div className="container relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Content */}
          <div className="flex flex-col space-y-8 text-center lg:text-left">
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-5 duration-700">
              <h2 className="text-xl md:text-2xl font-medium text-white/80 tracking-tight font-display">
                Welcome to
              </h2>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] font-display">
                <span className="text-glow inline-block">
                  KnowGrow <br /> AI Academy
                </span>
              </h1>
              <p className="text-2xl md:text-3xl font-light text-white/60 font-display">
                The Future of learning
              </p>
            </div>

            <div className="flex justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-5 duration-700 delay-200">
              <button className="btn-primary group">
                Join the waitlist
                <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Visual */}
          <div className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center animate-in fade-in zoom-in duration-1000">
            {/* Wave Animation Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
              {[...Array(6)].map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-full h-px bg-gradient-to-r from-transparent via-blue-400/20 to-transparent"
                  animate={{
                    scaleX: [0.8, 1.2, 0.8],
                    opacity: [0.1, 0.3, 0.1],
                    y: (i - 3) * 40,
                  }}
                  transition={{
                    duration: 4 + i * 0.5,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                />
              ))}
            </div>

            {/* Realistic AI Orb */}
            <div className="relative w-72 h-72 md:w-96 md:h-96 flex items-center justify-center">
              <div className="absolute inset-0 z-10">
                <VoicePoweredOrb 
                  enableVoiceControl={false} 
                  hue={210} 
                  className="w-full h-full"
                />
              </div>
              
              {/* Outer Glow */}
              <div className="absolute inset-0 bg-blue-500/10 blur-[80px] rounded-full -z-10 animate-pulse-slow" />
              
              {/* AI Interaction Representation */}
              <div className="absolute -bottom-4 z-20">
                <GlowCard 
                  glowColor="blue"
                  customSize={true}
                  className="bg-black/40 p-4 rounded-2xl border border-white/10 backdrop-blur-md min-w-[180px]"
                >
                  <div className="flex items-center gap-3 relative z-10">
                      <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                      <span className="text-sm font-medium tracking-widest uppercase opacity-40">AI Ready</span>
                  </div>
                </GlowCard>
              </div>
            </div>

            {/* Bottom Glow for the asset */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-blue-500/10 blur-[120px] rounded-full pointer-events-none -z-10" />
          </div>
        </div>
      </div>

      <style jsx global>{`
        .text-glow {
          text-shadow: 0 0 25px rgba(255, 255, 255, 0.4);
        }
        .btn-primary {
          background-color: #ffffff;
          color: #000000;
          border-radius: 9999px;
          padding: 1.5rem 2rem;
          font-weight: 600;
          font-size: 1.125rem;
          box-shadow: 0 0 20px rgba(255, 255, 255, 0.3);
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          line-height: 1;
        }
        .btn-primary:hover {
          box-shadow: 0 0 30px rgba(255, 255, 255, 0.5);
          transform: translateY(-2px);
        }
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.1); }
        }
        .animate-pulse-slow {
          animation: pulse-slow 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default Hero;