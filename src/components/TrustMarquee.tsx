import React from 'react';
import { motion } from 'motion/react';
import { MapPin, ShieldCheck, Zap, Sparkles, PhoneCall } from 'lucide-react';

export const TrustMarquee: React.FC = () => {
  const cities = [
    'Newport Beach',
    'Beverly Hills',
    'Pasadena',
    'Irvine',
    'San Jose',
    'Palo Alto',
    'San Diego',
    'Santa Monica',
    'Walnut Creek',
  ];

  return (
    <div className="py-4 bg-slate-950/80 border-y border-slate-800/80 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-[10px] font-mono text-cyan-400 font-bold uppercase flex-shrink-0 z-10 bg-slate-950 pr-4">
          <MapPin className="w-3.5 h-3.5 text-cyan-400 animate-bounce" />
          <span>CALIFORNIA COVERAGE:</span>
        </div>

        <div className="flex-1 overflow-hidden relative">
          <motion.div
            animate={{ x: ['0%', '-50%'] }}
            transition={{ repeat: Infinity, ease: 'linear', duration: 25 }}
            className="flex items-center gap-8 whitespace-nowrap"
          >
            {[...cities, ...cities].map((city, idx) => (
              <div key={idx} className="inline-flex items-center gap-2 text-xs text-slate-300 font-mono">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span className="font-semibold">{city}</span>
                <span className="text-[10px] text-slate-400 font-normal">AI Operations Live</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
};
