import React from 'react';
import { ArrowRight } from 'lucide-react';

const WaitlistForm = () => {
  return (
    <section className="relative z-10 max-w-6xl mx-auto px-6 py-24 md:py-40">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        {/* Left Column - Content */}
        <div className="space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold font-display tracking-tight leading-tight text-white">
            Be the first to experience personalized learning.
          </h2>
          <p className="text-xl text-white/60 max-w-md font-body leading-relaxed">
            Get early access to KnowGrow AI Academy and help shape the future of learning.
          </p>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-center gap-3 text-white/40 font-medium text-sm tracking-wide">
              <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse shadow-[0_0_8px_rgba(59,130,246,0.6)]"></div>
              <span>Early users get priority access</span>
            </div>
            <div className="flex items-center gap-3 text-white/40 font-medium text-sm tracking-wide">
              <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.6)]"></div>
              <span>Launching soon</span>
            </div>
          </div>
        </div>

        {/* Right Column - Form Card */}
        <div className="relative group">
          {/* Card Outer Glow */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-[40px] blur-2xl opacity-50 group-hover:opacity-75 transition duration-1000"></div>
          
          <div 
            className="relative bg-white/[0.03] backdrop-blur-[12px] border border-white/10 p-10 md:p-14 space-y-8 rounded-[40px] shadow-[0_1rem_3rem_-1rem_rgba(0,0,0,0.5)]"
          >
            <form className="grid gap-8" onSubmit={(e) => e.preventDefault()}>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/40 px-1 font-display">
                    Full Name
                  </label>
                  <input
                    type="text"
                    placeholder="Enter your name"
                    className="flex h-14 w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-2 text-base text-white ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:border-blue-500/50 transition-all font-body"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-white/40 px-1 font-display">
                    Email Address
                  </label>
                  <input
                    type="email"
                    placeholder="name@company.com"
                    className="flex h-14 w-full rounded-2xl border border-white/10 bg-white/5 px-6 py-2 text-base text-white ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500/50 focus-visible:border-blue-500/50 transition-all font-body"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-14 inline-flex items-center justify-center gap-2 rounded-full bg-white text-black hover:bg-white/90 px-8 py-4 text-lg font-bold transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] active:scale-[0.98] group font-display"
              >
                Get Early Access
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </button>
              
              <p className="text-center text-xs text-white/30 font-body">
                No spam. Early access only. Cancel anytime.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WaitlistForm;