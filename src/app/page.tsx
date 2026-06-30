// src/app/page.tsx
'use client';

import React from 'react';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Pricing } from '@/components/landing/Pricing';
import { Footer } from '@/components/landing/Footer';

export default function LandingPage() {
  return (
    <div className="landing-page-container">
      <Hero />
      <Features />
      <Pricing />
      <Footer />

      <style jsx global>{`
        .landing-page-container {
          background-color: var(--bg-base);
          min-height: 100vh;
          width: 100%;
        }
      `}</style>
    </div>
  );
}
