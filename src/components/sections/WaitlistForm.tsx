import React from 'react';
import { ArrowRight } from 'lucide-react';
import { GlowCard } from '@/components/ui/GlowCard';

const WaitlistForm = () => {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-40">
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

        {/* Right Column - Form Card */}
        <div className="relative">
          <GlowCard 
            glowColor="blue" 
            customSize={true} 
            className="bg-white/[0.03] backdrop-blur-[12px] border-white/10 p-10 md:p-14 rounded-[40px]"
          >
            <form className="grid gap-6 relative z-10" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60 px-1 font-display">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="John Doe"
                    className="flex h-14 w-full rounded-2xl border border-white/10 bg-black/40 px-6 py-2 text-base text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-body"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60 px-1 font-display">
                    Email
                  </label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="flex h-14 w-full rounded-2xl border border-white/10 bg-black/40 px-6 py-2 text-base text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-body"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60 px-1 font-display">
                    Profession
                  </label>
                  <input
                    type="text"
                    placeholder="Student, Developer, etc."
                    className="flex h-14 w-full rounded-2xl border border-white/10 bg-black/40 px-6 py-2 text-base text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-body"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/60 px-1 font-display">
                    What do you want to learn? (optional)
                  </label>
                  <input
                    type="text"
                    placeholder="E.g. Machine Learning, Chess, Piano"
                    className="flex h-14 w-full rounded-2xl border border-white/10 bg-black/40 px-6 py-2 text-base text-white placeholder:text-white/20 focus:outline-none focus:ring-2 focus:ring-white/20 transition-all font-body"
                  />
                </div>
              </div>

              <div className="pt-4 space-y-6">
                <button
                  type="submit"
                  className="w-full h-16 inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-white/90 px-8 py-4 text-xl font-bold transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_40px_rgba(255,255,255,0.6)] active:scale-[0.98] group font-display"
                >
                  Join the waitlist
                  <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                </button>
                
                <p className="text-center text-sm text-white/30 font-body">
                  No spam. Early access only. Cancel anytime.
                </p>
              </div>
            </form>
          </GlowCard>
        </div>
      </div>
    </section>
  );
};

export default WaitlistForm;