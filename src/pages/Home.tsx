import React from 'react';
import { Hero } from '../components/Hero';
import { Security } from '../components/Security';
import { LoveLock } from '../components/LoveLock';
import { BentoGrid, BentoGridItem } from '../components/ui/BentoGrid';
import { Section } from '../components/ui/Section';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

/* ── BentoGrid Mockup Headers ─────────────────────────────── */

const SvgIcon = ({ src }: { src: string }) => (
  <img src={src} alt="" className="w-5 h-5" style={{ filter: 'brightness(0) invert(1)' }} />
);

/* 1. Cycle Day Dashboard */
const CycleDayHeader = () => (
  <div className="h-full w-full bg-gradient-to-br from-midnight to-midnight-light p-4 flex items-center gap-4 overflow-hidden">
    <div className="relative w-28 h-28 flex-shrink-0">
      <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
        <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="8" />
        <circle cx="50" cy="50" r="42" fill="none" stroke="#f59e0b" strokeWidth="8" strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 42 * 0.8} ${2 * Math.PI * 42 * 0.2}`}
          className="drop-shadow-[0_0_8px_rgba(245,158,11,0.5)]" />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-[8px] uppercase tracking-widest text-amber-400 font-semibold">Cycle Day</span>
        <span className="text-3xl font-bold text-white leading-none">24</span>
        <span className="text-[7px] text-white/40 mt-0.5 bg-white/[0.06] px-2 py-0.5 rounded-full">Luteal Phase</span>
      </div>
    </div>
    <div className="flex-1 space-y-2 min-w-0">
      <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-2.5">
        <span className="text-[7px] uppercase tracking-wider text-orchid/80">Next Period</span>
        <div className="flex items-baseline gap-1">
          <span className="text-lg font-bold text-white">12</span>
          <span className="text-[9px] text-white/40">days</span>
        </div>
      </div>
      <div className="bg-white/[0.04] border border-white/[0.06] rounded-xl p-2.5">
        <span className="text-[7px] uppercase tracking-wider text-white/50">Today's Status</span>
        <div className="flex gap-4 mt-0.5">
          <div><span className="text-[7px] text-white/30">Mood</span><p className="text-[10px] font-semibold text-white">Happy</p></div>
          <div><span className="text-[7px] text-white/30">Symptoms</span><p className="text-[10px] font-semibold text-white">2</p></div>
        </div>
      </div>
    </div>
  </div>
);

/* 2. Energy Flow Chart */
const EnergyFlowHeader = () => (
  <div className="h-full w-full bg-gradient-to-br from-amber-900/20 via-midnight to-emerald-900/10 p-4 overflow-hidden flex flex-col">
    <div className="flex items-center justify-between mb-2">
      <div>
        <h4 className="text-[10px] font-semibold text-white/90">Energy Flow</h4>
        <p className="text-[8px] text-white/40">Vitality patterns recently</p>
      </div>
      <div className="w-6 h-6 rounded-lg bg-amber-500/20 flex items-center justify-center">
        <img src="/svg/lightning.svg" alt="" className="w-3 h-3" style={{ filter: 'brightness(0) invert(1)' }} />
      </div>
    </div>
    <div className="flex-1 flex items-end relative">
      <svg viewBox="0 0 200 60" className="w-full h-full" preserveAspectRatio="none">
        <defs>
          <linearGradient id="energyGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d="M0,45 Q15,50 30,38 T60,20 T90,15 T120,25 T150,12 T180,22 T200,30" fill="none" stroke="#f59e0b" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M0,45 Q15,50 30,38 T60,20 T90,15 T120,25 T150,12 T180,22 T200,30 V60 H0 Z" fill="url(#energyGrad)" />
        {([0,30,60,90,120,150,180,200] as number[]).map((x, i) => {
          const ys = [45,38,20,15,25,12,22,30];
          return <circle key={i} cx={x} cy={ys[i]} r="2.5" fill="#0a0a0f" stroke="#f59e0b" strokeWidth="1.5" />;
        })}
      </svg>
    </div>
    <div className="flex gap-2 mt-2">
      <div className="flex-1 bg-amber-600/20 border border-amber-500/30 rounded-lg p-1.5">
        <span className="text-[6px] uppercase tracking-wider text-amber-400/80">Avg Level</span>
        <p className="text-[10px] font-bold text-white">Medium</p>
      </div>
      <div className="flex-1 bg-emerald-600/20 border border-emerald-500/30 rounded-lg p-1.5">
        <span className="text-[6px] uppercase tracking-wider text-emerald-400/80">Record Streak</span>
        <p className="text-[10px] font-bold text-white">11d</p>
      </div>
    </div>
  </div>
);

/* 3. Care Guide */
const CareGuideHeader = () => (
  <div className="h-full w-full bg-gradient-to-br from-orchid/5 via-midnight to-midnight-light p-4 overflow-hidden flex flex-col">
    <div className="flex gap-2 mb-3">
      <div className="px-2.5 py-1 rounded-full bg-orchid/20 border border-orchid/30 text-[8px] font-medium text-orchid flex items-center gap-1">
        <span>♡</span> Care Guide
      </div>
      <div className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-[8px] font-medium text-white/40">
        🎁 Gift Ideas
      </div>
    </div>
    <div className="flex-1 bg-white/[0.03] border border-white/[0.06] rounded-xl p-3 space-y-2.5 overflow-hidden">
      <div className="flex items-center gap-1.5">
        <span className="text-[10px]">💗</span>
        <span className="text-[10px] font-semibold text-white/90">How to Support Your Partner</span>
      </div>
      <div>
        <p className="text-[8px] font-semibold text-white/80">💤 Supporting Sleep Struggles</p>
        <p className="text-[7px] text-white/40 leading-relaxed line-clamp-2">Offer to create a relaxing bedtime routine together, such as reading a book...</p>
      </div>
      <div>
        <p className="text-[8px] font-semibold text-white/80">🌟 Managing Energy Dips</p>
        <p className="text-[7px] text-white/40 leading-relaxed line-clamp-2">Suggest doing activities that bring them joy and help boost their mood...</p>
      </div>
    </div>
  </div>
);

/* 4. Cycle Summary (span 2) */
const CycleSummaryHeader = () => (
  <div className="h-full w-full bg-gradient-to-br from-rose-900/10 via-midnight to-midnight-light p-4 overflow-hidden flex gap-4">
    <div className="flex-1 space-y-3">
      <h4 className="text-[11px] font-bold text-white">Cycle Summary</h4>
      <div className="flex gap-2">
        <div className="flex-1 bg-white/[0.04] border border-orchid/15 rounded-xl p-2.5">
          <span className="text-[7px] text-orchid/70">Average Cycle</span>
          <p className="text-lg font-bold text-orchid">35 <span className="text-[8px] font-normal text-white/40">days</span></p>
        </div>
        <div className="flex-1 bg-white/[0.04] border border-orchid/15 rounded-xl p-2.5">
          <span className="text-[7px] text-orchid/70">Average Period</span>
          <p className="text-lg font-bold text-orchid">5 <span className="text-[8px] font-normal text-white/40">days</span></p>
        </div>
      </div>
      <p className="text-[8px] text-white/30">Last Period Started: January 4, 2026</p>
    </div>
    <div className="flex-1 space-y-2">
      <div className="flex items-baseline justify-between">
        <h4 className="text-[11px] font-bold text-white">Log History</h4>
        <span className="text-[8px] text-white/30">4 entries</span>
      </div>
      <div className="bg-white/[0.03] border border-white/[0.06] rounded-xl overflow-hidden">
        <div className="grid grid-cols-4 gap-0 text-[7px] font-semibold text-orchid/70 px-2.5 py-1.5 border-b border-orchid/10 bg-orchid/[0.03]">
          <span>Date</span><span>Flow</span><span>Moods</span><span>Symptoms</span>
        </div>
        {([
          ['Mar 3', 'Light', 'happy', 'insomnia'],
          ['Jan 18', '—', 'happy', 'heartburn'],
          ['Jan 4', 'Heavy', 'sad', 'cramps'],
        ] as string[][]).map(([d, f, m, s], i) => (
          <div key={i} className="grid grid-cols-4 gap-0 text-[7px] text-white/50 px-2.5 py-1.5 border-b border-white/[0.03] last:border-0">
            <span className="text-orchid/60">{d}</span><span className="text-rose-400/60">{f}</span><span>{m}</span><span>{s}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* 5. Energy Split Donut */
const EnergySplitHeader = () => (
  <div className="h-full w-full bg-gradient-to-br from-amber-900/10 via-midnight to-midnight p-4 flex flex-col overflow-hidden">
    <div className="mb-2">
      <h4 className="text-[10px] font-semibold text-white/90">Energy Split</h4>
      <p className="text-[8px] text-white/40">Proportion of energy levels reported</p>
    </div>
    <div className="flex-1 flex items-center justify-center gap-4">
      <svg viewBox="0 0 80 80" className="w-20 h-20">
        <circle cx="40" cy="40" r="30" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="10" />
        <circle cx="40" cy="40" r="30" fill="none" stroke="#f59e0b" strokeWidth="10" strokeLinecap="round"
          strokeDasharray={`${2 * Math.PI * 30 * 0.5} ${2 * Math.PI * 30 * 0.5}`}
          transform="rotate(-90 40 40)" className="drop-shadow-[0_0_6px_rgba(245,158,11,0.4)]" />
        <circle cx="40" cy="40" r="30" fill="none" stroke="#fbbf24" strokeWidth="10"
          strokeDasharray={`${2 * Math.PI * 30 * 0.3} ${2 * Math.PI * 30 * 0.7}`}
          transform="rotate(90 40 40)" />
        <circle cx="40" cy="40" r="30" fill="none" stroke="#78716c" strokeWidth="10"
          strokeDasharray={`${2 * Math.PI * 30 * 0.2} ${2 * Math.PI * 30 * 0.8}`}
          transform="rotate(198 40 40)" />
      </svg>
      <div className="space-y-1.5">
        {[
          { label: 'High', color: 'bg-amber-500' },
          { label: 'Low', color: 'bg-stone-500' },
          { label: 'Medium', color: 'bg-amber-300' },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div className={`w-2 h-2 rounded-full ${item.color}`} />
            <span className="text-[9px] text-white/70">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  </div>
);

/* 6. QR Security */
const SecurityQRHeader = () => (
  <div className="h-full w-full bg-gradient-to-br from-emerald-900/10 via-midnight to-midnight-light p-3 flex flex-col items-center overflow-hidden">
    <p className="text-[7px] text-white/40 text-center mb-1 leading-relaxed max-w-[85%]">Messages are secured with end-to-end encryption</p>
    <div className="px-2 py-0.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 mb-2">
      <span className="text-[7px] text-emerald-400 font-medium tracking-wider">✓ VERIFIED CONNECTION</span>
    </div>
    <div className="w-16 h-16 bg-white rounded-lg p-1 mb-2">
      <div className="w-full h-full grid grid-cols-7 grid-rows-7 gap-[1px]">
        {Array.from({length: 49}).map((_, i) => (
          <div key={i} className={`rounded-[1px] ${i % 3 === 0 || i % 5 === 0 ? 'bg-midnight' : 'bg-white'}`} />
        ))}
      </div>
    </div>
    <div className="grid grid-cols-3 gap-1 w-full max-w-[90%]">
      {['61357','28290','06455','51336','05204','26401'].map((n, i) => (
        <div key={i} className="bg-white/[0.03] border border-orchid/15 rounded-md py-0.5 text-center">
          <span className="text-[7px] font-mono text-white/60">{n}</span>
        </div>
      ))}
    </div>
  </div>
);

/* 7. Party Games (span 2) */
const PartyGamesHeader = () => {
  const games = [
    { name: 'Never Have I Ever', desc: 'Confess & discover — the classic party game.', emoji: '🖐️' },
    { name: 'Two Truths & a Lie', desc: 'Can your partner spot the lie?', emoji: '💬' },
    { name: 'Rapid Fire', desc: 'Answer as fast as you can — no overthinking!', emoji: '⚡' },
    { name: 'Finish the Lyrics', desc: 'Complete the song lyric your partner started.', emoji: '🎵' },
  ];
  return (
    <div className="h-full w-full bg-gradient-to-br from-violet-900/10 via-midnight to-midnight-light p-3 overflow-hidden flex flex-col">
      <div className="flex gap-1.5 mb-2">
        {['Classic', 'Couple', 'Brain', 'Party'].map((tab, i) => (
          <div key={tab} className={`px-2.5 py-1 rounded-full text-[8px] font-medium ${i === 3 ? 'bg-orchid/20 text-orchid border border-orchid/30' : 'bg-white/[0.03] text-white/40 border border-white/[0.05]'}`}>
            {tab}
          </div>
        ))}
      </div>
      <div className="text-[7px] text-white/40 mb-1.5 flex items-center gap-1">
        <span>🎉</span> PARTY GAMES · 4/4 LIVE
      </div>
      <div className="flex-1 space-y-1.5 overflow-hidden">
        {games.map((game, i) => (
          <div key={i} className="flex items-center gap-2.5 bg-white/[0.03] border border-white/[0.04] rounded-xl px-2.5 py-2">
            <div className="w-7 h-7 bg-white/[0.06] border border-white/[0.08] rounded-lg flex items-center justify-center text-[12px] flex-shrink-0">
              {game.emoji}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-[9px] font-semibold text-white/90 truncate">{game.name}</p>
              <p className="text-[7px] text-white/40 truncate">{game.desc}</p>
            </div>
            <div className="w-5 h-5 rounded-full bg-white/[0.05] border border-white/[0.08] flex items-center justify-center flex-shrink-0">
              <span className="text-[8px] text-orchid">▶</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const features = [
  {
    icon: <SvgIcon src="/svg/heart-sync.svg" />,
    title: 'Real-Time Sync',
    desc: 'Live cycle dashboard with daily status, mood tracking, and countdown to your next period.',
    header: <CycleDayHeader />,
  },
  {
    icon: <SvgIcon src="/svg/brain.svg" />,
    title: 'Predictive Intel',
    desc: 'Advanced AI forecasting for emotional shifts, energy levels, and biometric patterns.',
    header: <EnergyFlowHeader />,
  },
  {
    icon: <SvgIcon src="/svg/star.svg" />,
    title: 'Smart Care',
    desc: 'Personalized partner care guides and gift suggestions generated for mutual well-being.',
    header: <CareGuideHeader />,
  },
  {
    icon: <SvgIcon src="/svg/lightning.svg" />,
    title: 'Cycle Digests',
    desc: 'Comprehensive cycle summaries with log history, averages, and trend analysis.',
    header: <CycleSummaryHeader />,
    span: 2,
  },
  {
    icon: <SvgIcon src="/svg/eye-off-svgrepo-com.svg" />,
    title: 'Health Insights',
    desc: 'Clinical-grade energy analytics with split breakdowns and vitality tracking.',
    header: <EnergySplitHeader />,
  },
  {
    icon: <SvgIcon src="/svg/lock-alt-svgrepo-com.svg" />,
    title: 'Zero-Knowledge Privacy',
    desc: 'End-to-end encrypted connections with QR verification and safety numbers.',
    header: <SecurityQRHeader />,
  },
  {
    icon: <SvgIcon src="/svg/message-circle-svgrepo-com.svg" />,
    title: 'Empathy Engine',
    desc: 'Fun couple games and bonding activities — from party games to brain teasers.',
    header: <PartyGamesHeader />,
    span: 2,
  },
];

export const Home = () => {
  useGSAP(() => {
    const ta = 'play reverse play reverse';

    // 1. BentoGrid Staggered Fade Up
    gsap.fromTo('.bento-item', 
      { y: 80, autoAlpha: 0, scale: 0.95 },
      {
        scrollTrigger: { trigger: '.bento-grid', start: 'top 85%', toggleActions: ta },
        y: 0, autoAlpha: 1, scale: 1,
        stagger: 0.15, duration: 1.4, ease: 'expo.out',
      }
    );

    // 2. Headings and Text Reveals
    gsap.utils.toArray<HTMLElement>('.reveal-text').forEach((el) => {
      gsap.fromTo(el,
        { y: 40, autoAlpha: 0 },
        {
          scrollTrigger: { trigger: el, start: 'top 90%', toggleActions: ta },
          y: 0, autoAlpha: 1, duration: 1.2, ease: 'power3.out',
        }
      );
    });

    // 3. Simple fade ups (buttons, etc)
    gsap.utils.toArray<HTMLElement>('.reveal-fade').forEach((el) => {
      gsap.fromTo(el,
        { autoAlpha: 0, y: 20 },
        {
          scrollTrigger: { trigger: el, start: 'top 95%', toggleActions: ta },
          autoAlpha: 1, y: 0, duration: 1, ease: 'power2.out',
        }
      );
    });

    // 4. Pricing Card pop
    gsap.fromTo('.reveal-pricing',
      { y: 30, autoAlpha: 0 },
      {
        scrollTrigger: { trigger: '.reveal-pricing', start: 'top 98%', toggleActions: ta },
        y: 0, autoAlpha: 1, duration: 0.8, ease: 'power3.out',
      }
    );

  });

  return (
    <div className="home-container bg-midnight min-h-screen">
      <Hero />
      
      <Section className="py-32 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-midnight via-midnight to-midnight -z-10" />
        <div className="text-center mb-20 max-w-3xl mx-auto px-6">
          <h2 className="reveal-text text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight text-white leading-tight">
            Intelligent Features. <br />
            <span className="text-white/40">Beautifully Executed.</span>
          </h2>
          <p className="reveal-text text-lg md:text-xl text-white/50 font-light tracking-wide leading-relaxed">
            Powered by our advanced AI engine, every interaction is designed to bridge the gap between biological data and human empathy.
          </p>
        </div>
        
        <BentoGrid className="px-6 mb-20">
          {features.map((item, i) => {
            const isPrivacyCard = i === 5; // Zero-Knowledge Privacy card
            return (
              <BentoGridItem
                key={i}
                title={item.title}
                description={item.desc}
                header={item.header}
                icon={item.icon}
                className={(item as any).span === 2 ? "md:col-span-2" : "md:col-span-1"}
                style={isPrivacyCard ? { borderColor: 'rgba(16, 185, 129, 0.2)' } : {}}
              />
            );
          })}
        </BentoGrid>

        <div className="text-center reveal-fade">
          <Link to="/features">
            <Button variant="outline" size="lg" className="rounded-full px-8">
              Explore All Features
            </Button>
          </Link>
        </div>
      </Section>

      <LoveLock />

      <div className="py-24 bg-midnight">
        <Security />
      </div>

      <Section className="bg-midnight py-32 border-t border-white/[0.05]">
        <div className="text-center mb-20 max-w-3xl mx-auto px-6">
          <h2 className="reveal-text text-5xl md:text-6xl font-display font-bold mb-6 tracking-tight text-white leading-tight">
            Simple Pricing. <br />
            <span className="text-white/40">Infinite Value.</span>
          </h2>
          <p className="reveal-text text-lg md:text-xl text-white/50 font-light tracking-wide leading-relaxed">
            Start your journey together for free, and unlock profound insights when you're ready.
          </p>
        </div>

        <div className="flex justify-center items-center px-6 max-w-lg mx-auto perspective-1000">
           {/* Early Access Plan */}
           <div className="reveal-pricing bg-midnight-light/50 backdrop-blur-3xl border border-white/[0.12] p-10 rounded-[40px] w-full hover:border-orchid/50 transition-all duration-700 relative overflow-hidden shadow-[0_24px_64px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.15)] flex flex-col justify-between group hover:-translate-y-2">
              <div className="absolute inset-0 bg-gradient-to-br from-orchid/10 to-transparent opacity-50 pointer-events-none" />
              <div className="absolute top-0 right-8 bg-orchid/20 border border-orchid/30 text-orchid text-[10px] uppercase tracking-widest font-bold px-4 py-1.5 rounded-b-xl z-20 backdrop-blur-md">Early Access</div>
              
              <div className="relative z-10">
                <h3 className="text-2xl font-semibold mb-2 text-white tracking-wide">Early Access</h3>
                <div className="text-5xl font-display font-bold mb-6 text-white">$0<span className="text-lg text-white/40 font-normal">/forever</span></div>
                <p className="text-white/60 mb-8 leading-relaxed font-light">Enjoy full access to all Twilight Garden features completely free during our early release period.</p>
                <ul className="space-y-4 mb-10 text-white/80 text-sm">
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-orchid shadow-[0_0_10px_rgba(224,86,253,0.5)]" /> Everything unlocked (Free for now)</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-orchid shadow-[0_0_10px_rgba(224,86,253,0.5)]" /> Shared cycle calendar</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-orchid shadow-[0_0_10px_rgba(224,86,253,0.5)]" /> Predictive AI forecasting</li>
                  <li className="flex items-center gap-3"><div className="w-1.5 h-1.5 rounded-full bg-orchid shadow-[0_0_10px_rgba(224,86,253,0.5)]" /> Unlimited encrypted history</li>
                </ul>
              </div>
              <Link to="/pricing" className="relative z-10">
                <Button className="w-full shadow-[0_0_20px_rgba(224,86,253,0.3)]">Get Started Free</Button>
              </Link>
           </div>
        </div>
      </Section>
    </div>
  );
};
