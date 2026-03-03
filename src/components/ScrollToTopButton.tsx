import React, { useState, useEffect } from 'react';
import { ArrowUp } from 'lucide-react';

export const ScrollToTopButton = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      // Show button once user has scrolled past 40% of page
      const scrolled = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setVisible(total > 0 && scrolled / total > 0.35);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <button
      onClick={scrollToTop}
      aria-label="Scroll to top"
      className={`fixed bottom-8 right-6 z-50 group transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        visible
          ? 'opacity-100 translate-y-0 pointer-events-auto'
          : 'opacity-0 translate-y-8 pointer-events-none'
      }`}
    >
      {/* Outer ring pulse */}
      <span className="absolute inset-0 rounded-full bg-orchid/20 animate-ping group-hover:bg-orchid/30 pointer-events-none" />

      {/* Button body */}
      <span className="relative flex items-center justify-center w-12 h-12 rounded-full bg-midnight/90 backdrop-blur-xl border border-white/[0.12] shadow-[0_8px_32px_rgba(0,0,0,0.5),0_0_0_1px_rgba(224,86,253,0.15),inset_0_1px_0_rgba(255,255,255,0.08)] group-hover:border-orchid/40 group-hover:shadow-[0_8px_40px_rgba(224,86,253,0.25)] group-active:scale-95 transition-all duration-300">
        <ArrowUp
          size={16}
          className="text-white/70 group-hover:text-white group-hover:-translate-y-0.5 transition-all duration-300"
        />
      </span>
    </button>
  );
};
