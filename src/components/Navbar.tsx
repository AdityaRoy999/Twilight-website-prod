import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastScrollY = useRef(0);
  const progressRef = useRef<HTMLDivElement>(null);
  const rafId = useRef(0);
  const location = useLocation();

  const updateProgress = useCallback(() => {
    const el = progressRef.current;
    if (!el) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    el.style.transform = `scaleX(${pct / 100})`;
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 20);

      if (currentScrollY > 100) {
        if (currentScrollY > lastScrollY.current + 4) {
          setIsHidden(true);
          setIsMobileMenuOpen(false);
        } else if (currentScrollY < lastScrollY.current - 4) {
          setIsHidden(false);
        }
      } else {
        setIsHidden(false);
      }

      lastScrollY.current = currentScrollY;
      cancelAnimationFrame(rafId.current);
      rafId.current = requestAnimationFrame(updateProgress);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    updateProgress();
    return () => {
      window.removeEventListener('scroll', handleScroll);
      cancelAnimationFrame(rafId.current);
    };
  }, [updateProgress]);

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

  const links = [
    { name: 'Features', path: '/features' },
    { name: 'Security', path: '/security' },
    { name: 'Pricing', path: '/pricing' },
    { name: 'Downloads', path: '/downloads' },
    { name: 'Help', path: '/help' },
  ];

  return (
    <>
      {/* ── Scroll Progress Bar (GPU-accelerated) ────────── */}
      <div className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-white/[0.04]" aria-hidden="true">
        <div
          ref={progressRef}
          className="h-full w-full origin-left bg-gradient-to-r from-orchid via-twilight to-orchid will-change-transform"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* ── Main Navbar ─────────────────────────────────────── */}
      <nav
        className={`fixed top-[2px] left-0 right-0 z-50 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isHidden ? '-translate-y-full' : 'translate-y-0'
        } ${
          isScrolled
            ? 'bg-midnight/70 backdrop-blur-[40px] saturate-150 py-4 shadow-[0_1px_0_rgba(255,255,255,0.04)]'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6">
          {/* Logo */}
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

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-1 bg-white/[0.03] p-1 border border-white/[0.05] rounded-full">
            {links.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative px-5 py-2 text-sm font-medium transition-all duration-500 rounded-full ${
                  isActive(link.path)
                    ? 'text-midnight bg-white shadow-[0_2px_10px_rgba(255,255,255,0.15)]'
                    : 'text-white/60 hover:text-white hover:bg-white/[0.08]'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Desktop Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="hidden md:flex w-9 h-9 border border-white/10 rounded-full items-center justify-center text-white/60 hover:text-white hover:bg-white/10 transition-all duration-300 ml-4"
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

        {/* Mobile Menu Dropdown */}
        <div
          className={`absolute top-full left-0 right-0 mx-4 mt-2 overflow-hidden transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
            isMobileMenuOpen
              ? 'max-h-[560px] opacity-100 pointer-events-auto'
              : 'max-h-0 opacity-0 pointer-events-none'
          }`}
        >
          <div className="bg-midnight/95 backdrop-blur-[48px] border border-white/[0.08] rounded-3xl p-3 flex flex-col gap-1 shadow-[0_24px_64px_rgba(0,0,0,0.6)]">
            {/* Branded header row */}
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
            {/* Theme toggle in mobile menu */}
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
