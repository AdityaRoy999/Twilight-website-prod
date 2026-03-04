import React, { useEffect, useState, useRef, useMemo } from 'react';
import { Section } from '../components/ui/Section';
import { TextReveal } from '../components/ui/TextReveal';
import { Activity, CheckCircle, AlertTriangle, XCircle, Clock, RefreshCw, Server, Shield, Database, HardDrive, Globe, Cloud, Zap, Search, MessageSquare, Image as ImageIcon, BarChart2, PieChart as PieChartIcon, LineChart as LineChartIcon, LayoutGrid, Wifi } from 'lucide-react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { supabase } from '../lib/supabase';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Legend } from 'recharts';
import { motion } from 'framer-motion';

/* ─── Types ─────────────────────────────────────────── */
interface ServiceCheck {
  id: number;
  service: string;
  status: 'operational' | 'degraded' | 'down';
  latency_ms: number | null;
  status_code: number | null;
  error_message: string | null;
  checked_at: string;
}

interface Incident {
  id: number;
  title: string;
  description: string | null;
  severity: 'minor' | 'major' | 'critical';
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  affected_services: string[];
  created_at: string;
  resolved_at: string | null;
  updated_at: string;
}

/* ─── Service Icons ─────────────────────────────────── */
const SERVICE_ICONS: Record<string, React.ElementType> = {
  'Website': Globe,
  'Supabase Auth': Shield,
  'Supabase Database': Database,
  'Supabase Storage': HardDrive,
  'Cloudflare Proxy': Cloud,
  'Desktop Updates': Server,
  'AI Engine': Zap
};

const SERVICE_COLORS: Record<string, { text: string; bg: string; border: string; hex: string }> = {
  'Website': { text: 'text-orchid', bg: 'bg-orchid/8', border: 'border-orchid/15', hex: '#ca78e3' },
  'Supabase Auth': { text: 'text-emerald-glow', bg: 'bg-emerald-glow/8', border: 'border-emerald-glow/15', hex: '#00dc82' },
  'Supabase Database': { text: 'text-cyan-400', bg: 'bg-cyan-400/8', border: 'border-cyan-400/15', hex: '#22d3ee' },
  'Supabase Storage': { text: 'text-amber-400', bg: 'bg-amber-400/8', border: 'border-amber-400/15', hex: '#fbbf24' },
  'Cloudflare Proxy': { text: 'text-orange-400', bg: 'bg-orange-400/8', border: 'border-orange-400/15', hex: '#fb923c' },
  'Desktop Updates': { text: 'text-violet-400', bg: 'bg-violet-400/8', border: 'border-violet-400/15', hex: '#a78bfa' },
  'AI Engine': { text: 'text-fuchsia-400', bg: 'bg-fuchsia-400/8', border: 'border-fuchsia-400/15', hex: '#e879f9' },
};

const DEFAULT_SERVICES = [
  'Website', 'Supabase Auth', 'Supabase Database', 'Supabase Storage', 
  'Cloudflare Proxy', 'Desktop Updates', 'AI Engine'
];

/* ─── Helpers ───────────────────────────────────────── */
function timeAgo(dateStr: string): string {
  const diff = Date.now() - new Date(dateStr).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
}

function statusColor(s: string) {
  if (s === 'operational') return 'text-emerald-400';
  if (s === 'degraded') return 'text-amber-400';
  return 'text-red-400';
}

function statusBg(s: string) {
  if (s === 'operational') return 'bg-emerald-400';
  if (s === 'degraded') return 'bg-amber-400';
  return 'bg-red-400';
}

function statusIcon(s: string) {
  if (s === 'operational') return CheckCircle;
  if (s === 'degraded') return AlertTriangle;
  return XCircle;
}

function severityColor(s: string) {
  if (s === 'critical') return 'bg-red-500/10 text-red-400 border-red-500/20';
  if (s === 'major') return 'bg-amber-500/10 text-amber-400 border-amber-500/20';
  return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
}

