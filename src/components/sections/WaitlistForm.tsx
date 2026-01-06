"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Check, ClipboardList } from 'lucide-react';
import { GlowCard } from '@/components/ui/GlowCard';
import { motion, AnimatePresence, useInView } from 'framer-motion';

const AILoader = () => {
  return (
    <div className="relative w-24 h-24 mx-auto mb-8">
      {/* Outer Ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full border-2 border-dashed border-blue-500/30"
      />
      
      {/* Inner Glowing Ring */}
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        className="absolute inset-2 rounded-full border-t-2 border-blue-400 shadow-[0_0_15px_rgba(96,165,250,0.5)]"
      />

      {/* Center Core */}
      <motion.div
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5]
        }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute inset-8 rounded-full bg-blue-500 blur-[2px]"
      />

      {/* Scanning Radar Line */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        className="absolute inset-0 rounded-full bg-gradient-to-t from-blue-500/20 via-transparent to-transparent origin-center"
      />

      {/* Floating Particles */}
      {[...Array(6)].map((_, i) => (
        <motion.div
          key={i}
          animate={{
            y: [-10, 10, -10],
            x: [-10, 10, -10],
            opacity: [0.3, 0.7, 0.3],
            scale: [0.8, 1.2, 0.8]
          }}
          transition={{
            duration: 2 + i * 0.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3
          }}
          className="absolute w-1 h-1 bg-blue-300 rounded-full"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
          }}
        />
      ))}
    </div>
  );
};

const SuccessCheck = () => {
  return (
    <div className="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">
      {/* Ripple Effect */}
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1.5, opacity: 0 }}
        transition={{ duration: 1, repeat: Infinity, ease: "easeOut" }}
        className="absolute inset-0 rounded-full border-2 border-green-500/50"
      />
      
      {/* Main Circle */}
      <motion.div
        initial={{ scale: 0, rotate: -90 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", damping: 12, stiffness: 100 }}
        className="w-16 h-16 bg-green-500/20 backdrop-blur-md rounded-full border-2 border-green-500 flex items-center justify-center shadow-[0_0_20px_rgba(34,197,94,0.4)]"
      >
        <motion.div
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.5 }}
        >
          <Check className="w-8 h-8 text-green-500 stroke-[3px]" />
        </motion.div>
      </motion.div>

      {/* Burst Particles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ scale: 0, x: 0, y: 0 }}
          animate={{ 
            scale: [0, 1, 0],
            x: Math.cos(i * 45 * Math.PI / 180) * 40,
            y: Math.sin(i * 45 * Math.PI / 180) * 40
          }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="absolute w-1.5 h-1.5 bg-green-400 rounded-full"
        />
      ))}
    </div>
  );
};

const FormIcon = () => {
  return (
    <div className="relative w-24 h-24 mx-auto mb-8 flex items-center justify-center">
      <motion.div
        animate={{ 
          y: [0, -10, 0],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
        className="w-16 h-16 bg-blue-500/10 backdrop-blur-md rounded-2xl border border-blue-500/30 flex items-center justify-center shadow-[0_10px_30px_rgba(59,130,246,0.2)]"
      >
        <ClipboardList className="w-8 h-8 text-blue-400" />
      </motion.div>
      
      {/* Glowing Aura */}
      <motion.div
        animate={{ opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute inset-0 bg-blue-500/10 blur-2xl rounded-full"
      />
    </div>
  );
};

