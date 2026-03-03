import React from 'react';
import { Section } from './ui/Section';
import { Shield, Smartphone, Globe, Lock } from 'lucide-react';

export const TrustBar = () => {
  return (
    <div className="border-y border-white/5 bg-midnight-light/30 backdrop-blur-sm">
      <div className="container mx-auto px-6 py-8">
        <div className="flex flex-wrap justify-center md:justify-between items-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
          <div className="flex items-center gap-2">
            <Globe size={20} />
            <span className="font-display font-medium">Web, Android, iOS, macOS</span>
          </div>
          <div className="flex items-center gap-2">
            <Shield size={20} />
            <span className="font-display font-medium">End-to-End Encrypted</span>
          </div>
          <div className="flex items-center gap-2">
            <Lock size={20} />
            <span className="font-display font-medium">Zero-Knowledge Architecture</span>
          </div>
          <div className="flex items-center gap-2">
            <Smartphone size={20} />
            <span className="font-display font-medium">Built with React & Tauri</span>
          </div>
        </div>
      </div>
    </div>
  );
};
