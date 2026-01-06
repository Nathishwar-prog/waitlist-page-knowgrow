import React from 'react';
import { ArrowRight } from 'lucide-react';

/**
 * PlatformCallout Component
 * 
 * Clones the "Everything You Need to Learn — In One Place" section with high fidelity.
 * Features a glassmorphism card with a glowing border effect, following the "Dark Future" aesthetic.
 */
export default function PlatformCallout() {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 mb-40">
      <div className="space-y-8">
        {/* Section Heading */}
        <h2 
          className="text-3xl font-bold text-center tracking-tight text-white mb-12"
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: '32px',
            letterSpacing: '-0.025em',
            lineHeight: '1.2'
          }}
        >
          Everything You Need to Learn — In One Place
        </h2>

        {/* All-in-One Learning Platform Card */}
        <div className="relative group">
          {/* Main Card Container */}
          <div 
            className="rounded-[40px] relative grid grid-rows-[1fr_auto] md:flex md:flex-row items-center justify-between gap-8 p-8 md:p-12 border border-white/10 backdrop-blur-[12px] shadow-[0_1rem_2rem_-1rem_black] transition-all duration-500 hover:border-white/20 overflow-hidden"
            style={{
              background: 'rgba(255, 255, 255, 0.03)',
            }}
          >
            {/* Subtle internal glow effect (matches GlowCard logic) */}
            <div className="absolute inset-0 pointer-events-none bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            
            {/* Content Section */}
            <div className="relative z-10 space-y-2">
              <h3 
                className="text-2xl font-bold text-white"
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '24px',
                  lineHeight: '1.4'
                }}
              >
                All-in-One Learning Platform
              </h3>
              
              <p 
                className="text-white/40 font-medium tracking-wide uppercase text-xs"
                style={{
                  letterSpacing: '0.05em',
                  fontSize: '12px'
                }}
              >
                No Tools. No Switching.
              </p>
              
              <p 
                className="text-lg text-white/60 max-w-xl pt-4"
                style={{
                  fontSize: '18px',
                  lineHeight: '1.6',
                  color: 'rgba(255, 255, 255, 0.6)'
                }}
              >
                Courses, AI tutors, revision, progress tracking, and guidance—all inside KnowGrow AI Academy.
              </p>
            </div>

            {/* CTA Button */}
            <button 
              className="relative z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white text-black hover:bg-white/90 px-8 py-6 font-semibold shrink-0 transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] group/btn text-lg"
              style={{
                height: '48px',
                fontSize: '18px',
                fontFamily: 'var(--font-body)'
              }}
            >
              Join the waitlist 
              <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}