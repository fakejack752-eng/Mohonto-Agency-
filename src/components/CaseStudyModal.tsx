import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  X,
  Award,
  TrendingUp,
  Clock,
  DollarSign,
  Star,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  Building2,
  PhoneCall,
  Users
} from 'lucide-react';
import { PageSection } from '../types';

interface CaseStudyModalProps {
  isOpen: boolean;
  onClose: () => void;
  setActiveTab: (tab: PageSection) => void;
}

export const CaseStudyModal: React.FC<CaseStudyModalProps> = ({ isOpen, onClose, setActiveTab }) => {
  const [activeCaseIdx, setActiveCaseIdx] = useState<number>(0);

  const caseStudies = [
    {
      title: 'Newport Beach Aesthetics & Med Spa',
      location: 'Newport Beach, CA',
      vertical: 'Medical Spa',
      heroMetric: '$4,200 Recovered',
      timeframe: 'First 30 Days',
      problem:
        'Front desk staff overwhelmed with check-ins. Missed 35+ after-hours call inquiries every week regarding Botox, HydraFacials, and filler pricing.',
      solution:
        'Deployed 24/7 Bilingual AI Concierge connected to Boulevard EHR. Configured instant SMS text-back within 38 seconds to all missed calls.',
      metrics: [
        { label: 'Missed Calls Recovered', value: '17 Consultations' },
        { label: 'Re-Booked Revenue', value: '$4,200.00' },
        { label: 'Average Lead Response', value: '38 seconds' },
        { label: 'Google 5-Star Reviews', value: '+14 Reviews' },
      ],
      quote:
        '"Before AI Ops, our front desk was buried in voicemail tags every morning. Now patients book consultations and pay deposits at 9 PM while we sleep."',
      author: 'Dr. Elena Rostova, Medical Director',
    },
    {
      title: 'Pasadena Luxury Real Estate Group',
      location: 'Pasadena, CA',
      vertical: 'Real Estate Team',
      heroMetric: '38s Speed-to-Lead',
      timeframe: '60 Day Deployment',
      problem:
        'Zillow and Facebook leads sitting uncalled for 4-6 hours while agents were in listing presentations. Cold leads going to competing brokers.',
      solution:
        'Integrated Instant AI Lead Engager with FollowUpBoss CRM. AI pre-qualifies buyers by budget and timeline before booking listing consults.',
      metrics: [
        { label: 'New Listing Consults', value: '+5 Booked' },
        { label: 'Speed-to-Lead Lift', value: '94% Faster' },
        { label: 'Qualifying Rate', value: '68% Conversion' },
        { label: 'Broker Time Saved', value: '18 hrs / week' },
      ],
      quote:
        '"In California real estate, if you do not text a lead back in 2 minutes, you lose them. This AI stack handles initial outreach so our agents only talk to qualified buyers."',
      author: 'Marcus Vance, Managing Broker',
    },
    {
      title: 'Irvine Cosmetic & Implant Dentistry',
      location: 'Irvine, CA',
      vertical: 'Cosmetic Dentistry',
      heroMetric: '+0.7 Star Rating',
      timeframe: '90 Day Campaign',
      problem:
        'Over 400 past patients had not visited for routine hygiene or whitening in 90+ days. Front desk had no bandwidth for manual recall calls.',
      solution:
        'Automated 90-day past-patient SMS recall campaign integrated with Dentrix, paired with automated post-visit Google Review filtering.',
      metrics: [
        { label: 'Dormant Recall Appointments', value: '42 Reactivated' },
        { label: 'Google Rating Lift', value: '4.2 → 4.9 Stars' },
        { label: 'Recurring Revenue', value: '+$8,400 Recovery' },
        { label: 'Staff Recall Phone Hours', value: '0 Hours' },
      ],
      quote:
        '"Our dormant database generated over $8,000 in hygiene and whitening bookings in the first month alone without spending a single dollar on ads."',
      author: 'Dr. Jonathan Chen, DDS',
    },
  ];

  if (!isOpen) return null;

  const currentStudy = caseStudies[activeCaseIdx];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="bg-[#0B1D3A] border border-cyan-500/40 rounded-3xl p-6 sm:p-8 max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl space-y-6 relative"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full bg-slate-900 border border-slate-700 text-slate-400 hover:text-white transition cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold">
            <Award className="w-4 h-4" />
            <span>CALIFORNIA VERIFIED PILOT CASE STUDIES</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            Proven AI Operations Case Outcomes
          </h2>
        </div>

        {/* Case Selector Tabs */}
        <div className="flex flex-wrap gap-2 border-b border-slate-800 pb-4">
          {caseStudies.map((study, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCaseIdx(idx)}
              className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
                activeCaseIdx === idx
                  ? 'bg-cyan-500 text-slate-950 font-black shadow-md'
                  : 'bg-slate-900 text-slate-300 hover:bg-slate-800'
              }`}
            >
              {study.vertical}: {study.location}
            </button>
          ))}
        </div>

        {/* Active Study Content */}
        <div className="space-y-6">
          <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-mono text-cyan-400 font-bold block">{currentStudy.location}</span>
              <h3 className="text-xl font-bold text-white font-heading">{currentStudy.title}</h3>
            </div>
            <div className="text-right sm:text-right">
              <span className="text-2xl font-black text-emerald-400 font-mono block">
                {currentStudy.heroMetric}
              </span>
              <span className="text-[10px] text-slate-400 font-mono uppercase">{currentStudy.timeframe}</span>
            </div>
          </div>

          {/* Grid of Problem & Solution */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 bg-slate-950/80 border border-red-500/20 rounded-xl space-y-1">
              <span className="text-[10px] font-mono font-bold text-red-400 uppercase">Operational Problem:</span>
              <p className="text-xs text-slate-200 leading-relaxed">{currentStudy.problem}</p>
            </div>

            <div className="p-4 bg-slate-950/80 border border-cyan-500/30 rounded-xl space-y-1">
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase">Deployed AI Solution:</span>
              <p className="text-xs text-slate-200 leading-relaxed">{currentStudy.solution}</p>
            </div>
          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {currentStudy.metrics.map((m, i) => (
              <div key={i} className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-center">
                <span className="text-sm font-black text-cyan-300 font-mono block">{m.value}</span>
                <span className="text-[10px] text-slate-400 font-medium">{m.label}</span>
              </div>
            ))}
          </div>

          {/* Owner Quote */}
          <div className="p-4 bg-cyan-500/10 border border-cyan-500/20 rounded-xl italic text-xs text-cyan-100 space-y-1">
            <p>{currentStudy.quote}</p>
            <span className="not-italic text-[10px] font-bold text-cyan-400 block font-mono">
              — {currentStudy.author}
            </span>
          </div>
        </div>

        {/* Footer CTA */}
        <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <span className="text-xs text-slate-300">
            Want similar results for your practice? Get a free 15-minute revenue audit.
          </span>
          <button
            onClick={() => {
              onClose();
              setActiveTab('contact');
            }}
            className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-black text-xs rounded-xl shadow-lg transition flex items-center gap-2 cursor-pointer flex-shrink-0"
          >
            <span>Claim Practice Audit</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </motion.div>
    </div>
  );
};
