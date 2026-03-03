import React, { useRef } from 'react';
import { Section } from './ui/Section';
import { Smartphone } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

export const Security = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.security-item',
      { y: 40, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, stagger: 0.12, duration: 1, ease: 'expo.out',
        scrollTrigger: { trigger: containerRef.current, start: 'top 90%' },
      }
    );

    gsap.fromTo('.tech-badge',
      { scale: 0.9, autoAlpha: 0 },
      {
        scale: 1, autoAlpha: 1, stagger: 0.04, duration: 0.7, ease: 'back.out(1.2)',
        scrollTrigger: { trigger: '.tech-grid', start: 'top 90%' },
      }
    );
  }, { scope: containerRef });

  return (
    <Section id="security" className="bg-midnight py-32" ref={containerRef}>
      <div className="text-center mb-24 security-header max-w-3xl mx-auto px-6">
        <h2 className="text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight text-white leading-tight">
          Military-Grade Cryptography. <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-emerald-700 drop-shadow-[0_0_15px_rgba(52,211,153,0.3)]">Zero-Knowledge Design.</span>
        </h2>
        <p className="text-lg md:text-xl text-white/50 font-light tracking-wide leading-relaxed">
          We couldn't read your data even if we tried. 
          Your most intimate health information is encrypted directly on your device before it ever touches the cloud.
        </p>
      </div>

      <div className="relative max-w-5xl mx-auto px-6">
        {/* Connection Lines - Subtle glow */}
        <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/[0.15] to-transparent -z-10 hidden md:block" />
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-16 text-center">
          {/* Step 1 */}
          <div className="relative group security-item">
            <div className="w-24 h-24 mx-auto bg-midnight border border-white/[0.08] rounded-3xl flex items-center justify-center mb-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] group-hover:border-emerald-500/30 group-hover:shadow-[0_0_40px_rgba(16,185,129,0.1),inset_0_1px_1px_rgba(255,255,255,0.1)] transition-all duration-700 relative z-10 group-hover:-translate-y-1">
              <Smartphone size={36} className="text-white/40 group-hover:text-emerald-400 transition-colors duration-500" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white tracking-wide">Device Encryption</h3>
            <p className="text-sm text-white/50 leading-relaxed font-light">AES-GCM 256-bit encryption occurs locally on your phone's secure enclave.</p>
          </div>

          {/* Step 2 */}
          <div className="relative group security-item">
            <div className="w-28 h-28 mx-auto bg-midnight border border-white/[0.12] rounded-full flex items-center justify-center mb-8 shadow-[0_16px_40px_rgba(0,0,0,0.6),inset_0_1px_2px_rgba(255,255,255,0.1)] group-hover:border-emerald-500/50 group-hover:shadow-[0_0_60px_rgba(16,185,129,0.15),inset_0_1px_2px_rgba(255,255,255,0.15)] transition-all duration-700 relative z-10 group-hover:-translate-y-2">
              <img src="/svg/key-svgrepo-com.svg" alt="" className="w-11 h-11 opacity-60 group-hover:opacity-100 transition-opacity duration-500" style={{ filter: 'brightness(0) invert(1)' }} />
              <div className="absolute inset-0 rounded-full bg-emerald-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-700 blur-xl -z-10" />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white tracking-wide">Key Exchange</h3>
            <p className="text-sm text-white/50 leading-relaxed font-light">ECDH P-256 secure cryptographic handshake for authentic partner syncing.</p>
          </div>

          {/* Step 3 */}
          <div className="relative group security-item">
            <div className="w-24 h-24 mx-auto bg-midnight border border-white/[0.08] rounded-3xl flex items-center justify-center mb-8 shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] group-hover:border-emerald-500/30 group-hover:shadow-[0_0_40px_rgba(16,185,129,0.1),inset_0_1px_1px_rgba(255,255,255,0.1)] transition-all duration-700 relative z-10 group-hover:-translate-y-1">
              <img src="/svg/cloud-svgrepo-com.svg" alt="" className="w-9 h-9 opacity-40 group-hover:opacity-100 transition-opacity duration-500" style={{ filter: 'brightness(0) invert(1)' }} />
            </div>
            <h3 className="text-xl font-semibold mb-3 text-white tracking-wide">Zero-Knowledge Cloud</h3>
            <p className="text-sm text-white/50 leading-relaxed font-light">Only useless encrypted blobs are stored. We do not hold your decryption keys.</p>
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-4 tech-grid">
          {['PBKDF2 Identity Vault', 'QR Ephemeral Handshake', 'SHA-256 Fingerprints', 'Signed Curve Updates'].map((tech, i) => (
            <div key={i} className="tech-badge bg-white/[0.02] border border-white/[0.05] rounded-xl p-4 text-center text-[11px] font-mono text-white/40 uppercase tracking-[0.15em] hover:bg-white/[0.05] hover:text-white/70 hover:border-white/[0.1] transition-all duration-500">
              {tech}
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};
