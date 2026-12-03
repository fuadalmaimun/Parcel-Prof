'use client';

import HeroVisual from '@/components/HeroVisual';
import TrackPanel from '@/components/TrackPanel';
import ServiceSection from '@/components/ServiceSection';
import FeeCalculator from '@/components/FeeCalculator';
import HowItWorks from '@/components/HowItWorks';

export const dynamic = 'force-dynamic';

/**
 * Homepage composed of the section components:
 * hero -> tracking -> services -> fee calculator -> how it works.
 * All parcel data comes from the live API (TrackPanel / FeeCalculator).
 */
export default function Home() {
  return (
    <div className="space-y-0">
      <HeroVisual />
      <div className="relative z-20 mx-auto -mt-24 max-w-7xl px-4 sm:px-6 lg:px-8">
        <TrackPanel />
      </div>
      <ServiceSection />
      <FeeCalculator />
      <HowItWorks />
    </div>
  );
}
