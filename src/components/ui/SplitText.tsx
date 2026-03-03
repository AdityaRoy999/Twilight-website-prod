import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface SplitTextProps {
  text: string;
  className?: string;
  delay?: number;
}

export const SplitText: React.FC<SplitTextProps> = ({ 
  text, 
  className = "", 
  delay = 0
}) => {
  const elementRef = useRef<HTMLDivElement>(null);
  const words = text.split(" ");

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    const ctx = gsap.context(() => {
      const wordElements = element.querySelectorAll('.word');
      
      gsap.fromTo(wordElements, 
        { 
          y: 50, 
          opacity: 0,
          filter: 'blur(10px)'
        },
        {
          y: 0,
          opacity: 1,
          filter: 'blur(0px)',
          duration: 1,
          stagger: 0.05,
          delay: delay,
          ease: "power4.out",
          scrollTrigger: {
            trigger: element,
            start: "top 80%",
            toggleActions: "play none none reverse"
          }
        }
      );
    }, element);

    return () => ctx.revert();
  }, [text, delay]);

  return (
    <div ref={elementRef} className={`overflow-hidden ${className}`}>
      {words.map((word, i) => (
        <span key={i} className="word inline-block mr-[0.25em] will-change-transform">
          {word}
        </span>
      ))}
    </div>
  );
};
