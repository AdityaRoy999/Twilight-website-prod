import React, { useRef } from 'react';
import { Button } from './ui/Button';
import { ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ delay: 0 });

    tl.fromTo('.split-char',
      { y: 60, autoAlpha: 0, rotateX: -40 },
      { y: 0, autoAlpha: 1, rotateX: 0, stagger: 0.02, duration: 0.8, ease: 'power4.out' }
    )
    .fromTo('.hero-text > p, .hero-text > div',
      { y: 20, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.07, duration: 0.8, ease: 'power3.out' },
      '-=0.5'
    )
    .fromTo('.hero-image',
      { autoAlpha: 0, scale: 0.96 },
      { autoAlpha: 1, scale: 1, duration: 1, ease: 'power3.out' },
      '-=0.6'
    );

    // Scroll Parallax
    gsap.to('.hero-text', {
      y: -60,
      opacity: 0,
      ease: 'none',
      scrollTrigger: {
        trigger: containerRef.current,
        start: 'top top',
        end: '60% top',
        scrub: 1,
      }
    });
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative min-h-screen flex items-center justify-center pt-24 pb-12 overflow-hidden">
      {/* Background - Optimized (no mix-blend-mode, reduced blur) */}
      <div className="absolute inset-0 bg-midnight z-0">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-orchid/8 blur-[100px] hero-glow-1" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-twilight/8 blur-[100px] hero-glow-2" />
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGNpcmNsZSBjeD0iMSIgY3k9IjEiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4wMykiLz48L3N2Zz4=')] opacity-40" />
      </div>

      <div className="container mx-auto px-6 relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="hero-text max-w-2xl">
          <div className="overflow-hidden mb-2">
            <h1 className="text-6xl md:text-[80px] font-display font-bold leading-[1.05] mb-8 tracking-tighter text-white">
              <span className="inline-block relative z-10">{'Introducing'.split('').map((char, i) => <span key={`c-${i}`} className="inline-block split-char">{char === ' ' ? '\u00A0' : char}</span>)}</span>
              <br />
              <span className="text-white/70 inline-block pr-4 relative z-10">
                {'Twilight Garden.'.split('').map((char, i) => <span key={`s-${i}`} className="inline-block split-char">{char === ' ' ? '\u00A0' : char}</span>)}
              </span>
            </h1>
          </div>
          <p className="text-xl md:text-2xl text-white/50 mb-10 max-w-lg leading-relaxed font-light tracking-wide">
            An app that helps you understand your body, share your health with your partner, and build stronger relationships together.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="group text-base px-8 py-4">
              Download App 
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform duration-300" />
            </Button>
          </div>
        </div>

        {/* Hero Illustration */}
        <div className="hero-image flex items-center justify-center relative mt-10 lg:mt-0">
          <div className="relative">
            <div className="absolute -inset-16 bg-orchid/5 rounded-full blur-[80px] pointer-events-none" />
            <img
              src="/main%20hero.png"
              alt="Twilight Garden - CycleFlow"
              className="relative z-[1] w-full max-w-[320px] sm:max-w-md lg:max-w-xl rounded-2xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
