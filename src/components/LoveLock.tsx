import React, { useRef } from 'react';
import { Section } from './ui/Section';
import { Lock, Check } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const LoveLock = () => {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Background Pulse
    gsap.to('.pulse-bg', {
      scale: 1.05,
      opacity: 0.1,
      duration: 4,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut"
    });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top 85%',
      }
    });

    tl.fromTo('.lovelock-header > *',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: 'expo.out' }
    )
    .fromTo('.chat-msg-1',
      { x: 20, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out' },
      '-=0.7'
    )
    .fromTo('.chat-msg-2',
      { x: -20, autoAlpha: 0 },
      { x: 0, autoAlpha: 1, duration: 0.9, ease: 'expo.out' },
      '-=0.5'
    )
    .fromTo('.chat-footer',
      { autoAlpha: 0, y: 8 },
      { autoAlpha: 1, y: 0, duration: 0.8, ease: 'power2.out' },
      '-=0.3'
    );

  }, { scope: containerRef });

  return (
    <Section ref={containerRef} className="bg-midnight relative overflow-hidden py-32 border-t border-white/[0.05]">
      {/* Background Pulse */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div 
          className="pulse-bg w-[800px] h-[800px] bg-gradient-to-r from-orchid/10 to-transparent rounded-full blur-[100px] will-change-transform translate-z-0 opacity-10 mix-blend-screen"
        />
      </div>

      <div className="relative z-10 text-center mb-20 lovelock-header">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
          <Lock size={12} className="text-white/70" />
          <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-white/70">Military-Grade Encryption</span>
        </div>
        
        <h2 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tighter text-white leading-tight">
          Private Shared Space. <br />
          <span className="text-white/40">Just For Two.</span>
        </h2>
        
        <p className="text-xl text-white/50 max-w-2xl mx-auto leading-relaxed font-light tracking-wide">
          A truly intimate digital sanctuary. Share notes, delicate moments, and personal thoughts with absolute zero-knowledge security.
        </p>
      </div>

      {/* Chat Simulation - Ultra Luxury Polish */}
      <div className="max-w-xl mx-auto relative h-[420px]">
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-midnight to-transparent z-20 pointer-events-none" />
        
        <div className="space-y-6 relative z-10 px-4">
          <div className="chat-msg-1 flex justify-start will-change-transform">
            <div className="bg-white/[0.08] backdrop-blur-2xl border border-white/[0.1] p-5 rounded-[24px] rounded-tl-sm max-w-[85%] shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.05)]">
              <p className="text-[15px] font-medium leading-relaxed">Feeling a bit low energy today. Might need some extra patience later. ☁️</p>
              <div className="flex items-center justify-start gap-1 mt-2 text-xs text-white/60">
                <span>07:56 PM</span>
              </div>
            </div>
          </div>

          <div className="chat-msg-2 flex justify-end will-change-transform">
            <div className="bg-gradient-to-br from-[#9c4c74] to-[#c85b89] text-white p-5 rounded-[24px] rounded-tr-sm max-w-[85%] shadow-[0_8px_30px_rgba(236,72,153,0.3)] relative">
              <p className="text-[15px] text-white/90 leading-relaxed font-light">Already on it. Picking up dinner and your favorite tea. Be there in 20. 🤍</p>
              <div className="flex items-center justify-end gap-1 mt-2 text-xs text-white/80">
                <span>07:57 PM</span>
                <Check size={12} className="text-white/80" />
                <Check size={12} className="-ml-2 text-white/80" />
              </div>
            </div>
          </div>

          <div className="chat-footer flex justify-center pt-8 relative z-30">
            <div className="flex items-center gap-2 text-xs text-white/40 bg-white/[0.02] px-4 py-2 rounded-full border border-white/[0.05] backdrop-blur-xl">
              <Lock size={10} className="text-white/60" />
              <span className="tracking-wide">End-to-end encrypted transmission</span>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
