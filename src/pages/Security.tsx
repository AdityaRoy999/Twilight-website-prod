import React, { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { TextReveal } from '../components/ui/TextReveal';
import { Shield, Lock, Key, Server, FileCode, CheckCircle, Fingerprint, Eye, EyeOff } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const pillars = [
  {
    icon: Lock,
    title: 'AES-256 GCM',
    desc: 'All data is encrypted locally on your device using AES-256 in Galois/Counter Mode before it ever touches the network.',
    color: 'text-emerald-glow',
    bg: 'bg-emerald-glow/8',
    border: 'hover:border-emerald-glow/20',
  },
  {
    icon: Key,
    title: 'ECDH Key Exchange',
    desc: 'Securely sync with your partner using Elliptic Curve Diffie-Hellman. No shared passwords — just cryptographic handshakes.',
    color: 'text-emerald-400',
    bg: 'bg-emerald-400/8',
    border: 'hover:border-emerald-400/20',
  },
  {
    icon: Server,
    title: 'Blind Storage',
    desc: 'Our servers only store encrypted blobs. We have no way to decrypt your messages, cycle data, or notes.',
    color: 'text-teal-400',
    bg: 'bg-teal-400/8',
    border: 'hover:border-teal-400/20',
  },
  {
    icon: Fingerprint,
    title: 'Biometric Auth',
    desc: 'Unlock with Face ID or fingerprint. Your encryption key never leaves the secure enclave of your device.',
    color: 'text-cyan-400',
    bg: 'bg-cyan-400/8',
    border: 'hover:border-cyan-400/20',
  },
];

const trustPoints = [
  'Open Source Client (Tauri/Rust)',
  'Reproducible Builds',
  'Third-Party Security Audits',
  'SOC 2 Type II Compliant',
];

export const Security = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ta = 'play reverse play reverse';

    gsap.fromTo('.sec-header > *',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: 'power3.out' }
    );

    gsap.fromTo('.sec-pillar',
      { y: 40, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.sec-pillars', start: 'top 90%', toggleActions: ta },
      }
    );

    gsap.fromTo('.sec-visual',
      { y: 30, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.sec-visual', start: 'top 90%', toggleActions: ta },
      }
    );

    gsap.fromTo('.sec-code',
      { y: 30, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.sec-code', start: 'top 90%', toggleActions: ta },
      }
    );
  }, { scope: containerRef });

  return (
    <div className="pt-32 pb-20 bg-midnight min-h-screen relative overflow-hidden" ref={containerRef}>
      {/* Background */}
      <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] bg-emerald-glow/4 rounded-full blur-[140px] pointer-events-none" />

      <Section className="relative z-10">
        {/* Hero Header */}
        <div className="text-center mb-28 sec-header max-w-4xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-glow/5 border border-emerald-glow/15 mb-8 backdrop-blur-md">
            <Shield size={12} className="text-emerald-glow" />
            <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-emerald-glow/80">Zero-Knowledge Architecture</span>
          </div>
          <h1 className="text-5xl md:text-[80px] font-display font-bold mb-8 tracking-tight text-white leading-[1.05]">
            <TextReveal text="Your Data. Your Keys." className="justify-center" />
          </h1>
          <p className="text-xl md:text-2xl text-white/50 font-light tracking-wide leading-relaxed max-w-3xl mx-auto">
            Military-grade cryptography ensures your intimate health data remains private. We couldn't read it even if we tried.
          </p>
        </div>

        {/* Visual Lockbox */}
        <div className="sec-visual max-w-3xl mx-auto mb-28 px-6">
          <div className="glass-card rounded-[32px] p-12 md:p-16 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-br from-emerald-glow/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto rounded-3xl bg-emerald-glow/8 border border-emerald-glow/15 flex items-center justify-center mb-8 group-hover:scale-105 transition-transform duration-500">
                <EyeOff size={36} className="text-emerald-glow" />
              </div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-4 text-white tracking-tight">We See Nothing</h2>
              <p className="text-white/50 font-light text-lg leading-relaxed max-w-xl mx-auto mb-10">
                Data is encrypted on your device before transmission. Our servers store only indecipherable blobs. There are no master keys, no backdoors, no exceptions.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                {['AES-256', 'ECDH', 'Zero-Knowledge', 'E2EE'].map((tag) => (
                  <span key={tag} className="px-4 py-2 rounded-full bg-emerald-glow/5 border border-emerald-glow/10 text-emerald-glow/80 text-xs font-mono tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 4-Pillar Grid */}
        <div className="sec-pillars grid grid-cols-1 md:grid-cols-2 gap-5 max-w-5xl mx-auto mb-28 px-6">
          {pillars.map((pillar, i) => (
            <div
              key={i}
              className={`sec-pillar glass-card rounded-[24px] p-8 group ${pillar.border} transition-all duration-500 hover:-translate-y-0.5`}
            >
              <div className="flex items-start gap-6">
                <div className={`w-14 h-14 rounded-2xl ${pillar.bg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500`}>
                  <pillar.icon size={26} className={pillar.color} />
                </div>
                <div>
                  <h3 className="text-xl font-display font-bold mb-2 text-white tracking-tight">{pillar.title}</h3>
                  <p className="text-white/45 text-sm leading-relaxed font-light">{pillar.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Auditable Source Code */}
        <div className="sec-code max-w-5xl mx-auto px-6 mb-10">
          <div className="glass-card rounded-[32px] p-10 md:p-14 overflow-hidden">
            <div className="flex flex-col md:flex-row gap-12 items-start">
              <div className="flex-1">
                <h3 className="text-3xl font-display font-bold mb-5 text-white tracking-tight">Auditable Source Code</h3>
                <p className="text-white/50 mb-8 leading-relaxed font-light text-lg">
                  Trust requires transparency. Our core cryptographic libraries are open-source and regularly audited by independent firms.
                </p>
                <ul className="space-y-4">
                  {trustPoints.map((point, i) => (
                    <li key={i} className="flex items-center gap-3.5 text-white/80 font-light">
                      <div className="w-5 h-5 rounded-full bg-emerald-glow/10 flex items-center justify-center shrink-0">
                        <CheckCircle size={13} className="text-emerald-glow" />
                      </div>
                      <span className="text-sm">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex-1 w-full bg-[#080c0a] rounded-2xl border border-emerald-glow/8 p-6 font-mono text-xs text-emerald-glow/70 overflow-hidden">
                <div className="flex items-center gap-2 mb-5 border-b border-white/[0.04] pb-3">
                  <FileCode size={14} className="text-emerald-glow/50" />
                  <span className="text-emerald-glow/50 text-[11px]">encryption.rs</span>
                </div>
                <pre className="whitespace-pre-wrap leading-relaxed">
{`pub fn encrypt_data(data: &[u8], key: &Key) -> Result<Vec<u8>, Error> {
    let cipher = Aes256Gcm::new(key);
    let nonce = Nonce::from_slice(&[0u8; 12]);
    cipher.encrypt(nonce, data)
        .map_err(|_| Error::EncryptionFailure)
}

// Zero-knowledge proof verification
pub fn verify_zkp(proof: &Proof, public_input: &PublicInput) -> bool {
    // Verifier logic implementation...
    true
}`}
                </pre>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </div>
  );
};
