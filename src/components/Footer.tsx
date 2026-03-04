import React, { useRef } from 'react';
import { Instagram } from 'lucide-react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);
const footerSections = [
  {
    title: "Product",
    links: [
      { name: "Features", href: "/features" },
      { name: "Security", href: "/security" },
      { name: "Pricing", href: "/pricing" },
      { name: "Downloads", href: "/downloads" },
    ]
  },
  {
    title: "Resources",
    links: [
      { name: "Help Center", href: "/help" },
      { name: "Privacy Policy", href: "/privacy" },
      { name: "Terms of Service", href: "/tos" },
      { name: "Status", href: "/status" },
    ]
  }
];

export const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    // Animate the dots on the "i"s when the footer comes into view
    gsap.to('.twilight-dot', {
      color: '#fff',
      textShadow: '0 0 20px rgba(224, 86, 253, 0.8), 0 0 40px rgba(224, 86, 253, 0.6)',
      duration: 1.5,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: footerRef.current,
        start: 'bottom bottom', // strictly when the footer hits bottom of viewport
        toggleActions: 'play reverse play reverse',
      }
    });
  }, { scope: footerRef });

  return (
    <footer ref={footerRef} className="bg-midnight border-t border-x mx-4 md:mx-8 lg:mx-12 rounded-t-[32px] md:rounded-t-[48px] border-white/[0.06] pt-16 pb-8 relative overflow-hidden mt-20">
      {/* Subtle glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-[200px] bg-orchid/3 rounded-full blur-[100px] pointer-events-none" />

      <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-16">
          <div className="md:col-span-4">
            <Link to="/" className="flex items-center gap-2.5 mb-5 group">
              <img
                src="/twilight.png"
                alt="Twilight Garden"
                className="w-9 h-9 object-contain group-hover:scale-105 transition-transform duration-300 drop-shadow-[0_2px_10px_rgba(224,86,253,0.4)]"
              />
              <span className="text-xl font-display font-bold tracking-tight">Twilight Garden</span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed mb-6 max-w-xs font-light">
              Deeply connected cycle tracking & partner support. 
              Reimagining menstrual health as a shared journey.
            </p>
            <div className="flex gap-3">
              <a href="https://www.instagram.com/twilightgarden6/" target="_blank" rel="noopener noreferrer" className="w-9 h-9 rounded-xl bg-white/[0.03] border border-white/[0.06] flex items-center justify-center text-white/30 hover:bg-white/[0.08] hover:border-white/[0.12] hover:text-white/70 transition-all duration-300">
                <Instagram size={16} />
              </a>
            </div>
          </div>

          <div className="md:col-span-8 grid grid-cols-2 gap-8">
            {footerSections.map((section) => (
              <div key={section.title}>
                <h4 className="font-display font-semibold mb-5 text-white/90 text-sm tracking-wide">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link 
                        to={link.href} 
                        className="text-white/40 hover:text-white/80 transition-colors duration-300 flex items-center gap-2 group/link text-sm font-light"
                      >
                        <span className="w-1 h-1 rounded-full bg-white/15 group-hover/link:bg-orchid/60 transition-colors duration-300" />
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-white/[0.04] pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/25 text-xs font-light">
            © {new Date().getFullYear()} Twilight Garden Inc. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-white/25 text-xs px-3 py-1.5 rounded-full bg-white/[0.02] border border-white/[0.04]">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-glow animate-pulse"></span>
            All Systems Operational
          </div>
        </div>
      </div>

      {/* Big Twilight wordmark at bottom — outlined editorial style */}
      <div className="overflow-hidden select-none pointer-events-none -mb-4 md:-mb-6">
        <p
          className="font-display font-black text-center leading-none tracking-tighter w-full twilight-wordmark flex justify-center"
          style={{
            fontSize: 'clamp(5.5rem, 20vw, 26rem)',
            WebkitTextStroke: '1.5px rgba(255,255,255,0.13)',
            color: 'transparent',
          }}
        >
          <span>Tw</span>
          <span className="twilight-dot transition-colors duration-1000">i</span>
          <span>l</span>
          <span className="twilight-dot transition-colors duration-1000">i</span>
          <span>ght</span>
        </p>
      </div>
    </footer>
  );
};
