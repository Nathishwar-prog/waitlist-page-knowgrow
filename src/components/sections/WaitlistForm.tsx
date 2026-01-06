"use client";

import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight, Loader2, CheckCircle2, ClipboardList } from 'lucide-react';
import { GlowCard } from '@/components/ui/GlowCard';
import { motion, AnimatePresence, useInView } from 'framer-motion';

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
    await new Promise(resolve => setTimeout(resolve, 3000));
    setStep('confirmed');
    await new Promise(resolve => setTimeout(resolve, 2000));
    setStep('giving_form');
    await new Promise(resolve => setTimeout(resolve, 2500));
    setStep('final');
  };

  return (
    <section ref={sectionRef} className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Column - Content */}
        <div className="space-y-8">
          <h2 className="text-4xl md:text-6xl font-bold font-display tracking-tight leading-[1.1] text-white">
            Be the first to experience personalized learning.
          </h2>
          <p className="text-xl text-white/60 max-w-md font-body leading-relaxed">
            Get early access to KnowGrow AI Academy and help shape the future of learning.
          </p>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3 text-white/40 font-medium text-sm tracking-wide">
              <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
              <span>Early users get priority access</span>
            </div>
            <div className="flex items-center gap-3 text-white/40 font-medium text-sm tracking-wide">
              <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
              <span>Launching soon</span>
            </div>
          </div>
        </div>

        {/* Right Column - Sequential Interaction */}
        <div className="relative min-h-[400px] flex items-center justify-center">
          <GlowCard 
            glowColor="blue" 
            customSize={true} 
            className="bg-white/[0.03] backdrop-blur-[12px] border-white/10 p-10 md:p-14 rounded-[40px] w-full"
          >
            <div className="relative z-10 min-h-[300px] flex flex-col items-center justify-center text-center">
              <AnimatePresence mode="wait">
                {step === 'checking' && (
                  <motion.div
                    key="checking"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <Loader2 className="w-12 h-12 text-blue-500 animate-spin mx-auto" />
                    <p className="text-xl md:text-2xl font-medium text-white font-display">
                      Wait, I will check my database and add you as applicant...
                    </p>
                  </motion.div>
                )}

                {step === 'confirmed' && (
                  <motion.div
                    key="confirmed"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 1.1 }}
                    className="space-y-6"
                  >
                    <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto">
                      <CheckCircle2 className="w-10 h-10 text-green-500" />
                    </div>
                    <p className="text-2xl md:text-3xl font-bold text-white font-display">
                      Yeah, you have the seat!
                    </p>
                  </motion.div>
                )}

                {step === 'giving_form' && (
                  <motion.div
                    key="giving_form"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className="space-y-6"
                  >
                    <ClipboardList className="w-12 h-12 text-blue-400 mx-auto animate-pulse" />
                    <p className="text-xl md:text-2xl font-medium text-white font-display">
                      Wait, I will give the form to apply...
                    </p>
                  </motion.div>
                )}

                {step === 'final' && (
                  <motion.div
                    key="final"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-8"
                  >
                    <div className="space-y-4">
                      <p className="text-lg md:text-xl text-white/80 font-body leading-relaxed">
                        Lot of users submitting the form, so better you can use this button and fill that form because lot users submitting form through this platform lead to confusion about your seat.
                      </p>
                      <p className="text-blue-400 font-medium">
                        Click this button, it will take you to the form.
                      </p>
                    </div>

                    <a
                      href="https://forms.gle/JRDTWtabZu3b2wFi6"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full h-16 inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-white/90 px-8 py-4 text-xl font-bold transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] active:scale-[0.98] group font-display"
                    >
                      Fill Application Form
                      <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    </a>
                  </motion.div>
                )}

                {step === 'idle' && (
                  <motion.div key="idle" className="h-20" />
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
