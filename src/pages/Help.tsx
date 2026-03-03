import React, { useState, useRef } from 'react';
import { Section } from '../components/ui/Section';
import { TextReveal } from '../components/ui/TextReveal';
import { Search, HelpCircle, ChevronDown, Mail, ExternalLink } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import faqs from '../data/faq.json';

export const Help = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    gsap.fromTo('.help-header > *',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: 'power3.out' }
    );

    gsap.fromTo('.help-card',
      { y: 30, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        stagger: 0.1,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.help-cards-grid',
          start: 'top 90%',
        },
      }
    );

    gsap.fromTo('.faq-item',
      { y: 20, autoAlpha: 0 },
      {
        y: 0,
        autoAlpha: 1,
        stagger: 0.06,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.faq-section',
          start: 'top 90%',
        },
      }
    );
  }, { scope: containerRef });

  const filteredFaqs = searchQuery 
    ? faqs.filter(f => f.q.toLowerCase().includes(searchQuery.toLowerCase()) || f.a.toLowerCase().includes(searchQuery.toLowerCase()))
    : faqs;

  return (
    <div className="pt-32 pb-20 bg-midnight min-h-screen relative" ref={containerRef}>
      {/* Background */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] rounded-full bg-twilight/5 blur-[120px] pointer-events-none" />

      <Section className="relative z-10">
        <div className="text-center mb-20 help-header max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 backdrop-blur-md">
            <HelpCircle size={12} className="text-white/70" />
            <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-white/70">Support</span>
          </div>
          <div className="flex items-center justify-center gap-4 mb-6">
            <img src="/twilight.png" alt="Twilight Garden" className="w-20 h-20 md:w-24 md:h-24 drop-shadow-[0_4px_20px_rgba(224,86,253,0.3)]" />
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight text-white leading-tight">
            <TextReveal text="Twilight Garden" className="justify-center" />
          </h1>
          <p className="text-lg md:text-xl text-white/50 font-light tracking-wide leading-relaxed">
            Find answers, troubleshooting guides, and support for Twilight Garden.
          </p>
        </div>

        {/* Resource Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 max-w-5xl mx-auto mb-24 px-6 help-cards-grid">
          <div className="help-card glass-card rounded-[24px] p-8 group hover:border-orchid/20 transition-all duration-500 cursor-pointer hover:-translate-y-1">
            <div className="w-14 h-14 rounded-2xl bg-orchid/8 border border-orchid/15 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-500">
              <img src="/svg/star-svgrepo-com.svg" alt="" className="w-7 h-7 opacity-70 group-hover:opacity-100 transition-opacity" style={{ filter: 'brightness(0) invert(1)' }} />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Documentation</h3>
            <p className="text-white/40 text-sm font-light leading-relaxed mb-4">Detailed guides on setup, partner sync, encryption keys, and advanced features.</p>
            <span className="text-orchid text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
              Browse Docs <ExternalLink size={12} />
            </span>
          </div>

          <div className="help-card glass-card rounded-[24px] p-8 group hover:border-twilight/20 transition-all duration-500 cursor-pointer hover:-translate-y-1">
            <div className="w-14 h-14 rounded-2xl bg-twilight/8 border border-twilight/15 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-500">
              <img src="/svg/message-circle-svgrepo-com.svg" alt="" className="w-7 h-7 opacity-70 group-hover:opacity-100 transition-opacity" style={{ filter: 'brightness(0) invert(1)' }} />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Community</h3>
            <p className="text-white/40 text-sm font-light leading-relaxed mb-4">Connect with other couples, share feedback, and find community support.</p>
            <span className="text-twilight text-xs font-medium flex items-center gap-1 group-hover:gap-2 transition-all duration-300">
              Join Forum <ExternalLink size={12} />
            </span>
          </div>

          <div className="help-card glass-card rounded-[24px] p-8 group hover:border-emerald-glow/20 transition-all duration-500 cursor-pointer hover:-translate-y-1">
            <div className="w-14 h-14 rounded-2xl bg-emerald-glow/8 border border-emerald-glow/15 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-500">
              <Mail className="text-emerald-glow" size={24} />
            </div>
            <h3 className="text-lg font-bold mb-2 text-white">Contact Support</h3>
            <p className="text-white/40 text-sm font-light leading-relaxed mb-4">Get direct help from our support team. Average response time under 2 hours.</p>
            <div className="space-y-1.5">
              <a href="mailto:twilightgarden6@gmail.com" className="text-emerald-glow text-xs font-medium flex items-center gap-1.5 hover:text-emerald-400 transition-colors duration-300">
                <Mail size={11} /> twilightgarden6@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto px-6 faq-section">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-8 text-center tracking-tight text-white">
            Frequently Asked Questions
          </h2>
          <div className="max-w-xl mx-auto relative mb-10">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-white/30" size={18} />
            <input
              type="text"
              placeholder="Search for help..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-white/[0.03] border border-white/[0.08] rounded-full py-4 pl-13 pr-6 text-white placeholder:text-white/25 focus:outline-none focus:border-white/20 focus:bg-white/[0.05] transition-all duration-300 text-sm"
            />
          </div>
          <div className="space-y-3">
            {filteredFaqs.map((faq, i) => (
              <div 
                key={i} 
                className="faq-item glass-card rounded-2xl overflow-hidden transition-all duration-500 hover:border-white/10"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left cursor-pointer group"
                >
                  <h4 className="font-medium text-white/90 text-[15px] pr-4 group-hover:text-white transition-colors duration-300">{faq.q}</h4>
                  <ChevronDown 
                    size={18} 
                    className={`text-white/30 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      openFaq === i ? 'rotate-180 text-white/60' : ''
                    }`} 
                  />
                </button>
                <div 
                  className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    openFaq === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                  }`}
                >
                  <div className="overflow-hidden">
                    <div className="px-6 pb-6 pt-0">
                      <p className="text-white/50 text-sm leading-relaxed font-light">{faq.a}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {filteredFaqs.length === 0 && (
            <div className="text-center py-12">
              <p className="text-white/30 text-sm">No results found for "{searchQuery}"</p>
            </div>
          )}
        </div>
      </Section>
    </div>
  );
};
