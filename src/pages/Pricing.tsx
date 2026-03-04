import React, { useRef, useState } from 'react';
import { Section } from '../components/ui/Section';
import { SpotlightCard } from '../components/ui/SpotlightCard';
import { TextReveal } from '../components/ui/TextReveal';
import { Button } from '../components/ui/Button';
import { Check, X, ChevronDown } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import faqData from '../data/faq.json';

const plans = [
  {
    name: 'Early Access',
    price: '$0',
    period: '/for now',
    desc: 'Enjoy full access to all Twilight Garden features completely free during our early release period.',
    features: [
      'Everything unlocked (Free for now)',
      'Shared cycle calendar',
      'Predictive AI forecasting',
      'Unlimited encrypted history',
      'Priority live sync',
      'Unlimited Love notes',
      'Free Multiplayer Games',
      'More ......'
    ],
    missing: [],
    cta: 'Get Started Free',
    variant: 'primary' as const,
    popular: true,
    glow: 'rgba(224, 86, 253, 0.15)'
  }
];

export const Pricing = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

  useGSAP(() => {
    const ta = 'play reverse play reverse';

    gsap.fromTo('.pricing-header > *',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: 'expo.out' }
    );

    gsap.fromTo('.pricing-card',
      { y: 30, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out',
        scrollTrigger: { trigger: '.pricing-grid', start: 'top 98%', toggleActions: ta },
      }
    );

    gsap.fromTo('.faq-item',
      { y: 16, autoAlpha: 0 },
      {
        y: 0, autoAlpha: 1, stagger: 0.08, duration: 0.7, ease: 'power3.out',
        scrollTrigger: { trigger: '.faq-section', start: 'top 90%', toggleActions: ta },
      }
    );
  }, { scope: containerRef });

  return (
    <div className="pt-32 bg-midnight min-h-screen relative overflow-hidden" ref={containerRef}>
      {/* Background Ambience */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-orchid/5 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] left-[-10%] w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px] pointer-events-none" />

      <Section className="relative z-10 pb-32 border-b border-white/[0.05]">
        <div className="text-center mb-24 pricing-header max-w-3xl mx-auto px-6">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 backdrop-blur-md shadow-[inset_0_1px_1px_rgba(255,255,255,0.05)]">
            <img src="/svg/shield-check-svgrepo-com.svg" alt="" className="w-3 h-3 opacity-70" style={{ filter: 'brightness(0) invert(1)' }} />
            <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-white/70">Subscription</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-6 tracking-tight text-white leading-tight">
            <TextReveal text="Simple Pricing. Infinite Value." className="justify-center" />
          </h1>
          <p className="text-lg md:text-xl text-white/50 font-light tracking-wide leading-relaxed">
            Invest in profound relationship clarity for less than the cost of a single movie ticket. Cancel anytime.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 max-w-md mx-auto px-6 pricing-grid perspective-1000">
          {plans.map((plan, index) => (
            <SpotlightCard 
              key={index} 
              className={`pricing-card p-10 flex flex-col relative bg-midnight/80 backdrop-blur-3xl border transition-all duration-700 shadow-[0_8px_32px_rgba(0,0,0,0.5),inset_0_1px_1px_rgba(255,255,255,0.05)] group hover:-translate-y-2 ${plan.popular ? 'border-orchid/30 hover:border-orchid/50 shadow-[0_24px_64px_rgba(224,86,253,0.1)]' : 'border-white/[0.08] hover:border-white/[0.2]'}`}
              spotlightColor={plan.glow}
            >
              {plan.popular && (
                <div className="absolute top-0 right-10 bg-orchid/20 border border-orchid/30 text-orchid text-[10px] uppercase font-bold tracking-[0.2em] px-4 py-1.5 rounded-b-xl backdrop-blur-md">
                  POPULAR
                </div>
              )}
              
              <h3 className="text-2xl font-semibold tracking-wide mb-4 text-white">{plan.name}</h3>
              <div className="flex items-baseline gap-1 mb-6">
                <span className="text-5xl font-display font-bold text-white">{plan.price}</span>
                {plan.period && <span className="text-white/40 text-sm font-light tracking-wide">{plan.period}</span>}
              </div>
              <p className="text-white/50 text-sm mb-10 min-h-[60px] leading-relaxed font-light">{plan.desc}</p>
              
              <div className="flex-grow space-y-5 mb-12">
                {plan.features.map((feature, i) => (
                  <div key={i} className="group/row flex items-start gap-4 text-sm text-white/80 font-light leading-relaxed">
                    <div className={`mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 transition-shadow duration-300 ${plan.popular ? 'bg-orchid text-white group-hover/row:shadow-[0_0_10px_rgba(224,86,253,0.6)]' : 'bg-white/10 text-white/80'}`}>
                      <Check size={10} />
                    </div>
                    <span>{feature}</span>
                  </div>
                ))}
                {plan.missing && plan.missing.map((feature, i) => (
                   <div key={`m-${i}`} className="flex items-start gap-4 text-sm text-white/30 font-light leading-relaxed">
                     <div className="mt-0.5 w-4 h-4 rounded-full flex items-center justify-center flex-shrink-0 border border-white/10">
                       <X size={10} />
                     </div>
                     <span className="line-through">{feature}</span>
                   </div>
                ))}
              </div>

              <Button 
                variant={plan.popular ? 'default' : 'outline'} 
                className={`w-full py-6 text-sm tracking-wide font-semibold bg-gradient-to-r from-orchid via-magenta to-orchid hover:from-orchid/90 hover:via-magenta/90 hover:to-orchid/90 text-white border-0 shadow-[0_0_30px_rgba(224,86,253,0.4)] hover:shadow-[0_0_40px_rgba(224,86,253,0.6)] transition-all duration-500 hover:-translate-y-1`}
              >
                {plan.cta}
              </Button>
            </SpotlightCard>
          ))}
        </div>
      </Section>

      {/* FAQ Section */}
      <Section className="py-32 faq-section relative z-10">
         <div className="max-w-3xl mx-auto px-6">
            <h2 className="text-4xl font-display font-bold mb-16 text-center tracking-tight text-white">Frequently Asked Questions</h2>
            <div className="space-y-3">
               {faqData.map((faq, i) => (
                  <div
                    key={i}
                    className="faq-item glass-card rounded-2xl overflow-hidden transition-all duration-500 hover:border-white/10"
                  >
                    <button
                      onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                      className="w-full flex items-center justify-between p-6 text-left cursor-pointer group"
                    >
                      <h3 className="text-[15px] font-medium text-white/90 tracking-wide pr-4 group-hover:text-white transition-colors duration-300">{faq.q}</h3>
                      <ChevronDown 
                        size={18} 
                        className={`text-white/30 shrink-0 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${expandedIndex === i ? 'rotate-180 text-white/60' : ''}`}
                      />
                    </button>
                    <div 
                      className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        expandedIndex === i ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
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
         </div>
      </Section>
    </div>
  );
};
