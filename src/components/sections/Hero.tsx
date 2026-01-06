import React from 'react';
import { ChevronRight } from 'lucide-react';
import { GlowCard } from '@/components/ui/GlowCard';
import { VoicePoweredOrb } from '@/components/ui/VoicePoweredOrb';
import { motion } from 'framer-motion';
import { NeuralBackground } from '@/components/ui/NeuralBackground';
import { Magnetic } from '@/components/ui/Magnetic';

const Hero = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1],
      },
    },
  };

    const scrollToWaitlist = () => {
      document.getElementById('waitlist')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
      <section className="relative w-full overflow-hidden bg-black text-white pt-24 pb-40 lg:pt-32 lg:pb-52">
      <NeuralBackground />
      
      {/* Background Decorations */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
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
      </div>

      <div className="container relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          {/* Left Column: Content */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="flex flex-col space-y-8 text-center lg:text-left"
          >
            <div className="space-y-4">
              <motion.h2 
                variants={itemVariants}
                className="text-xl md:text-2xl font-medium text-white/80 tracking-tight font-display"
              >
                Welcome to
              </motion.h2>
              <motion.h1 
                variants={itemVariants}
                className="text-5xl md:text-7xl font-bold tracking-tighter leading-[1.1] font-display"
              >
                <span className="text-glow inline-block">
                  KnowGrow <br /> AI Academy
                </span>
              </motion.h1>
              <motion.p 
                variants={itemVariants}
                className="text-2xl md:text-3xl font-light text-white/60 font-display"
              >
                The Future of learning
              </motion.p>
            </div>

            <motion.div 
              variants={itemVariants}
              className="flex justify-center lg:justify-start"
            >
                <Magnetic>
                  <button onClick={scrollToWaitlist} className="btn-primary group">
                    Join the waitlist
                    <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </button>
                </Magnetic>
            </motion.div>
          </motion.div>

          {/* Right Column: Interactive Visual */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center"
          >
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
          </motion.div>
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
