import React, { useState, useEffect } from 'react';
import { Section } from '../components/ui/Section';
import { TextReveal } from '../components/ui/TextReveal';
import { Lock, ShieldAlert, Plus, CheckCircle, AlertTriangle, Play, RefreshCw, X, Activity, ChevronDown } from 'lucide-react';
import { createClient } from '@supabase/supabase-js';
import { supabase as publicSupabase } from '../lib/supabase';
import clsx from 'clsx';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { motion, AnimatePresence } from 'framer-motion';

const CustomSelect = ({ 
  value, 
  options, 
  onChange 
}: { 
  value: string; 
  options: { value: string; label: string; color?: string }[]; 
  onChange: (val: string) => void; 
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const selectedOption = options.find(o => o.value === value) || options[0];

  return (
    <div className="relative">
      <button
        type="button"
        onClick={() => setIsOpen(!isOpen)}
        className="w-full flex items-center justify-between bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none transition-colors hover:bg-white/10"
      >
        <span>{selectedOption.label}</span>
        <ChevronDown size={16} className={`text-white/40 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="absolute z-50 top-[calc(100%+8px)] left-0 w-full bg-midnight/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden"
          >
            {options.map(opt => (
              <button
                type="button"
                key={opt.value}
                onClick={() => { onChange(opt.value); setIsOpen(false); }}
                className={clsx(
                  "w-full text-left px-4 py-3 text-sm transition-colors hover:bg-white/10",
                  value === opt.value ? "text-white bg-white/10" : "text-white/60",
                  opt.color
                )}
              >
                {opt.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Create a privileged client for admin inserts (requires service role key)
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseServiceKey = import.meta.env.VITE_SUPABASE_SERVICE_ROLE_KEY;
const adminSupabase = createClient(supabaseUrl, supabaseServiceKey, {
  auth: {
    persistSession: false,
    autoRefreshToken: false,
    detectSessionInUrl: false
  }
});

const DEFAULT_SERVICES = [
  'Website', 'Supabase Auth', 'Supabase Database', 'Supabase Storage', 
  'Cloudflare Proxy', 'Desktop Updates', 'Giphy API', 'Google Search API', 
  'Serper API', 'Gemini API'
];

interface Incident {
  id: number;
  title: string;
  description: string | null;
  severity: 'minor' | 'major' | 'critical';
  status: 'investigating' | 'identified' | 'monitoring' | 'resolved';
  affected_services: string[];
  created_at: string;
}

export const Admin = () => {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  // Incident Form State
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [severity, setSeverity] = useState<'minor' | 'major' | 'critical'>('minor');
  const [incidentStatus, setIncidentStatus] = useState<'investigating' | 'identified' | 'monitoring' | 'resolved'>('investigating');
  const [affectedServices, setAffectedServices] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Active Incidents
  const [activeIncidents, setActiveIncidents] = useState<Incident[]>([]);

  useEffect(() => {
    if (isAuthenticated) {
      fetchActiveIncidents();
      
      const channel = publicSupabase
        .channel('admin-incidents')
        .on('postgres_changes', { event: '*', schema: 'public', table: 'incidents' }, fetchActiveIncidents)
        .subscribe();
        
      return () => { publicSupabase.removeChannel(channel); };
    }
  }, [isAuthenticated]);

  const fetchActiveIncidents = async () => {
    const { data } = await adminSupabase
      .from('incidents')
      .select('*')
      .neq('status', 'resolved')
      .order('created_at', { ascending: false });
    if (data) setActiveIncidents(data as Incident[]);
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === 'TwiL!ghtG@rd3n_2026_xYz9$#') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('Invalid password.');
    }
  };

  const toggleService = (svc: string) => {
    setAffectedServices(prev => 
      prev.includes(svc) ? prev.filter(s => s !== svc) : [...prev, svc]
    );
  };

  const handlePostIncident = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    setIsSubmitting(true);

    const { error: insertError } = await adminSupabase.from('incidents').insert({
      title,
      description,
      severity,
      status: incidentStatus,
      affected_services: affectedServices,
    });

    setIsSubmitting(false);

    if (insertError) {
      alert('Error posting incident: ' + insertError.message);
    } else {
      // Reset form
      setTitle('');
      setDescription('');
      setSeverity('minor');
      setIncidentStatus('investigating');
      setAffectedServices([]);
    }
  };

  const resolveIncident = async (id: number) => {
    await adminSupabase.from('incidents').update({ 
      status: 'resolved', 
      resolved_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }).eq('id', id);
  };

  useGSAP(() => {
    gsap.fromTo('.admin-reveal',
      { y: 20, autoAlpha: 0 },
      { y: 0, autoAlpha: 1, stagger: 0.1, duration: 0.8, ease: 'power3.out' }
    );
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-midnight pt-32 pb-20 flex items-center justify-center px-6">
        <div className="glass-panel max-w-md w-full p-8 md:p-10 rounded-[32px] admin-reveal">
          <div className="w-16 h-16 rounded-2xl bg-orchid/10 border border-orchid/20 flex items-center justify-center mb-6 mx-auto">
            <Lock className="text-orchid" size={28} />
          </div>
          <h1 className="text-2xl font-display font-bold text-center text-white mb-2">Admin Access</h1>
          <p className="text-center text-white/40 text-sm mb-8">Enter the administration password to manage status incidents.</p>
          
          <form onSubmit={handleLogin} className="flex flex-col gap-4">
            <div>
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder:text-white/20 focus:outline-none focus:border-orchid/50 transition-colors"
                autoFocus
              />
              {error && <p className="text-red-400 text-xs mt-2 ml-1">{error}</p>}
            </div>
            <button type="submit" className="w-full btn-primary py-3 rounded-xl mt-2 font-medium">
              Authenticate
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-32 pb-20 bg-midnight min-h-screen relative overflow-hidden">
      <Section className="relative z-10 max-w-5xl mx-auto px-6">
        <div className="mb-12 admin-reveal">
          <h1 className="text-4xl md:text-5xl font-display font-bold text-white mb-4 tracking-tight">
            Incident Command
          </h1>
          <p className="text-white/40 font-light">
            Post and manage real-time status page alerts. Changes represent instantly on the Status page.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Post New Incident */}
          <div className="lg:col-span-3 glass-card rounded-[28px] p-8 admin-reveal">
            <h2 className="text-xl font-display font-semibold text-white/90 mb-6 flex items-center gap-2">
              <ShieldAlert className="text-orchid" size={20} />
              Post New Incident
            </h2>

            <form onSubmit={handlePostIncident} className="flex flex-col gap-5">
              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/40 mb-2 ml-1">Incident Title</label>
                <input
                  required
                  type="text"
                  placeholder="e.g., API Intermittent Timeouts"
                  value={title}
                  onChange={e => setTitle(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orchid/50 transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/40 mb-2 ml-1">Message / Details</label>
                <textarea
                  rows={3}
                  placeholder="Describe the issue being investigated..."
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-orchid/50 transition-colors resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/40 mb-2 ml-1">Severity</label>
                  <CustomSelect
                    value={severity}
                    onChange={(val) => setSeverity(val as any)}
                    options={[
                      { value: 'minor', label: 'Minor (Blue)', color: 'hover:text-blue-400' },
                      { value: 'major', label: 'Major (Yellow)', color: 'hover:text-amber-400' },
                      { value: 'critical', label: 'Critical (Red)', color: 'hover:text-red-400' }
                    ]}
                  />
                </div>
                <div>
                  <label className="block text-xs font-mono uppercase tracking-wider text-white/40 mb-2 ml-1">Current Status</label>
                  <CustomSelect
                    value={incidentStatus}
                    onChange={(val) => setIncidentStatus(val as any)}
                    options={[
                      { value: 'investigating', label: 'Investigating' },
                      { value: 'identified', label: 'Identified' },
                      { value: 'monitoring', label: 'Monitoring' }
                    ]}
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-mono uppercase tracking-wider text-white/40 mb-2 ml-1">Affected Services</label>
                <div className="flex flex-wrap gap-2">
                  {DEFAULT_SERVICES.map(svc => {
                    const active = affectedServices.includes(svc);
                    return (
                      <button
                        key={svc}
                        type="button"
                        onClick={() => toggleService(svc)}
                        className={clsx(
                          "px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300 border",
                          active 
                            ? "bg-orchid/20 border-orchid/30 text-orchid" 
                            : "bg-white/5 border-white/5 text-white/40 hover:bg-white/10 hover:text-white/80"
                        )}
                      >
                        {svc}
                      </button>
                    );
                  })}
                </div>
              </div>

              <button 
                type="submit" 
                disabled={isSubmitting || !title.trim()}
                className="btn-primary py-3 rounded-xl mt-4 font-medium flex items-center justify-center gap-2 group"
              >
                {isSubmitting ? (
                  <RefreshCw size={18} className="animate-spin" />
                ) : (
                  <>
                    <Plus size={18} className="group-hover:scale-110 transition-transform" />
                    Post Incident
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Active Incidents List */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <div className="glass-card rounded-[28px] p-6 lg:p-8 flex-1 admin-reveal">
              <h2 className="text-xl font-display font-semibold text-white/90 mb-6 flex items-center gap-2">
                <Activity className="text-emerald-400" size={20} />
                Active Alerts
              </h2>

              {activeIncidents.length === 0 ? (
                <div className="text-center py-10">
                  <CheckCircle size={32} className="text-emerald-400/50 mx-auto mb-3" />
                  <p className="text-white/30 text-sm">No active incidents.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {activeIncidents.map(inc => (
                    <div key={inc.id} className="bg-white/5 border border-white/10 rounded-xl p-4">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h4 className="text-sm font-semibold text-white">{inc.title}</h4>
                        <span className={clsx(
                          "text-[10px] uppercase tracking-wider font-mono px-2 py-0.5 rounded border",
                          inc.severity === 'critical' ? 'bg-red-500/10 text-red-400 border-red-500/20' :
                          inc.severity === 'major' ? 'bg-amber-500/10 text-amber-400 border-amber-500/20' :
                          'bg-blue-500/10 text-blue-400 border-blue-500/20'
                        )}>
                          {inc.severity}
                        </span>
                      </div>
                      <p className="text-xs text-white/40 mb-4">{inc.description}</p>
                      
                      <div className="flex items-center justify-between mt-auto">
                        <span className="text-[10px] text-white/20 font-mono flex items-center gap-1">
                          <Play size={10} /> {inc.status}
                        </span>
                        <button 
                          onClick={() => resolveIncident(inc.id)}
                          className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20 px-2 py-1 rounded transition-colors flex items-center gap-1"
                        >
                          <CheckCircle size={10} /> Resolve
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

        </div>
      </Section>
    </div>
  );
};
