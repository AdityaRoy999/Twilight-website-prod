import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

/**
 * Reusable scroll-reveal hook.
 * Drop `ref={containerRef}` on the page wrapper, then add these classes:
 *   .reveal-up      – fade + slide up  (headings, paragraphs)
 *   .reveal-fade     – simple fade in   (buttons, badges)
 *   .reveal-scale    – scale + fade     (cards, images)
 *   .reveal-left     – slide from left
 *   .reveal-right    – slide from right
 */
export function useScrollReveal() {
  const containerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const ctx = gsap.context(() => {
      // ── Fade + Slide Up ──
      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.fromTo(el,
          { y: 50, autoAlpha: 0 },
          {
            scrollTrigger: { trigger: el, start: 'top 92%' },
            y: 0, autoAlpha: 1,
            duration: 1, ease: 'power3.out',
          }
        );
      });

      // ── Simple Fade ──
      gsap.utils.toArray<HTMLElement>('.reveal-fade').forEach((el) => {
        gsap.fromTo(el,
          { autoAlpha: 0 },
          {
            scrollTrigger: { trigger: el, start: 'top 95%' },
            autoAlpha: 1,
            duration: 0.8, ease: 'power2.out',
          }
        );
      });

      // ── Scale Pop ──
      gsap.utils.toArray<HTMLElement>('.reveal-scale').forEach((el) => {
        gsap.fromTo(el,
          { scale: 0.92, autoAlpha: 0 },
          {
            scrollTrigger: { trigger: el, start: 'top 90%' },
            scale: 1, autoAlpha: 1,
            duration: 1.2, ease: 'expo.out',
          }
        );
      });

      // ── Slide from Left ──
      gsap.utils.toArray<HTMLElement>('.reveal-left').forEach((el) => {
        gsap.fromTo(el,
          { x: -60, autoAlpha: 0 },
          {
            scrollTrigger: { trigger: el, start: 'top 90%' },
            x: 0, autoAlpha: 1,
            duration: 1, ease: 'power3.out',
          }
        );
      });

      // ── Slide from Right ──
      gsap.utils.toArray<HTMLElement>('.reveal-right').forEach((el) => {
        gsap.fromTo(el,
          { x: 60, autoAlpha: 0 },
          {
            scrollTrigger: { trigger: el, start: 'top 90%' },
            x: 0, autoAlpha: 1,
            duration: 1, ease: 'power3.out',
          }
        );
      });

      // ── Stagger children ──
      gsap.utils.toArray<HTMLElement>('.reveal-stagger').forEach((parent) => {
        gsap.fromTo(parent.children,
          { y: 30, autoAlpha: 0 },
          {
            scrollTrigger: { trigger: parent, start: 'top 90%' },
            y: 0, autoAlpha: 1,
            stagger: 0.1,
            duration: 0.8, ease: 'power3.out',
          }
        );
      });
    }, containerRef);

    return () => ctx.revert();
  }, { scope: containerRef });

  return containerRef;
}
