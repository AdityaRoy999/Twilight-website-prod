import React, { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { TextReveal } from '../components/ui/TextReveal';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Sparkles } from 'lucide-react';

const SvgFeatureIcon = ({ src }: { src: string }) => (
  <img src={src} alt="" className="w-6 h-6 opacity-60 group-hover:opacity-90 transition-opacity duration-500" style={{ filter: 'brightness(0) invert(1)' }} />
);

const primaryFeatures = [
  { 
    svgIcon: '/svg/star-svgrepo-com.svg', 
    title: 'Core Aesthetic & Interface Customization', 
    desc: 'Seasons Theme Engine recolors the application in "Blush" or "Twilight". Experience spring-based fluid animations and bounce physics with Visual Ergonomics for motion-sensitivity toggles.', 
    color: 'text-orchid', bg: 'bg-orchid/10', border: 'group-hover:border-orchid/30' 
  },
  { 
    svgIcon: '/svg/shield-check-svgrepo-com.svg', 
    title: 'Security, Privacy & Offline-First', 
    desc: 'Zero-Internet core utilizing IndexedDB locally. Payload utilizes AES encryption with PIN-Lock protection ensuring granular privacy prior to secure syncing.', 
    color: 'text-twilight', bg: 'bg-twilight/10', border: 'group-hover:border-twilight/30' 
  },
  { 
    svgIcon: '/svg/heart-sync.svg', 
    title: 'Health Tracking & Lifecycle Data', 
    desc: 'Breathtaking Ambient Cycle Dashboards mapping phases and a seamless Daily Ritual input for multi-dimensional tracking connecting directly into an infinite-scrolling historical archive.', 
    color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'group-hover:border-emerald-500/30' 
  }
];

const partnerFeatures = [
  { 
    svgIcon: '/svg/share-svgrepo-com.svg', 
    title: 'Secure Onboarding', 
    desc: 'A dedicated connect handshake and One-Way Data Diode design ensures an asymmetrical relationship with pure read-only state isolation.',
    color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'group-hover:border-cyan-500/30'
  },
  { 
    svgIcon: '/svg/message-circle-svgrepo-com.svg', 
    title: 'The Empathy Dashboard', 
    desc: 'Acts as an educational interface with "What This Means" phase translation and live mood streaming tracking core emotional shifts dynamically.',
    color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'group-hover:border-blue-500/30'
  },
  { 
    svgIcon: '/svg/notification-bing-svgrepo-com.svg', 
    title: 'Direct Action Broadcasts', 
    desc: 'Native real-time delivery routing "Support Pings" strictly through WebSockets and triggering immediate native Windows desktop notifications without the app being foregrounded.',
    color: 'text-violet-400', bg: 'bg-violet-500/10', border: 'group-hover:border-violet-500/30'
  }
];

const aiFeatures = [
  { 
    svgIcon: '/svg/brain.svg', 
    title: 'Analytic Recognition Engine', 
    desc: 'Deduced predictive triggers identifying symptom clusters historically and curating holistic self-support regimens intuitively.',
    color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'group-hover:border-rose-500/30'
  },
  { 
    svgIcon: '/svg/heart-sync.svg', 
    title: 'Relationship Translator', 
    desc: 'Translating active state into direct coaching instructions and forecasting friction warnings to simplify empathy barriers profoundly.',
    color: 'text-yellow-400', bg: 'bg-yellow-500/10', border: 'group-hover:border-yellow-500/30'
  }
];

