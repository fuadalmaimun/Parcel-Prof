
"use client";

import HeroVisual from "@/components/HeroVisual";
import TrackPanel from "@/components/TrackPanel";
import ServiceSection from "@/components/ServiceSection";
import FeeCalculator from "@/components/FeeCalculator";
import HowItWorks from "@/components/HowItWorks";

export const dynamic = "force-dynamic";

export default function Home() {
  return (
    <div className="space-y-0">
      <main className="m-0 p-0">
        <HeroVisual />
      </main>

      <div className="relative z-20 mx-auto -mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <TrackPanel />
      </div>

      <ServiceSection />
      <FeeCalculator />
      <HowItWorks />
    </div>
  );
}
