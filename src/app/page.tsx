"use client";

import Hero from "@/components/sections/Hero";
import FeatureVisual from "@/components/sections/FeatureVisual";
import FeatureCards from "@/components/sections/FeatureCards";
import PlatformCallout from "@/components/sections/PlatformCallout";
import WaitlistForm from "@/components/sections/WaitlistForm";
import { CustomCursor } from "@/components/ui/CustomCursor";

export default function Home() {
  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <CustomCursor />
      <Hero />
      <FeatureVisual />
      <FeatureCards />
      <PlatformCallout />
      <WaitlistForm />
    </main>
  );
}
