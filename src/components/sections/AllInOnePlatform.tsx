import React from 'react';
import { ArrowRight } from 'lucide-react';

const AllInOnePlatform = () => {
  return (
    <div className="space-y-8 mb-40">
      {/* Section Heading */}
      <h2 
        className="text-3xl md:text-[36px] font-bold text-center tracking-tight mb-8 md:mb-12 text-white"
        style={{ fontFamily: 'var(--font-display)' }}
      >
        Everything You Need to Learn — In One Place
      </h2>

      {/* Main Feature GlowCard CTA */}
      <div className="relative group">
        <div 
          className="
            relative 
            rounded-[40px] 
            overflow-hidden
            p-8 md:p-12 
            bg-[rgba(255,255,255,0.03)] 
            backdrop-blur-[12px] 
            border border-white/10 
            flex flex-col md:flex-row 
            items-center 
            justify-between 
            gap-8 
            transition-all 
            duration-500 
            hover:border-white/20
            shadow-[0_1rem_2rem_-1rem_black]
          "
        >
          {/* Subtle Glow Background Effect for the Card */}
          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-[radial-gradient(circle_at_50%_50%,rgba(59,130,246,0.1),transparent_70%)]" />
          
          <div className="space-y-2 relative z-10 text-center md:text-left">
            <h3 
              className="text-2xl md:text-[30px] font-bold text-white mb-2"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              All-in-One Learning Platform
            </h3>
            
            <p className="text-white/40 font-medium tracking-widest uppercase text-[10px] md:text-xs">
              No Tools. No Switching.
            </p>
            
            <p className="text-lg text-white/60 max-w-xl pt-4 leading-relaxed">
              Courses, AI tutors, revision, progress tracking, and guidance — all inside KnowGrow AI Academy.
            </p>
          </div>

          {/* Action Button */}
          <button 
            className="
              inline-flex 
              items-center 
              justify-center 
              gap-2 
              whitespace-nowrap 
              h-[48px] 
              rounded-full 
              bg-white 
              text-black 
              hover:bg-white/90 
              px-8 
              py-6 
              text-lg 
              font-semibold 
              group/btn 
              transition-all 
              duration-300 
              shadow-[0_0_20px_rgba(255,255,255,0.3)]
              shrink-0
              relative
              z-10
            "
          >
            Join the waitlist
            <ArrowRight className="ml-2 w-5 h-5 group-hover/btn:translate-x-1 transition-transform" />
          </button>
        </div>
        
        {/* External Reflection/Shadow for depth */}
        <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 w-4/5 h-12 bg-blue-500/10 blur-[60px] rounded-full pointer-events-none -z-10"></div>
      </div>
    </div>
  );
};

export default AllInOnePlatform;