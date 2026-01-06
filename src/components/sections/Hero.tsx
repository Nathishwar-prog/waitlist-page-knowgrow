'use client';

import React from 'react';
import { ChevronRight } from 'lucide-react';
import { SplineScene } from "@/components/ui/spline-scene";
import { Spotlight } from "@/components/ui/spotlight";
import { Card } from "@/components/ui/card";

const Hero = () => {
  return (
    <section className="relative w-full overflow-hidden bg-black text-white pt-24 pb-40 lg:pt-32 lg:pb-52">
      <Spotlight className="from-blue-500/20 via-blue-400/10 to-transparent" size={400} />
      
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

          {/* Right Column: Interactive Robot Asset */}
          <div className="relative h-[400px] md:h-[600px] w-full flex items-center justify-center animate-in fade-in zoom-in duration-1000">
            <Card className="w-full h-full bg-transparent border-none shadow-none relative overflow-hidden flex items-center justify-center">
              <SplineScene 
                scene="https://prod.spline.design/kZq6bUM7nHPLSMEp/scene.splinecode" 
                className="w-full h-full"
              />
            </Card>
            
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
      `}</style>
    </section>
  );
};

export default Hero;
