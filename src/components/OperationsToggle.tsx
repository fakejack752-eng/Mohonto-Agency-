import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  XCircle,
  CheckCircle2,
  Clock,
  Zap,
  PhoneOff,
  PhoneCall,
  Calendar,
  MessageSquare,
  Users,
  TrendingUp,
  DollarSign,
  ArrowRight
} from 'lucide-react';
import { PageSection } from '../types';

interface OperationsToggleProps {
  setActiveTab: (tab: PageSection) => void;
}

export const OperationsToggle: React.FC<OperationsToggleProps> = ({ setActiveTab }) => {
  const [activeMode, setActiveMode] = useState<'before' | 'after'>('after');

  const comparisonData = [
    {
      metric: 'Speed-to-Lead Response',
      before: '3 to 5 hours average callback delay. Inbound web leads wait until front desk finishes procedures.',
      after: '< 45 seconds automated SMS text-back to missed calls and form submissions.',
      icon: Clock,
      impact: 'Up to 391% higher lead conversion rate',
    },
    {
      metric: 'After-Hours Booking (5 PM - 8 AM)',
      before: 'Voicemail graveyard. 65% of callers hang up and call local competitors.',
      after: '24/7 Bilingual AI Concierge answers FAQs, pricing, and locks in consultation deposits.',
      icon: PhoneCall,
      impact: '+22 new after-hours consultations booked per month',
    },
    {
      metric: 'Past Patient Reactivation (90+ Days)',
      before: 'Unused client list sitting dormant in software. Manual calls take 15+ staff hours/week.',
      after: 'Automated 90-day SMS recall triggers personalized offers (Botox touchups, hygiene recalls).',
      icon: Users,
      impact: 'Recovers $3,500 - $7,000 in monthly recurring revenue',
    },
    {
      metric: 'Google Reviews & Reputation',
      before: 'Unsystematic review requests. Unhappy patients post public negative reviews.',
      after: 'Automated post-visit SMS filters feedback and directs 5-star reviews straight to Google Business.',
      icon: TrendingUp,
      impact: '0.6 star rating lift within 60 days',
    },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-5xl mx-auto shadow-2xl space-y-8">
      {/* Header & Toggle */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div className="space-y-1 text-center sm:text-left">
          <span className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider">
            OPERATIONAL TRANSFORMATION
          </span>
          <h3 className="text-2xl font-bold text-white font-heading">
            Traditional Front Desk vs. AI Revenue Operations
          </h3>
        </div>

        {/* Toggle Pills */}
        <div className="p-1.5 bg-slate-950 border border-slate-800 rounded-2xl inline-flex gap-2">
          <button
            onClick={() => setActiveMode('before')}
            className={`px-5 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-2 cursor-pointer ${
              activeMode === 'before'
                ? 'bg-red-500/20 text-red-400 border border-red-500/40 shadow-lg'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <XCircle className="w-4 h-4 text-red-400" />
            <span>Before AI Ops (Broken Flow)</span>
          </button>

          <button
            onClick={() => setActiveMode('after')}
            className={`px-5 py-2.5 text-xs font-bold rounded-xl transition flex items-center gap-2 cursor-pointer ${
              activeMode === 'after'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25 font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Zap className="w-4 h-4 text-slate-950" />
            <span>After AI Ops (Automated)</span>
          </button>
        </div>
      </div>

      {/* Grid Display */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {comparisonData.map((item, idx) => {
          const IconComp = item.icon;
          return (
            <motion.div
              key={idx}
              layout
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.08 }}
              className={`p-6 rounded-2xl border transition-all duration-300 space-y-3 ${
                activeMode === 'after'
                  ? 'bg-slate-950/90 border-cyan-500/40 hover:border-cyan-400 shadow-xl'
                  : 'bg-slate-950/60 border-red-500/20'
              }`}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div
                    className={`p-2.5 rounded-xl border ${
                      activeMode === 'after'
                        ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                        : 'bg-red-500/10 border-red-500/30 text-red-400'
                    }`}
                  >
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h4 className="text-base font-bold text-white font-heading">{item.metric}</h4>
                </div>
              </div>

              {/* Description Body */}
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMode}
                  initial={{ opacity: 0, x: activeMode === 'after' ? 10 : -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-2 pt-1"
                >
                  {activeMode === 'before' ? (
                    <div className="p-3 bg-red-950/20 border border-red-500/20 rounded-xl text-xs text-red-200 leading-relaxed flex items-start gap-2">
                      <XCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
                      <span>{item.before}</span>
                    </div>
                  ) : (
                    <div className="p-3 bg-cyan-950/20 border border-cyan-500/30 rounded-xl text-xs text-cyan-100 leading-relaxed flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{item.after}</span>
                    </div>
                  )}

                  <div className="text-[11px] font-mono font-bold text-emerald-400 pt-1 flex items-center gap-1.5">
                    <TrendingUp className="w-3.5 h-3.5" />
                    <span>Measured Result: {item.impact}</span>
                  </div>
                </motion.div>
              </AnimatePresence>
            </motion.div>
          );
        })}
      </div>

      {/* CTA Footer */}
      <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <span className="text-xs text-slate-300 font-mono">
          Ready to transition your practice from broken manual follow-ups to AI operations?
        </span>
        <button
          onClick={() => setActiveTab('contact')}
          className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg shadow-cyan-500/20 transition flex items-center gap-2 cursor-pointer flex-shrink-0"
        >
          <span>Apply for AI Revenue Audit</span>
          <ArrowRight className="w-4 h-4 text-slate-950" />
        </button>
      </div>
    </div>
  );
};
