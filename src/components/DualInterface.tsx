import React from 'react';
import { Section } from './ui/Section';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const userFeatures = [
  'Easy Health Logging',
  'Your Health Dashboard',
  'Private & Secure',
  'Wellness Tips'
];

const partnerFeatures = [
  'Supporter Dashboard',
  'Live Sync',
  'Native Desktop Alerts',
  'Phase Education',
  'Long-Term Insights'
];

export const DualInterface = () => {
  return (
    <Section className="bg-midnight-light/30 border-y border-white/5">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 lg:gap-20">
        {/* User Side */}
        <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-white/5 relative group">
          <div className="absolute inset-0 bg-gradient-to-br from-orchid/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10">
            <span className="text-xs font-mono text-orchid uppercase tracking-widest mb-4 block">Interface A</span>
            <h3 className="text-3xl font-display font-bold mb-8">For the User</h3>
            
            <div className="relative h-64 mb-12 bg-midnight/40 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              {/* Mockup UI */}
              <div className="absolute top-4 left-4 right-4 bottom-4 bg-midnight rounded-xl border border-white/5 p-4">
                <div className="flex justify-between items-center mb-4">
                  <div className="w-20 h-2 bg-white/10 rounded-full" />
                  <div className="w-6 h-6 rounded-full bg-white/10" />
                </div>
                <div className="w-24 h-24 rounded-full border-4 border-orchid/50 mx-auto mb-4 flex items-center justify-center">
                  <div className="text-xs text-center">Day 12</div>
                </div>
                <div className="space-y-2">
                  <div className="h-2 bg-white/5 rounded-full w-full" />
                  <div className="h-2 bg-white/5 rounded-full w-3/4" />
                </div>
              </div>
            </div>

            <ul className="space-y-4">
              {userFeatures.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/70">
                  <div className="w-5 h-5 rounded-full bg-orchid/20 flex items-center justify-center">
                    <Check size={12} className="text-orchid" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Partner Side */}
        <div className="p-8 lg:p-12 relative group">
          <div className="absolute inset-0 bg-gradient-to-bl from-twilight/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          
          <div className="relative z-10">
            <span className="text-xs font-mono text-twilight uppercase tracking-widest mb-4 block">Interface B</span>
            <h3 className="text-3xl font-display font-bold mb-8">For the Partner</h3>
            
            <div className="relative h-64 mb-12 bg-midnight/40 rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
              {/* Mockup UI */}
              <div className="absolute top-4 left-4 right-4 bottom-4 bg-midnight rounded-xl border border-white/5 p-4">
                <div className="flex justify-between items-center mb-6">
                  <div className="w-32 h-4 bg-white/10 rounded-full" />
                </div>
                <div className="bg-emerald-glow/10 border border-emerald-glow/20 rounded-lg p-3 mb-3">
                  <div className="w-full h-2 bg-emerald-glow/20 rounded-full mb-2" />
                  <div className="w-2/3 h-2 bg-emerald-glow/20 rounded-full" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-16 bg-white/5 rounded-lg" />
                  <div className="h-16 bg-white/5 rounded-lg" />
                </div>
              </div>
            </div>

            <ul className="space-y-4">
              {partnerFeatures.map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-white/70">
                  <div className="w-5 h-5 rounded-full bg-twilight/20 flex items-center justify-center">
                    <Check size={12} className="text-twilight" />
                  </div>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};