const WaitlistForm = () => {
  const [step, setStep] = useState<'idle' | 'checking' | 'confirmed' | 'giving_form' | 'final'>('idle');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });

  useEffect(() => {
    if (isInView && step === 'idle') {
      startSequence();
    }
  }, [isInView, step]);

  const startSequence = async () => {
    setStep('checking');
    await new Promise(resolve => setTimeout(resolve, 3500));
    setStep('confirmed');
    await new Promise(resolve => setTimeout(resolve, 2500));
    setStep('giving_form');
    await new Promise(resolve => setTimeout(resolve, 3000));
    setStep('final');
  };

  return (
    <section id="waitlist" ref={sectionRef} className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Column - Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight leading-[1.1] text-white">
              Be the first to experience <span className="text-blue-400">personalized</span> learning.
            </h2>
            <p className="mt-8 text-xl text-white/60 max-w-md font-body leading-relaxed">
              Get early access to KnowGrow AI Academy and help shape the future of learning.
            </p>
            
            <div className="space-y-4 pt-8">
              <div className="flex items-center gap-3 text-white/40 font-medium text-sm tracking-wide">
                <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]"></div>
                <span>Early users get priority access</span>
              </div>
              <div className="flex items-center gap-3 text-white/40 font-medium text-sm tracking-wide">
                <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_10px_rgba(34,197,94,0.8)]"></div>
                <span>Launching soon</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Right Column - Sequential Interaction */}
        <div className="relative min-h-[450px] flex items-center justify-center">
          <GlowCard 
            glowColor={step === 'confirmed' ? 'green' : 'blue'} 
            customSize={true} 
            className="bg-white/[0.03] backdrop-blur-[16px] border-white/10 p-10 md:p-14 rounded-[40px] w-full transition-all duration-700 shadow-2xl"
          >
            <div className="relative z-10 min-h-[350px] flex flex-col items-center justify-center text-center">
              <AnimatePresence mode="wait">
                {step === 'checking' && (
                  <motion.div
                    key="checking"
                    initial={{ opacity: 0, scale: 0.9, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
                    transition={{ duration: 0.6 }}
                    className="space-y-6"
                  >
                    <AILoader />
                    <p className="text-xl md:text-2xl font-medium text-white font-display tracking-tight">
                      <span className="opacity-60">Wait, I will </span>check my database
                      <br />
                      <span className="text-blue-400">& add you as applicant...</span>
                    </p>
                  </motion.div>
                )}

                {step === 'confirmed' && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, scale: 1.2, filter: 'blur(10px)' }}
                    transition={{ type: "spring", damping: 15 }}
                    className="space-y-6"
                  >
                    <SuccessCheck />
                    <p className="text-3xl md:text-4xl font-bold text-white font-display tracking-tight">
                      Yeah, you have <span className="text-green-400">the seat!</span>
                    </p>
                  </motion.div>
                )}

                {step === 'giving_form' && (
                  <motion.div
                    key="giving_form"
                    initial={{ opacity: 0, y: 20, filter: 'blur(10px)' }}
                    animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                    exit={{ opacity: 0, y: -20, filter: 'blur(10px)' }}
                    transition={{ duration: 0.5 }}
                    className="space-y-6"
                  >
                    <FormIcon />
                    <p className="text-xl md:text-2xl font-medium text-white font-display">
                      Wait, I will give the <br />
                      <span className="text-blue-400 underline decoration-blue-500/30 underline-offset-8">form to apply...</span>
                    </p>
                  </motion.div>
                )}

                {step === 'final' && (
                  <motion.div
                    key="final"
                    initial={{ opacity: 0, y: 30, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", damping: 20 }}
                    className="space-y-10"
                  >
                    <div className="space-y-6">
                      <p className="text-lg md:text-xl text-white/80 font-body leading-relaxed max-w-lg mx-auto">
                        <span className="text-white font-medium">Attention:</span> Lot of users submitting the form, so better you can use this button and fill that form because lot users submitting form through this platform lead to confusion about your seat.
                      </p>
                      <div className="flex items-center justify-center gap-2 text-blue-400 font-medium text-lg">
                        <span className="w-8 h-px bg-blue-500/30"></span>
                        Click the button below
                        <span className="w-8 h-px bg-blue-500/30"></span>
                      </div>
                    </div>

                    <motion.a
                      href="https://forms.gle/JRDTWtabZu3b2wFi6"
                      target="_blank"
                      rel="noopener noreferrer"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      className="w-full relative group inline-flex items-center justify-center gap-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-0.5 overflow-hidden transition-all duration-300 shadow-[0_20px_40px_rgba(37,99,235,0.3)] hover:shadow-[0_25px_50px_rgba(37,99,235,0.5)]"
                    >
                      <span className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center gap-3 py-5 px-8 group-hover:bg-transparent transition-colors duration-300">
                        <span className="text-xl font-bold tracking-tight">Fill Application Form</span>
                        <ArrowRight className="w-6 h-6 transition-transform group-hover:translate-x-1" />
                      </span>
                    </motion.a>
                  </motion.div>
                )}

                {step === 'idle' && (
                  <motion.div key="idle" className="h-40" />
                )}
              </AnimatePresence>
            </div>
          </GlowCard>
        </div>
      </div>
    </section>
  );
};

export default WaitlistForm;
