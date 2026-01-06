"use client";

import React, { useState } from "react";
import { ChevronRight } from "lucide-react";

/**
 * EarlyAccess component for KnowGrow AI Academy.
 * Features a split layout with CTA text on the left and a waitlist enrollment card on the right.
 * Uses Framer Motion for entrance animations if available, otherwise standard Tailwind.
 */
export default function EarlyAccess() {
  const [email, setEmail] = useState("");
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setIsSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="relative w-full py-24 md:py-40 bg-black overflow-hidden selection:bg-white selection:text-black">
      {/* Background Atmosphere - Consistent with High Level Design */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <div className="container relative z-10 max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Call to Action Text */}
          <div className="space-y-10">
            <div className="space-y-6">
              <h2 className="text-4xl md:text-6xl font-bold leading-[1.1] tracking-tight text-white">
                Be the first to experience personalized learning.
              </h2>
              <p className="text-xl md:text-2xl font-light text-white/60 max-w-lg leading-relaxed">
                Get early access to KnowGrow AI Academy and help shape the future of learning.
              </p>
            </div>

            {/* Status Indicators */}
            <div className="space-y-5 pt-4">
              <div className="flex items-center gap-4 text-white/50 group">
                <div className="relative flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-blue-500 animate-pulse" />
                  <div className="absolute w-4 h-4 rounded-full bg-blue-500/30 animate-ping" />
                </div>
                <span className="text-sm md:text-base font-medium transition-colors group-hover:text-white/80">
                  Early users get priority access
                </span>
              </div>
              
              <div className="flex items-center gap-4 text-white/50 group">
                <div className="relative flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                  <div className="absolute w-4 h-4 rounded-full bg-green-500/30 animate-ping" />
                </div>
                <span className="text-sm md:text-base font-medium transition-colors group-hover:text-white/80">
                  Launching soon
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Waitlist Enrollment Card */}
          <div className="relative">
            {/* Card Glow Effect */}
            <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-[40px] blur-xl opacity-50 group-hover:opacity-100 transition duration-1000"></div>
            
            <div className="glass-card relative p-10 md:p-14 space-y-10 rounded-[40px] border-white/10 shadow-[0_1rem_3rem_-1rem_rgba(0,0,0,0.5)] bg-white/[0.02] backdrop-blur-xl">
              <div className="space-y-3">
                <h3 className="text-2xl md:text-3xl font-bold text-white">Join the waitlist</h3>
                <p className="text-white/40 text-sm md:text-base">
                  No spam. Early access only. Cancel anytime.
                </p>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="relative group">
                    <input
                      type="email"
                      placeholder="Enter your email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-5 text-white placeholder:text-white/20 outline-none focus:border-blue-500/50 transition-all duration-300"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-white/90 px-8 py-6 text-lg font-bold group transition-all duration-500 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] active:scale-95"
                  >
                    Get Early Access
                    <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                  </button>
                </form>
              ) : (
                <div className="py-8 text-center space-y-4 animate-in fade-in zoom-in duration-500">
                  <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 border border-green-500/30">
                    <svg
                      className="w-8 h-8 text-green-500"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <h4 className="text-xl font-bold text-white">You're on the list!</h4>
                  <p className="text-white/60">We'll reach out as soon as we launch.</p>
                </div>
              )}

              <div className="pt-4 border-t border-white/5 flex flex-wrap gap-x-8 gap-y-4">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Status</span>
                  <span className="text-sm font-medium text-white/80">Alpha Testing</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-widest text-white/30 font-bold mb-1">Seats Left</span>
                  <span className="text-sm font-medium text-white/80">142 / 500</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Structural horizontal architectural line (decorative) */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
}