'use client';

import React from 'react';
import { HeroSection } from '@bikeapi/ui';
import { StatsSection } from '@bikeapi/ui';
import { WhyUseSection } from '@bikeapi/ui';
import { SharedBikesCarousel } from '@bikeapi/ui';
import { NoDeviceSection } from '@bikeapi/ui';
import { TestimonialsSection } from '@bikeapi/ui';
import { TrustedPartners } from '@bikeapi/ui';

export default function HomePage() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <WhyUseSection />
      <SharedBikesCarousel />
      <NoDeviceSection />
      <TestimonialsSection />
      <TrustedPartners />
    </main>
  );
}
