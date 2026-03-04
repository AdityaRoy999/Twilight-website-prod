import React, { useRef } from 'react';
import { Section } from '../components/ui/Section';
import { TextReveal } from '../components/ui/TextReveal';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { Heart, Shield, Lightbulb } from 'lucide-react';

const values = [
  {
    icon: Shield,
    title: 'Privacy First',
    color: 'text-orchid',
    borderColor: 'group-hover:border-orchid/20',
    bgColor: 'bg-orchid/8',
    desc: 'We believe intimate data belongs to you. That\'s why we built a zero-knowledge architecture from day one.'
  },
  {
    icon: Lightbulb,
    title: 'Science Backed',
    color: 'text-twilight',
    borderColor: 'group-hover:border-twilight/20',
    bgColor: 'bg-twilight/8',
    desc: 'Our AI models are trained on peer-reviewed endocrinology research, not just generic averages.'
  },
  {
    icon: Heart,
    title: 'Design Led',
    color: 'text-emerald-glow',
    borderColor: 'group-hover:border-emerald-glow/20',
    bgColor: 'bg-emerald-glow/8',
    desc: 'We reject the "pink tax" aesthetic. Health tools should be beautiful, modern, and respectful.'
  }
];

export const About = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ta = 'play reverse play reverse';

    gsap.fromTo('.about-header > *',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: 'expo.out' }
    );

    gsap.fromTo('.about-image',
      { x: -30, autoAlpha: 0 },
      {
        x: 0, autoAlpha: 1, duration: 1, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-content', start: 'top 90%', toggleActions: ta },
      }
    );

    gsap.fromTo('.about-value',
      { x: 30, autoAlpha: 0 },
      {
        x: 0, autoAlpha: 1, stagger: 0.1, duration: 0.9, ease: 'power3.out',
        scrollTrigger: { trigger: '.about-content', start: 'top 90%', toggleActions: ta },
      }
    );
  }, { scope: containerRef });

  return (
    <div className="pt-32 pb-20 bg-midnight min-h-screen relative" ref={containerRef}>
      {/* Background */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-orchid/5 rounded-full blur-[120px] pointer-events-none" />

      <Section className="relative z-10">
        <div className="max-w-4xl mx-auto text-center mb-24 about-header">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/[0.08] mb-8 backdrop-blur-md">
            <Heart size={12} className="text-white/70" />
            <span className="text-[10px] font-medium font-mono uppercase tracking-[0.2em] text-white/70">Our Story</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-bold mb-8 tracking-tight text-white leading-tight">
            <TextReveal text="We Build for Connection." className="justify-center" />
          </h1>
          <p className="text-xl text-white/50 leading-relaxed font-light max-w-3xl mx-auto">
            Twilight Garden was born from a simple observation: health data is often isolated, but health impacts are shared. We are a team of engineers, designers, and health experts committed to bridging the gap between biological reality and relational empathy.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-32 about-content">
          <div className="about-image relative h-[400px] rounded-[24px] overflow-hidden group glass-card">
            <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=800&q=80" 
              alt="Team working" 
              className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:opacity-70 transition-opacity duration-700 grayscale group-hover:grayscale-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/50 to-transparent" />
            <div className="absolute bottom-8 left-8 right-8">
              <h3 className="text-2xl font-display font-bold mb-2">Our Mission</h3>
              <p className="text-white/60 font-light">To make empathy the default state of every relationship.</p>
            </div>
          </div>
          
          <div className="space-y-6">
            {values.map((value, i) => (
              <div key={i} className={`about-value glass-card rounded-[20px] p-7 group ${value.borderColor} transition-all duration-500 hover:-translate-y-0.5`}>
                <div className="flex items-start gap-5">
                  <div className={`w-12 h-12 rounded-xl ${value.bgColor} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-500`}>
                    <value.icon size={22} className={value.color} />
                  </div>
                  <div>
                    <h3 className={`text-lg font-display font-bold mb-2 ${value.color}`}>{value.title}</h3>
                    <p className="text-white/50 text-sm leading-relaxed font-light">{value.desc}</p>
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
