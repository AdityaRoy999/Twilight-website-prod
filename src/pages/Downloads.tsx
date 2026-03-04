import React, { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { TextReveal } from '../components/ui/TextReveal';
import { Button } from '../components/ui/Button';
import { Apple, Download, Globe, ArrowUpRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const platforms = [
  {
    name: 'Web App',
    desc: 'Access anywhere instantly. No installation needed.',
    icon: Globe,
    available: true,
    cta: 'Launch Web App',
    href: 'https://twilight-mocha.vercel.app/',
    external: true,
    highlight: true,
  },
  {
    name: 'Android',
    desc: 'Requires Android 10 or later.',
    svgIcon: '/android-svgrepo-com.svg',
    available: true,
    cta: 'Download APK',
    href: '/.apk',
    external: false,
    highlight: false,
  },
  {
    name: 'Windows',
    desc: 'Windows 10/11 x64 native app.',
    svgIcon: '/windows-174-svgrepo-com.svg',
    available: true,
    cta: 'Download EXE',
    href: '/twilight_garden.exe',
    external: false,
    highlight: false,
  },
  {
    name: 'iOS App',
    desc: 'Requires iOS 15.0+',
    svgIcon: '/apple-svgrepo-com.svg',
    lucideIcon: Apple,
    available: false,
    cta: 'Coming Soon',
    href: '#',
    external: false,
    highlight: false,
  },
  {
    name: 'Mac App',
    desc: 'Apple Silicon & Intel support.',
    svgIcon: '/macbook-pro-svgrepo-com.svg',
    lucideIcon: Apple,
    available: false,
    cta: 'Coming Soon',
    href: '#',
    external: false,
    highlight: false,
  },
];

export const Downloads = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.dl-header > *',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: 'power3.out' }
    );

    gsap.fromTo('.dl-card',
      { y: 40, autoAlpha: 0, scale: 0.97 },
      {
        y: 0, autoAlpha: 1, scale: 1,
        stagger: 0.1, duration: 1, ease: 'expo.out',
        scrollTrigger: { trigger: '.dl-card', start: 'top 92%' },
      }
    );

    gsap.fromTo('.dl-grid > *',
      { y: 30, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1,
        stagger: 0.12, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.dl-grid', start: 'top 90%' },
      }
    );
  }, { scope: containerRef });

  return (
    <div className="pt-32 pb-20 bg-midnight min-h-screen relative" ref={containerRef}>
      {/* Background ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-orchid/5 blur-[120px] pointer-events-none" />

      <Section className="relative z-10">
        <div className="text-center mb-20 dl-header max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 backdrop-blur-md">
            <Download size={12} className="text-white/70" />
            <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-white/70">Availability</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight text-white leading-tight">
            <TextReveal text="Universal Sync. Native Fidelity." className="justify-center" />
          </h1>
          <p className="text-lg md:text-xl text-white/50 font-light tracking-wide leading-relaxed">
            Experience the deeply connected Twilight Garden ecosystem across all your premium devices.
          </p>
        </div>

        {/* Primary - Web App (Featured) */}
        <div className="max-w-4xl mx-auto px-6 mb-10">
          <div className="dl-card glass-card rounded-[32px] p-10 md:p-14 relative overflow-hidden group hover:border-white/15 transition-all duration-500">
            <div className="absolute inset-0 bg-gradient-to-br from-orchid/8 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <div className="relative z-10 flex flex-col md:flex-row items-center gap-10">
              <div className="w-20 h-20 rounded-3xl bg-white/[0.05] border border-white/[0.08] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500">
                <Globe size={36} className="text-white/80 group-hover:text-white transition-colors duration-500" />
              </div>
              <div className="flex-1 text-center md:text-left">
                <div className="inline-block px-3 py-1 mb-3 rounded-md bg-orchid/10 border border-orchid/20 text-orchid text-[10px] font-mono uppercase tracking-widest font-semibold">Recommended</div>
                <h2 className="text-3xl md:text-4xl font-display font-bold text-white mb-2">Web App</h2>
                <p className="text-white/50 font-light text-lg">Access anywhere instantly. No installation needed — works in any modern browser.</p>
              </div>
              <Button 
                size="lg" 
                className="shrink-0 px-10 py-5 text-base font-semibold"
                onClick={() => window.open('https://twilight-mocha.vercel.app/', '_blank')}
              >
                Launch Web App
                <ArrowUpRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </div>
        </div>

        {/* Other platforms - 2x2 grid */}
        <div className="dl-grid grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto px-6">
          {platforms.slice(1).map((platform, index) => (
            <div 
              key={platform.name}
              className={`dl-card glass-card rounded-[24px] p-8 relative overflow-hidden group transition-all duration-500 ${
                platform.available 
                  ? 'hover:border-white/15 hover:-translate-y-1 cursor-pointer' 
                  : 'opacity-50 cursor-not-allowed'
              }`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              <div className="relative z-10 flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500">
                  {platform.svgIcon ? (
                    <img src={platform.svgIcon} alt={platform.name} className={`w-7 h-7 ${platform.available ? 'opacity-70 group-hover:opacity-100' : 'opacity-30'} transition-opacity duration-500`} style={{ filter: 'brightness(0) invert(1)' }} />
                  ) : (
                    <platform.lucideIcon size={26} className={`${platform.available ? 'text-white/70 group-hover:text-white' : 'text-white/30'} transition-colors duration-500`} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className={`text-lg font-bold mb-1 tracking-wide ${platform.available ? 'text-white/90' : 'text-white/50'}`}>{platform.name}</h3>
                  <p className={`text-sm mb-5 font-light ${platform.available ? 'text-white/50' : 'text-white/30'}`}>{platform.desc}</p>
                  {platform.available ? (
                    platform.external ? (
                      <Button size="sm" variant="outline" className="text-xs" onClick={() => window.open(platform.href, '_blank')}>
                        {platform.cta}
                        <ArrowUpRight className="w-3 h-3 ml-1" />
                      </Button>
                    ) : (
                      <a href={platform.href} download>
                        <Button size="sm" variant="outline" className="text-xs">{platform.cta}</Button>
                      </a>
                    )
                  ) : (
                    <span className="text-xs text-white/30 font-mono uppercase tracking-widest">{platform.cta}</span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* System requirements note */}
        <div className="max-w-4xl mx-auto px-6 mt-16 text-center">
          <p className="text-white/25 text-xs font-light tracking-wide">
            All apps sync seamlessly via end-to-end encrypted cloud. Your data stays on your device.
          </p>
        </div>
      </Section>
    </div>
  );
};
