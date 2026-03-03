import React from 'react';
import { Section } from './ui/Section';
import { motion } from 'framer-motion';

export const ProblemSection = () => {
  return (
    <Section className="bg-midnight relative overflow-hidden">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-8 leading-tight">
            Health Impacts Relationships. <br />
            <span className="text-white/40">Most Apps Ignore That.</span>
          </h2>
          
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="w-1 h-12 bg-gradient-to-b from-white/20 to-transparent rounded-full"></div>
              <div>
                <h4 className="text-xl font-medium mb-2 text-white/90">The Disconnect</h4>
                <p className="text-white/60 leading-relaxed">
                  Cycle shifts affect mood, energy, and communication styles. 
                  Yet partners often remain uninformed, leading to avoidable misunderstandings.
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-1 h-12 bg-gradient-to-b from-white/20 to-transparent rounded-full"></div>
              <div>
                <h4 className="text-xl font-medium mb-2 text-white/90">The Burden</h4>
                <p className="text-white/60 leading-relaxed">
                  Most trackers are solitary tools. The mental load of explaining 
                  "why I feel this way" falls entirely on the menstruating partner.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative h-[400px] flex items-center justify-center">
          <motion.div 
            initial={{ opacity: 0.5 }}
            whileInView={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-tr from-orchid/5 to-twilight/5 rounded-full blur-3xl"
          />
          
          {/* Abstract emotional illustration */}
          <div className="relative z-10 w-full max-w-sm">
            <div className="flex justify-between items-end h-64 gap-2">
              {[40, 70, 30, 80, 50, 90, 20].map((h, i) => (
                <motion.div
                  key={i}
                  initial={{ height: '10%' }}
                  whileInView={{ height: `${h}%` }}
                  transition={{ duration: 1, delay: i * 0.1 }}
                  className="w-full bg-white/5 rounded-t-lg relative overflow-hidden group"
                >
                  <div className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-orchid/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </motion.div>
              ))}
            </div>
            <div className="mt-4 flex justify-between text-xs text-white/30 font-mono uppercase tracking-widest">
              <span>Mon</span>
              <span>Tue</span>
              <span>Wed</span>
              <span>Thu</span>
              <span>Fri</span>
              <span>Sat</span>
              <span>Sun</span>
            </div>
            <div className="mt-8 text-center text-sm text-white/50 italic">
              "Emotional volatility is data, not a defect."
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};
