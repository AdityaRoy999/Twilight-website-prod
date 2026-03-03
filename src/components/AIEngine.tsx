import React from 'react';
import { Section } from './ui/Section';
import { Card } from './ui/Card';
import { Brain, HeartPulse, Zap, MessageCircle, Wind, Sparkles, AlertCircle, Bell } from 'lucide-react';

const features = [
  { icon: HeartPulse, title: 'Real-Time Partner Advice', desc: 'Actionable tips based on current cycle phase.' },
  { icon: Brain, title: 'Predictive Mood Forecasting', desc: 'Know when emotional shifts are likely to occur.' },
  { icon: Sparkles, title: 'Smart Care Generator', desc: 'Personalized self-care routines generated daily.' },
  { icon: Zap, title: 'Cycle Insight Summaries', desc: 'Weekly digests of hormonal impacts on productivity.' },
  { icon: Wind, title: 'Context-Aware Breathing', desc: 'Guided sessions triggered by stress markers.' },
  { icon: MessageCircle, title: 'Empathy Translation', desc: 'Helps partners understand the "why" behind feelings.' },
  { icon: AlertCircle, title: 'Anomaly Detection', desc: 'Early warnings for irregular patterns.' },
  { icon: Bell, title: 'Smart Notification Routing', desc: 'Intelligent alerts delivered at the right moment.' },
];

export const AIEngine = () => {
  return (
    <Section id="engine" className="bg-midnight relative">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-96 bg-orchid/5 blur-[100px] rounded-full pointer-events-none" />
      
      <div className="text-center mb-20 relative z-10">
        <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">The Intelligence Layer</h2>
        <p className="text-white/60 max-w-2xl mx-auto">
          Our proprietary AI engine analyzes thousands of data points to provide 
          hyper-personalized insights, not just generic advice.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
        {features.map((feature, index) => (
          <Card key={index} className="group border-white/5 hover:border-orchid/30 transition-colors duration-500">
            <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mb-6 group-hover:bg-orchid/20 transition-colors duration-500">
              <feature.icon className="text-white/70 group-hover:text-orchid transition-colors duration-500" size={24} />
            </div>
            <h3 className="text-lg font-medium mb-3 text-white/90 group-hover:text-white transition-colors">{feature.title}</h3>
            <p className="text-sm text-white/50 leading-relaxed group-hover:text-white/70 transition-colors">{feature.desc}</p>
            <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-orchid to-twilight transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
          </Card>
        ))}
      </div>
    </Section>
  );
};