export const Features = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ta = 'play reverse play reverse';

    gsap.fromTo('.feat-header > *',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: 'expo.out' }
    );

    gsap.utils.toArray<HTMLElement>('.feat-section-title').forEach((el) => {
      gsap.fromTo(el,
        { y: 40, autoAlpha: 0 },
        {
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: ta },
          y: 0, autoAlpha: 1, duration: 1, ease: 'power3.out',
        }
      );
    });

    gsap.utils.toArray<HTMLElement>('.feat-card-grid').forEach((grid) => {
      gsap.fromTo(grid.children,
        { y: 50, autoAlpha: 0, scale: 0.96 },
        {
          scrollTrigger: { trigger: grid, start: 'top 88%', toggleActions: ta },
          y: 0, autoAlpha: 1, scale: 1,
          stagger: 0.12, duration: 1.1, ease: 'expo.out',
        }
      );
    });
  }, { scope: containerRef });

  return (
    <div className="pt-24 bg-midnight min-h-screen relative overflow-hidden" ref={containerRef}>
       {/* Ambient Background */}
       <div className="absolute inset-0 z-0">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-white/[0.03] via-midnight to-midnight opacity-50 pointer-events-none" />
      </div>

      <Section className="relative z-10 py-20">
        <div className="text-center mb-32 max-w-4xl mx-auto px-6 feat-header">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
            <Sparkles size={12} className="text-white/70" />
            <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-white/70">Core Architecture</span>
          </div>
          
          <h1 className="text-6xl md:text-[84px] font-display font-bold leading-[1.05] tracking-tighter text-white mb-8">
            <TextReveal text="Intelligence Meets Intimacy." className="justify-center" />
          </h1>
          <p className="text-xl md:text-2xl text-white/50 font-light tracking-wide leading-relaxed max-w-3xl mx-auto">
            Explore the profound technology that makes Twilight Garden the most sophisticated relationship health platform ever constructed.
          </p>
        </div>

        <div className="mb-24 px-6 max-w-7xl mx-auto">
          <h2 className="feat-section-title text-3xl font-semibold mb-12 text-center text-white/90 tracking-wide">The Menstruator Experience</h2>
          <div className="feat-card-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {primaryFeatures.map((feature, index) => (
              <SpotlightCard key={index} className={`p-8 h-full flex flex-col group transition-colors duration-500 bg-midnight/50 backdrop-blur-xl border-white/[0.05] hover:border-white/[0.12] ${feature.border}`}>
                <div className={`w-12 h-12 rounded-2xl flex flex-shrink-0 items-center justify-center mb-8 bg-midnight-light border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}>
                  <SvgFeatureIcon src={feature.svgIcon} />
                </div>
                <h3 className="text-xl font-medium mb-3 text-white tracking-wide">{feature.title}</h3>
                <p className="text-[15px] text-white/40 leading-relaxed font-light flex-grow group-hover:text-white/60 transition-colors duration-500">{feature.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        <div className="mb-24 px-6 max-w-7xl mx-auto">
          <h2 className="feat-section-title text-3xl font-semibold mb-12 text-center text-white/90 tracking-wide">The Partner Experience</h2>
          <div className="feat-card-grid grid grid-cols-1 md:grid-cols-3 gap-6">
            {partnerFeatures.map((feature, index) => (
              <SpotlightCard key={index} className={`p-8 h-full flex flex-col group transition-colors duration-500 bg-midnight/50 backdrop-blur-xl border-white/[0.05] hover:border-white/[0.12] ${feature.border}`}>
                <div className={`w-12 h-12 rounded-2xl flex flex-shrink-0 items-center justify-center mb-8 bg-midnight-light border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}>
                  <SvgFeatureIcon src={feature.svgIcon} />
                </div>
                <h3 className="text-xl font-medium mb-3 text-white tracking-wide">{feature.title}</h3>
                <p className="text-[15px] text-white/40 leading-relaxed font-light flex-grow group-hover:text-white/60 transition-colors duration-500">{feature.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>

        <div className="px-6 max-w-7xl mx-auto">
          <h2 className="feat-section-title text-3xl font-semibold mb-12 text-center text-white/90 tracking-wide">The AI Assistant</h2>
          <div className="feat-card-grid grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {aiFeatures.map((feature, index) => (
              <SpotlightCard key={index} className={`p-8 h-full flex flex-col group transition-colors duration-500 bg-midnight/50 backdrop-blur-xl border-white/[0.05] hover:border-white/[0.12] ${feature.border}`}>
                <div className={`w-12 h-12 rounded-2xl flex flex-shrink-0 items-center justify-center mb-8 bg-midnight-light border border-white/[0.05] shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)] group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)]`}>
                  <SvgFeatureIcon src={feature.svgIcon} />
                </div>
                <h3 className="text-xl font-medium mb-3 text-white tracking-wide">{feature.title}</h3>
                <p className="text-[15px] text-white/40 leading-relaxed font-light flex-grow group-hover:text-white/60 transition-colors duration-500">{feature.desc}</p>
              </SpotlightCard>
            ))}
          </div>
        </div>
      </Section>
    </div>
  );
};
