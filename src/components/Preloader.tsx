import React, { useEffect, useState, useRef } from 'react';
import gsap from 'gsap';

export const Preloader = ({ onComplete }: { onComplete: () => void }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [progress, setProgress] = useState(0);

  // Particle system on canvas
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: { x: number; y: number; vx: number; vy: number; r: number; alpha: number; color: string }[] = [];
    const colors = ['rgba(224,86,253,', 'rgba(186,85,211,', 'rgba(138,43,226,', 'rgba(255,255,255,'];

    for (let i = 0; i < 60; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.4,
        vy: (Math.random() - 0.5) * 0.4,
        r: Math.random() * 2 + 0.5,
        alpha: Math.random() * 0.5 + 0.1,
        color: colors[Math.floor(Math.random() * colors.length)],
      });
    }

    let animId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `${p.color}${p.alpha})`;
        ctx.fill();
      });

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < 120) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(224,86,253,${0.06 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        }
      }

      animId = requestAnimationFrame(animate);
    };
    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  // Progress + exit animation
  useEffect(() => {
    const tween = gsap.to({ val: 0 }, {
      val: 100,
      duration: 2.4,
      ease: 'power1.inOut',
      onUpdate: function () {
        setProgress(Math.round(this.targets()[0].val));
      },
      onComplete: () => {
        const tl = gsap.timeline({ onComplete });
        tl.to('.preloader-inner', {
          scale: 0.85,
          autoAlpha: 0,
          duration: 0.5,
          ease: 'power3.in',
        })
        .to('.preloader-curtain-top', {
          yPercent: -100,
          duration: 0.8,
          ease: 'power4.inOut',
        }, '-=0.2')
        .to('.preloader-curtain-bottom', {
          yPercent: 100,
          duration: 0.8,
          ease: 'power4.inOut',
        }, '<');
      }
    });

    // Entrance timeline
    const entrance = gsap.timeline({ delay: 0.2 });
    entrance
      .fromTo('.preloader-ring',
        { scale: 0, autoAlpha: 0, rotate: -180 },
        { scale: 1, autoAlpha: 1, rotate: 0, duration: 1, ease: 'elastic.out(1, 0.5)' }
      )
      .fromTo('.preloader-logo-img',
        { scale: 0, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.6, ease: 'back.out(2)' },
        '-=0.6'
      )
      .fromTo('.preloader-title-char',
        { y: 40, autoAlpha: 0, rotateX: -90 },
        { y: 0, autoAlpha: 1, rotateX: 0, stagger: 0.03, duration: 0.6, ease: 'power3.out' },
        '-=0.3'
      )
      .fromTo('.preloader-subtitle',
        { y: 10, autoAlpha: 0 },
        { y: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.out' },
        '-=0.2'
      )
      .fromTo('.preloader-progress-wrap',
        { scaleX: 0, autoAlpha: 0 },
        { scaleX: 1, autoAlpha: 1, duration: 0.5, ease: 'power3.out' },
        '-=0.3'
      );

    // Spinning ring
    gsap.to('.preloader-ring', {
      rotate: 360,
      duration: 8,
      repeat: -1,
      ease: 'none',
    });

    // Orbiting dots
    gsap.to('.orbit-dot-group', {
      rotation: 360,
      transformOrigin: '64px 64px',
      duration: 3,
      repeat: -1,
      ease: 'none',
    });

    return () => {
      tween.kill();
      entrance.kill();
    };
  }, [onComplete]);

  const titleChars = 'Twilight Garden'.split('');

  return (
    <div ref={containerRef} className="fixed inset-0 z-[100]">
      {/* Split curtain background */}
      <div className="preloader-curtain-top absolute top-0 left-0 right-0 h-1/2 bg-[#0a0a12]" />
      <div className="preloader-curtain-bottom absolute bottom-0 left-0 right-0 h-1/2 bg-[#0a0a12]" />

      {/* Particle canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-[1]" />

      {/* Content */}
      <div className="preloader-inner absolute inset-0 z-[2] flex items-center justify-center">
        <div className="flex flex-col items-center gap-10">

          {/* Logo with orbiting ring */}
          <div className="relative w-32 h-32 flex items-center justify-center">
            {/* Orbiting ring */}
            <div className="preloader-ring absolute inset-0">
              <svg viewBox="0 0 128 128" className="w-full h-full">
                <defs>
                  <linearGradient id="ring-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="rgba(224,86,253,0.8)" />
                    <stop offset="50%" stopColor="rgba(186,85,211,0.3)" />
                    <stop offset="100%" stopColor="rgba(224,86,253,0)" />
                  </linearGradient>
                </defs>
                <circle
                  cx="64" cy="64" r="58"
                  fill="none"
                  stroke="url(#ring-gradient)"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeDasharray="80 285"
                />
                {/* Orbiting dot */}
                <g className="orbit-dot-group">
                  <circle cx="64" cy="6" r="3" fill="#e056fd" className="orbit-dot">
                    <animate attributeName="opacity" values="1;0.3;1" dur="2s" repeatCount="indefinite" />
                  </circle>
                </g>
              </svg>
            </div>

            {/* Glow behind logo */}
            <div className="absolute w-20 h-20 rounded-full bg-orchid/20 blur-[30px] animate-pulse" />

            {/* Logo image */}
            <img
              src="/twilight.png"
              alt="Twilight Garden"
              className="preloader-logo-img relative z-10 w-16 h-16 object-contain drop-shadow-[0_0_20px_rgba(224,86,253,0.6)]"
            />
          </div>

          {/* Title with character-by-character reveal */}
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-display font-bold tracking-tight text-white flex items-center justify-center overflow-hidden" style={{ perspective: '600px' }}>
              {titleChars.map((char, i) => (
                <span key={i} className="preloader-title-char inline-block" style={{ transformOrigin: 'center bottom' }}>
                  {char === ' ' ? '\u00A0' : char}
                </span>
              ))}
            </h1>
            <p className="preloader-subtitle text-white/25 text-xs font-light tracking-[0.25em] uppercase mt-3">
              Introducing Twilight Garden
            </p>
          </div>

          {/* Progress bar */}
          <div className="preloader-progress-wrap w-56 md:w-72 origin-center">
            <div className="relative h-[2px] bg-white/[0.06] rounded-full overflow-hidden">
              {/* Progress fill */}
              <div
                className="absolute inset-y-0 left-0 rounded-full transition-none"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(90deg, #e056fd, #c44eff, #e056fd)',
                  boxShadow: '0 0 12px rgba(224,86,253,0.5)',
                }}
              />
            </div>
            {/* Counter */}
            <div className="flex items-center justify-between mt-3">
              <span className="text-white/15 text-[9px] font-mono tracking-[0.2em] uppercase">Loading</span>
              <span className="text-white/30 text-[11px] font-mono tabular-nums tracking-wider">{progress}%</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
