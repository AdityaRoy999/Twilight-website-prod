import React, { useState, useEffect, useRef, useCallback, useLayoutEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const links = [
  { name: 'Features', path: '/features' },
  { name: 'Security', path: '/security' },
  { name: 'Pricing', path: '/pricing' },
  { name: 'Downloads', path: '/downloads' },
  { name: 'Status', path: '/status' },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navbarRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const indicatorRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);
  const location = useLocation();

  // ── Animated Tab Indicator ──
  const moveIndicator = useCallback(() => {
    const activeIndex = links.findIndex(l => l.path === location.pathname);
    const activeEl = linkRefs.current[activeIndex];
    const pill = pillRef.current;
    const indicator = indicatorRef.current;

    if (!activeEl || !pill || !indicator) {
      // No active link (e.g. home page) — hide indicator
      gsap.to(indicator, { autoAlpha: 0, duration: 0.25, ease: 'power2.out' });
      return;
    }

    const pillRect = pill.getBoundingClientRect();
    const linkRect = activeEl.getBoundingClientRect();

    gsap.to(indicator, {
      x: linkRect.left - pillRect.left,
      width: linkRect.width,
      autoAlpha: 1,
      duration: 0.4,
      ease: 'power3.out',
    });
  }, [location.pathname]);

  useLayoutEffect(() => {
    // Small delay so refs are measured after render
    const id = requestAnimationFrame(moveIndicator);
    return () => cancelAnimationFrame(id);
  }, [moveIndicator]);

  // ── GSAP Entrance + Scroll Behaviour ──
  useGSAP(() => {
    // Entrance
    gsap.fromTo(navbarRef.current,
      { yPercent: -100, autoAlpha: 0 },
      { yPercent: 0, autoAlpha: 1, duration: 1, ease: 'power3.out', delay: 0.2 }
    );

    // Scroll progress bar
    gsap.to(progressRef.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.1,
      },
    });

    // Hide/show on scroll direction
    ScrollTrigger.create({
      start: 'top -80',
      end: 99999,
      onUpdate: (self) => {
        const y = window.scrollY;
        setIsScrolled(y > 20);
        if (self.direction === 1 && y > 100) {
          gsap.to(navbarRef.current, { yPercent: -100, duration: 0.4, ease: 'power3.out' });
          setIsMobileMenuOpen(false);
        } else if (self.direction === -1 || y <= 100) {
          gsap.to(navbarRef.current, { yPercent: 0, duration: 0.4, ease: 'power3.out' });
        }
      },
    });
  }, { scope: navbarRef });

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const isActive = (path: string) => location.pathname === path;

  const toggleTheme = () => {
    if (!document.startViewTransition) {
      document.documentElement.classList.toggle('light-theme');
      return;
    }
    document.startViewTransition(() => {
      document.documentElement.classList.toggle('light-theme');
    });
  };

  return (
    <>
      {/* ── Scroll Progress Bar ──────────────────────────── */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-white/[0.04]" aria-hidden="true">
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-orchid via-twilight to-orchid will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* ── Navbar ── transparent, no background bar ─────── */}
      <nav
        ref={navbarRef}
        className="fixed top-[2px] left-0 right-0 z-50 will-change-transform py-4"
      >
        <div className="container mx-auto flex items-center justify-between px-6">

          {/* Logo — floats freely, no container */}
          <Link to="/" className="flex items-center gap-3 group">
            <img
              src="/twilight.png"
              alt="Twilight Garden"
              className="w-9 h-9 object-contain transition-transform duration-300"
            />
            <span className="text-lg font-display font-medium tracking-tight text-white/90 group-hover:text-white transition-colors">
              Twilight Garden
            </span>
          </Link>

          {/* ── Desktop: Floating Pill with Animated Tab Indicator ── */}
          <div
            ref={pillRef}
            className={`hidden md:flex items-center gap-0.5 p-1 rounded-full border relative transition-all duration-500 ${
              isScrolled
                ? 'bg-white/[0.05] backdrop-blur-2xl border-white/[0.08] shadow-[0_4px_20px_rgba(0,0,0,0.3)]'
                : 'bg-white/[0.03] border-white/[0.05]'
            }`}
          >
            {/* Sliding indicator behind active tab */}
            <div
              ref={indicatorRef}
              className="absolute top-1 left-0 h-[calc(100%-8px)] rounded-full bg-white shadow-[0_2px_12px_rgba(255,255,255,0.15)]"
              style={{ opacity: 0, width: 0 }}
            />

            {links.map((link, i) => (
              <Link
                key={link.path}
                to={link.path}
                ref={el => { linkRefs.current[i] = el; }}
                className={`relative z-10 px-5 py-2 text-sm font-medium transition-colors duration-300 rounded-full ${
                  isActive(link.path)
                    ? 'text-midnight'
                    : 'text-white/60 hover:text-white'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Theme Toggle — floats freely */}
          <button
            onClick={toggleTheme}
            className="hidden md:flex w-9 h-9 border border-white/10 rounded-full items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300"
            title="Toggle Theme"
          >
            <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-zinc-400 to-white/80" />
          </button>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden w-10 h-10 border border-white/10 rounded-xl flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-all duration-300"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Open menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {/* ── Mobile Menu ──────────────────────────────────── */}
        <div
          className={`absolute top-full left-0 right-0 mx-4 mt-2 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isMobileMenuOpen
              ? 'max-h-[560px] opacity-100 pointer-events-auto'
              : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="bg-midnight/95 backdrop-blur-[48px] border border-white/[0.08] rounded-3xl p-3 flex flex-col gap-1 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
            <div className="flex items-center gap-3 px-4 py-3 mb-1 border-b border-white/[0.06]">
              <img src="/twilight.png" alt="" className="w-7 h-7 object-contain" />
              <span className="text-sm font-display font-semibold text-white/80">Twilight Garden</span>
            </div>
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-4 py-3.5 rounded-2xl text-base font-medium transition-all ${
                  isActive(link.path)
                    ? 'bg-white text-midnight'
                    : 'text-white/70 hover:text-white hover:bg-white/[0.08]'
                }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.name}
              </Link>
            ))}
            <div className="border-t border-white/[0.06] mt-1 pt-1">
              <button
                onClick={() => { toggleTheme(); setIsMobileMenuOpen(false); }}
                className="w-full px-4 py-3.5 rounded-2xl text-base font-medium text-white/70 hover:text-white hover:bg-white/[0.08] transition-all flex items-center gap-3"
              >
                <div className="w-5 h-5 rounded-full bg-gradient-to-tr from-zinc-400 to-white/80 shrink-0 shadow-[0_0_10px_rgba(255,255,255,0.2)]" />
                Toggle Theme
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};