/* ─── Component ─────────────────────────────────────── */
export const Status = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const chartContainerRef = useRef<HTMLDivElement>(null);
  
  const [latestChecks, setLatestChecks] = useState<Record<string, ServiceCheck>>({});
  const [history, setHistory] = useState<ServiceCheck[]>([]);
  const [incidents, setIncidents] = useState<Incident[]>([]);
  const [loading, setLoading] = useState(true);
  const [lastUpdated, setLastUpdated] = useState<string | null>(null);
  const [isRefreshing, setIsRefreshing] = useState(false);
  
  const [activeTab, setActiveTab] = useState<'cards' | 'line' | 'bar' | 'pie'>('cards');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);


  /* ─── Fetch Data ──────────────────────────────────── */
  const fetchData = async (triggerNewCheck = false) => {
    setIsRefreshing(true);

    if (triggerNewCheck) {
      try {
        await supabase.functions.invoke('health-check');
        await new Promise(r => setTimeout(r, 800));
      } catch (e) {
        console.warn('Failed to trigger health check:', e);
      }
    }

    const { data: allChecks } = await supabase
      .from('service_checks')
      .select('*')
      .order('checked_at', { ascending: false })
      .limit(1000);

    if (allChecks && allChecks.length > 0) {
      const latest: Record<string, ServiceCheck> = {};
      for (const check of allChecks) {
        if (!latest[check.service]) {
          latest[check.service] = check as ServiceCheck;
        }
      }
      setLatestChecks(latest);
      setHistory(allChecks as ServiceCheck[]);
      setLastUpdated(allChecks[0].checked_at);
    }

    const { data: incidentData } = await supabase
      .from('incidents')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(20);

    if (incidentData) {
      setIncidents(incidentData as Incident[]);
    }

    setLoading(false);
    setIsRefreshing(false);
  };

  useEffect(() => {
    fetchData();

    const channel = supabase
      .channel('status-realtime')
      .on('postgres_changes', { event: 'INSERT', schema: 'public', table: 'service_checks' }, (payload) => {
        const newCheck = payload.new as ServiceCheck;
        setLatestChecks(prev => ({ ...prev, [newCheck.service]: newCheck }));
        setHistory(prev => [newCheck, ...prev].slice(0, 1000));
        setLastUpdated(newCheck.checked_at);
      })
      .on('postgres_changes', { event: '*', schema: 'public', table: 'incidents' }, () => {
        supabase.from('incidents').select('*').order('created_at', { ascending: false }).limit(20).then(({ data }) => {
          if (data) setIncidents(data as Incident[]);
        });
      })
      .subscribe();

    return () => { supabase.removeChannel(channel); };
  }, []);

  // Main entrance animations (Status Header & Sections)
  useGSAP(() => {
    if (loading) return;
    
    gsap.fromTo('.status-header > *',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.08, duration: 1, ease: 'power3.out' }
    );
    
    gsap.fromTo('.status-section',
      { y: 30, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, duration: 1, stagger: 0.1, ease: 'power3.out',
        scrollTrigger: { 
          trigger: '.status-section', 
          start: 'top 95%', 
          once: true 
        } 
      }
    );
  }, { scope: containerRef, dependencies: [loading] });

  // Animate tab changes
  useGSAP(() => {
    if (chartContainerRef.current && !loading) {
      gsap.fromTo(chartContainerRef.current.children,
        { opacity: 0, y: 15 },
        { opacity: 1, y: 0, duration: 0.4, stagger: 0.05, ease: 'power2.out' }
      );
    }
  }, { dependencies: [activeTab, loading] });

  /* ─── Derived State ───────────────────────────────── */
  const overallStatus = useMemo(() => {
    const checks = Object.values(latestChecks) as ServiceCheck[];
    if (checks.length === 0) return 'operational';
    if (checks.some(c => c.status === 'down')) return 'down';
    if (checks.some(c => c.status === 'degraded')) return 'degraded';
    return 'operational';
  }, [latestChecks]);

  const overallLabel = overallStatus === 'operational' ? 'All Systems Operational' : overallStatus === 'degraded' ? 'Partial Degradation' : 'Major Outage Detected';

  // Uptime percentage per service
  const uptimePercent = useMemo(() => {
    const result: Record<string, string> = {};
    for (const svc of DEFAULT_SERVICES) {
      const svcHistory = history.filter(h => h.service === svc);
      if (svcHistory.length === 0) { result[svc] = '—'; continue; }
      const operational = svcHistory.filter(h => h.status === 'operational').length;
      result[svc] = ((operational / svcHistory.length) * 100).toFixed(2) + '%';
    }
    return result;
  }, [history]);

  // Max 6 blocks for the "Recent checks" mini-bar in cards, strictly right-to-left
  const recentSixBlocks = useMemo(() => {
    const bars: Record<string, { status: string; date: string; latency: number | null }[]> = {};
    for (const svc of DEFAULT_SERVICES) {
      const svcHistory = history.filter(h => h.service === svc).slice(0, 6);
      bars[svc] = svcHistory.map(h => ({ status: h.status, date: h.checked_at, latency: h.latency_ms })).reverse();
    }
    return bars;
  }, [history]);

  // Overall uptime history for the bottom summary (90 bars)
  const uptimeBars90 = useMemo(() => {
    const bars: Record<string, { status: string; date: string }[]> = {};
    for (const svc of DEFAULT_SERVICES) {
      const svcHistory = history.filter(h => h.service === svc).slice(0, 90);
      bars[svc] = svcHistory.map(h => ({ status: h.status, date: h.checked_at })).reverse();
    }
    return bars;
  }, [history]);

  // Average Latency
  const averageLatency = useMemo(() => {
    const checks = Object.values(latestChecks) as ServiceCheck[];
    const valid = checks.filter(c => c.latency_ms !== null);
    if (valid.length === 0) return 0;
    return Math.round(valid.reduce((acc, c) => acc + (c.latency_ms || 0), 0) / valid.length);
  }, [latestChecks]);

  /* ─── Chart Data Prepping ───────────────────────── */
  // 1. Time Series Data (Line Chart)
  const lineChartData = useMemo(() => {
    // get unique timestamps, sorted ascending
    const uniqueDates = Array.from(new Set(history.map(h => new Date(h.checked_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})))).slice(0, 20).reverse();
    return uniqueDates.map(timeStr => {
      const point: any = { time: timeStr };
      // find average latency for that minute/time string
      DEFAULT_SERVICES.forEach(svc => {
        const matches = history.filter(h => h.service === svc && new Date(h.checked_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) === timeStr);
        if (matches.length > 0) point[svc] = matches[0].latency_ms || 0;
      });
      return point;
    });
  }, [history]);

  // 2. Bar Chart Data (Latest Latencies Comparison)
  const barChartData = useMemo(() => {
    return DEFAULT_SERVICES.map(svc => ({
      name: svc.replace('Supabase ', 'Sup. ').replace(' API', ''),
      latency: latestChecks[svc]?.latency_ms || 0
    })).sort((a,b) => b.latency - a.latency);
  }, [latestChecks]);

  // 3. Pie Chart Data (Status Distribution - across all history)
  const pieChartData = useMemo(() => {
    let op = 0; let deg = 0; let down = 0;
    history.forEach(h => {
      if(h.status === 'operational') op++;
      else if(h.status === 'degraded') deg++;
      else down++;
    });
    return [
      { name: 'Operational', value: op, color: '#34d399' },
      { name: 'Degraded', value: deg, color: '#fbbf24' },
      { name: 'Down', value: down, color: '#f87171' }
    ].filter(d => d.value > 0);
  }, [history]);

  const activeIncidents = incidents.filter(i => i.status !== 'resolved');
  const resolvedIncidents = incidents.filter(i => i.status === 'resolved');

  if (loading) {
    return (
      <div className="pt-32 pb-20 bg-midnight min-h-screen flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <RefreshCw size={32} className="text-orchid animate-spin" />
          <p className="text-white/40 text-sm font-light">Loading system status...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-midnight min-h-screen relative overflow-hidden" ref={containerRef}>
      <div className={`absolute top-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[500px] ${
        overallStatus === 'operational' ? 'bg-emerald-glow/4' : overallStatus === 'degraded' ? 'bg-amber-400/4' : 'bg-red-500/4'
      } rounded-full blur-[140px] pointer-events-none transition-colors duration-1000`} />

      <Section className="relative z-10">
        <div className="text-center mb-16 status-header max-w-4xl mx-auto px-6">
          <div className={`inline-flex items-center gap-2.5 px-5 py-2 rounded-full border mb-8 backdrop-blur-md ${
            overallStatus === 'operational'
              ? 'bg-emerald-glow/5 border-emerald-glow/15'
              : overallStatus === 'degraded'
              ? 'bg-amber-400/5 border-amber-400/15'
              : 'bg-red-500/5 border-red-500/15'
          }`}>
            <span className={`w-2 h-2 rounded-full ${statusBg(overallStatus)} animate-pulse`} />
            <span className={`text-xs font-medium font-mono uppercase tracking-[0.15em] ${statusColor(overallStatus)}`}>
              {overallLabel}
            </span>
          </div>

          <h1 className="text-5xl md:text-[72px] font-display font-bold mb-6 tracking-tight text-white leading-[1.05]">
            <TextReveal text="System Status" className="justify-center" />
          </h1>
          <p className="text-lg md:text-xl text-white/40 font-light tracking-wide leading-relaxed max-w-2xl mx-auto mb-3">
            Real-time monitoring of Twilight Garden services. Unbiased and transparent uptime.
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 bg-orchid/5 border border-orchid/10 rounded-xl text-xs text-white/50 font-light mb-8">
            <Wifi size={14} className="text-orchid" />
            <span>Note: Displayed latency is measured from our edge servers. Real-world latency may depend upon your network.</span>
          </div>

          <div className="flex items-center justify-center gap-4">
            {lastUpdated && (
              <span className="text-xs text-white/30 font-mono flex items-center gap-1.5">
                <Clock size={11} />
                Last check {timeAgo(lastUpdated)}
              </span>
            )}
            <button
              onClick={() => fetchData(true)}
              disabled={isRefreshing}
              className="text-xs text-white/40 hover:text-white/80 transition-colors flex items-center gap-1.5 disabled:opacity-40 bg-white/5 px-3 py-1.5 rounded-md border border-white/10"
            >
              <RefreshCw size={11} className={isRefreshing ? 'animate-spin text-orchid' : ''} />
              {isRefreshing ? 'Checking...' : 'Refresh Services'}
            </button>
          </div>
        </div>

        {activeIncidents.length > 0 && (
          <div className="max-w-6xl mx-auto mb-16 px-6 status-section">
            <h2 className="text-lg font-display font-semibold text-white/80 mb-5 flex items-center gap-2">
              <AlertTriangle size={18} className="text-amber-400" />
              Active Incidents
            </h2>
            <div className="space-y-4">
              {activeIncidents.map(incident => (
                <div key={incident.id} className="glass-card rounded-2xl p-6 border-l-2 border-l-amber-400">
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <div>
                      <h3 className="text-white font-semibold text-base">{incident.title}</h3>
                      {incident.description && (
                        <p className="text-white/40 text-sm mt-1 font-light">{incident.description}</p>
                      )}
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <span className={`px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider border ${severityColor(incident.severity)}`}>
                        {incident.severity}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 text-xs text-white/25">
                    <span className="font-mono">{incident.status.replace('_', ' ')}</span>
                    <span>•</span>
                    <span>{timeAgo(incident.created_at)}</span>
                    {incident.affected_services?.length > 0 && (
                      <>
                        <span>•</span>
                        <span>Affects: {incident.affected_services.join(', ')}</span>
                      </>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Tab Navigation & Average Latency */}
        <div className="max-w-6xl mx-auto px-6 mb-8 status-section flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2 p-1.5 bg-white/5 rounded-full border border-white/10 w-fit">
            {[
              { id: 'cards', icon: LayoutGrid, label: 'Live Status' },
              { id: 'bar', icon: BarChart2, label: 'Latency Comparison' },
              { id: 'line', icon: LineChartIcon, label: 'Time Series' },
              { id: 'pie', icon: PieChartIcon, label: 'Distribution' }
            ].map(tab => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`relative flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
                    isActive ? 'text-white' : 'text-white/40 hover:text-white/80'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="activeTabBadge"
                      className="absolute inset-0 bg-white/10 rounded-full shadow-sm border border-white/5"
                      transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <Icon size={16} />
                    {tab.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-3 px-4 py-2.5 bg-orchid/10 border border-orchid/20 rounded-xl">
            <Activity size={16} className="text-orchid" />
            <span className="text-sm text-white/80 font-medium tracking-wide">
              Average Latency: <span className="font-display font-bold text-white text-base ml-1">{averageLatency}ms</span>
            </span>
          </div>
        </div>

        {/* Tab Content Area */}
        <div className="max-w-6xl mx-auto px-6 mb-20 status-section" ref={chartContainerRef}>
          
          {activeTab === 'cards' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DEFAULT_SERVICES.map((svc) => {
                const check = latestChecks[svc];
                const status = check?.status || 'operational';
                const Icon = SERVICE_ICONS[svc] || Server;
                const colors = SERVICE_COLORS[svc] || SERVICE_COLORS['Website'];
                const StatusIcon = statusIcon(status);
                const blocks = recentSixBlocks[svc] || [];
                const uptime = uptimePercent[svc] || '—';

                return (
                  <div key={svc} className="glass-card rounded-[20px] p-6 group hover:-translate-y-0.5 transition-all duration-500">
                    <div className="flex items-center justify-between mb-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl ${colors.bg} border ${colors.border} flex items-center justify-center group-hover:scale-105 transition-transform duration-500`}>
                          <Icon size={18} className={colors.text} />
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-white/90">{svc}</h3>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <StatusIcon size={11} className={statusColor(status)} />
                            <span className={`text-[11px] font-medium capitalize ${statusColor(status)}`}>{status}</span>
                          </div>
                        </div>
                      </div>
                      <span className={`w-2.5 h-2.5 rounded-full ${statusBg(status)} ${status === 'operational' ? '' : 'animate-pulse'}`} />
                    </div>

                    <div className="grid grid-cols-2 gap-3 mb-5">
                      <div className="bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
                        <span className="text-[10px] text-white/25 font-medium uppercase tracking-wider block mb-1">Latency</span>
                        <span className="text-lg font-display font-bold text-white/80">
                          {check?.latency_ms != null ? `${check.latency_ms}` : '—'}
                          <span className="text-[10px] text-white/25 ml-0.5">ms</span>
                        </span>
                      </div>
                      <div className="bg-white/[0.02] rounded-xl p-3 border border-white/[0.04]">
                        <span className="text-[10px] text-white/25 font-medium uppercase tracking-wider block mb-1">Uptime</span>
                        <span className="text-lg font-display font-bold text-white/80">{uptime}</span>
                      </div>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] text-white/20 font-mono">Recent checks (Max 6)</span>
                        {check && <span className="text-[10px] text-white/15 font-mono">{timeAgo(check.checked_at)}</span>}
                      </div>
                      <div className="flex gap-2 h-6 items-end">
                        {Array.from({ length: 6 }).map((_, i) => {
                          const b = blocks[i];
                          if (!b) return <div key={i} className="flex-1 h-3 rounded bg-white/[0.04]" />;
                          
                          return (
                            <div
                              key={i}
                              title={`Latency: ${b.latency !== null ? b.latency + 'ms' : 'Error'} (${new Date(b.date).toLocaleTimeString()})`}
                              className={`flex-1 rounded transition-colors duration-300 cursor-help hover:opacity-80 ${
                                b.status === 'operational' ? 'bg-emerald-400/60 h-4' :
                                b.status === 'degraded' ? 'bg-amber-400/60 h-5' :
                                'bg-red-400/60 h-6'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {activeTab === 'bar' && (
            <div className="glass-card rounded-[28px] p-6 md:p-8 h-[400px] md:h-[500px]">
              <h2 className="text-lg md:text-xl font-display font-semibold text-white/80 mb-6 uppercase tracking-wider">Latency Comparison</h2>
              <ResponsiveContainer width="100%" height="90%" minWidth={0} minHeight={0}>
                <BarChart data={barChartData} margin={{ top: 20, right: 10, left: -20, bottom: isMobile ? 80 : 60 }}>
                  <defs>
                    {barChartData.map((entry, index) => {
                      const baseColor = SERVICE_COLORS[entry.name === 'Sup. Database' ? 'Supabase Database' : entry.name === 'Sup. Auth' ? 'Supabase Auth' : entry.name === 'Sup. Storage' ? 'Supabase Storage' : entry.name]?.hex || '#ca78e3';
                      return (
                        <linearGradient key={`grad-${index}`} id={`colorUv-${index}`} x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor={baseColor} stopOpacity={1}/>
                          <stop offset="95%" stopColor={baseColor} stopOpacity={0.2}/>
                        </linearGradient>
                      );
                    })}
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis 
                    dataKey="name" 
                    tick={{fill: 'rgba(255,255,255,0.4)', fontSize: isMobile ? 10 : 12}} 
                    angle={-45} 
                    textAnchor="end" 
                    height={isMobile ? 100 : 80} 
                    interval={isMobile ? 1 : 0} 
                    axisLine={false} 
                    tickLine={false} 
                  />
                  <YAxis tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 10}} axisLine={false} tickLine={false} dx={-5} unit="ms" />
                  <RechartsTooltip 
                    cursor={{fill: 'rgba(255,255,255,0.03)'}}
                    contentStyle={{ backgroundColor: '#0F0F15', borderColor: 'rgba(255,255,255,0.08)', borderRadius: '16px', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', border: 'none' }}
                    itemStyle={{ color: '#fff', fontSize: '12px' }}
                  />
                  <Bar dataKey="latency" name="Latency" radius={[4, 4, 0, 0]} barSize={isMobile ? 20 : 40}>
                    {barChartData.map((entry, index) => {
                      const baseColor = SERVICE_COLORS[entry.name === 'Sup. Database' ? 'Supabase Database' : entry.name === 'Sup. Auth' ? 'Supabase Auth' : entry.name === 'Sup. Storage' ? 'Supabase Storage' : entry.name]?.hex || '#ca78e3';
                      return <Cell key={`cell-${index}`} fill={`url(#colorUv-${index})`} stroke="none" />;
                    })}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}

          {activeTab === 'line' && (
            <div className="glass-card rounded-[28px] p-8 h-[500px]">
              <h2 className="text-xl font-display font-semibold text-white/80 mb-6">Network Latency Time Series (Live)</h2>
              <ResponsiveContainer width="100%" height="90%" minWidth={0} minHeight={0}>
                <LineChart data={lineChartData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                  <XAxis dataKey="time" tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} axisLine={false} tickLine={false} dy={10} />
                  <YAxis tick={{fill: 'rgba(255,255,255,0.4)', fontSize: 12}} axisLine={false} tickLine={false} dx={-10} unit="ms" />
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0F0F15', border: 'none', borderRadius: '16px', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#fff', fontSize: '12px' }}
                  />
                  <Legend wrapperStyle={{ paddingTop: '20px', opacity: 0.8, fontSize: '12px' }} />
                  {DEFAULT_SERVICES.slice(0, 5).map((svc) => (
                    <Line key={svc} type="monotone" dataKey={svc} stroke={SERVICE_COLORS[svc]?.hex || '#fff'} strokeWidth={2} dot={false} activeDot={{ r: 4 }} />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}

          {activeTab === 'pie' && (
            <div className="glass-card rounded-[28px] p-8 h-[500px]">
              <h2 className="text-xl font-display font-semibold text-white/80 mb-6">Historical Health Distribution</h2>
              <ResponsiveContainer width="100%" height="90%" minWidth={0} minHeight={0}>
                <PieChart>
                  <Pie
                    data={pieChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={80}
                    outerRadius={140}
                    paddingAngle={3}
                    dataKey="value"
                    stroke="none"
                  >
                    {pieChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <RechartsTooltip 
                    contentStyle={{ backgroundColor: '#0F0F15', border: 'none', borderRadius: '16px', color: '#fff', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}
                    itemStyle={{ color: '#fff', fontSize: '12px' }}
                  />
                  <Legend verticalAlign="bottom" height={36} wrapperStyle={{ opacity: 0.8, fontSize: '14px' }} iconType="circle" />
                </PieChart>
              </ResponsiveContainer>
            </div>
          )}

        </div>

        {/* ── Overall Uptime Summary (Always Visible) ──────────────── */}
        <div className="max-w-6xl mx-auto mb-20 px-6 status-section">
          <div className="glass-card rounded-[28px] p-8 md:p-10">
            <div className="flex items-center gap-3 mb-8">
              <Activity size={20} className="text-orchid" />
              <h2 className="text-xl font-display font-bold text-white/90 tracking-tight">Overall historical uptime (Last 90 Checks)</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-5">
              {DEFAULT_SERVICES.map(svc => {
                const bars = uptimeBars90[svc] || [];
                const uptime = uptimePercent[svc] || '—';
                const check = latestChecks[svc];
                const status = check?.status || 'operational';

                return (
                  <div key={svc} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className={`w-1.5 h-1.5 rounded-full ${statusBg(status)}`} />
                        <span className="text-[13px] text-white/70 font-medium">{svc}</span>
                      </div>
                      <span className="text-xs text-white/30 font-mono">{uptime}</span>
                    </div>
                    <div className="flex gap-[1.5px] h-[8px] items-center">
                      {bars.length === 0 ? (
                        Array.from({ length: 90 }).map((_, i) => (
                          <div key={i} className="flex-1 h-full rounded-[1.5px] bg-white/[0.04]" />
                        ))
                      ) : (
                        bars.map((b, i) => (
                          <div
                            key={i}
                            className={`flex-1 h-full rounded-[1.5px] ${
                              b.status === 'operational' ? 'bg-emerald-400/50' :
                              b.status === 'degraded' ? 'bg-amber-400/50' :
                              'bg-red-400/50'
                            }`}
                          />
                        ))
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* ── Incident History ──────────────────────────── */}
        {resolvedIncidents.length > 0 && (
          <div className="max-w-6xl mx-auto px-6 status-section">
            <h2 className="text-lg font-display font-semibold text-white/60 mb-5 flex items-center gap-2">
              <Clock size={18} className="text-white/30" />
              Past Incidents
            </h2>
            <div className="space-y-3">
              {resolvedIncidents.map(incident => (
                <div key={incident.id} className="glass-card rounded-2xl p-5 opacity-60 hover:opacity-80 transition-opacity">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <CheckCircle size={14} className="text-emerald-400 shrink-0" />
                      <span className="text-sm text-white/70 font-medium">{incident.title}</span>
                    </div>
                    <div className="flex items-center gap-3 text-xs text-white/25 shrink-0">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-mono uppercase tracking-wider border ${severityColor(incident.severity)}`}>
                        {incident.severity}
                      </span>
                      <span className="font-mono">{new Date(incident.created_at).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </Section>
    </div>
  );
};
