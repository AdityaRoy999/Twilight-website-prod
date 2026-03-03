import React from 'react';
import { Section } from './ui/Section';
import { Button } from './ui/Button';

export const FinalCTA = () => {
  return (
    <Section className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-midnight to-twilight/20 z-0" />
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none" />
      
      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <h2 className="text-5xl md:text-7xl font-display font-bold mb-8 leading-tight">
          Health Should <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-orchid via-magenta to-twilight">Strengthen Love.</span>
        </h2>
        
        <p className="text-xl text-white/70 mb-12 max-w-2xl mx-auto">
          Join thousands of couples redefining support, understanding, and emotional intelligence.
        </p>
        
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <Button size="lg" className="px-12 py-6 text-lg shadow-2xl shadow-orchid/30">
            Create Your Garden
          </Button>
          <span className="text-sm text-white/40">No credit card required for 14-day trial</span>
        </div>
      </div>
    </Section>
  );
};
