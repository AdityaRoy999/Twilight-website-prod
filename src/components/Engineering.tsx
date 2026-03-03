import React from 'react';
import { Section } from './ui/Section';
import { Database, Code, Smartphone, Globe } from 'lucide-react';

export const Engineering = () => {
  return (
    <Section className="bg-midnight py-20">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="p-6 border border-white/5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
          <Globe className="text-blue-400 mb-4" size={24} />
          <h4 className="font-display font-bold mb-2">React + Vite PWA</h4>
          <p className="text-sm text-white/50">Blazing fast web performance with offline capabilities.</p>
        </div>
        <div className="p-6 border border-white/5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
          <Smartphone className="text-green-400 mb-4" size={24} />
          <h4 className="font-display font-bold mb-2">Capacitor Native</h4>
          <p className="text-sm text-white/50">Native Android & iOS runtime with full hardware access.</p>
        </div>
        <div className="p-6 border border-white/5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
          <Code className="text-orange-400 mb-4" size={24} />
          <h4 className="font-display font-bold mb-2">Tauri + Rust</h4>
          <p className="text-sm text-white/50">Ultra-secure, lightweight desktop application.</p>
        </div>
        <div className="p-6 border border-white/5 rounded-xl bg-white/[0.02] hover:bg-white/[0.04] transition-colors">
          <Database className="text-emerald-400 mb-4" size={24} />
          <h4 className="font-display font-bold mb-2">Supabase Real-time</h4>
          <p className="text-sm text-white/50">Instant state synchronization across all devices.</p>
        </div>
      </div>
    </Section>
  );
};
