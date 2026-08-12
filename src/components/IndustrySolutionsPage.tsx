import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  CheckCircle2,
  Building,
  Home,
  Stethoscope,
  ArrowRight,
  ShieldCheck,
  TrendingUp,
  Award,
  Layers,
  MessageSquare,
  Clock,
  PhoneCall
} from 'lucide-react';
import { AgencyConfig, PageSection } from '../types';
import { industryData } from '../config/agencyData';

interface IndustrySolutionsPageProps {
  config: AgencyConfig;
  setActiveTab: (tab: PageSection) => void;
}

export const IndustrySolutionsPage: React.FC<IndustrySolutionsPageProps> = ({
  config,
  setActiveTab,
}) => {
  const [selectedTab, setSelectedTab] = useState<'medspa' | 'realestate' | 'dental'>('medspa');

  const currentNiche = industryData[selectedTab];

  const fadeInUp = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="text-center max-w-3xl mx-auto space-y-4"
      >
        <span className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          NICHE DEEP DIVE
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
          AI Operations, Purpose-Built for {config.primaryVertical}
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Generic chatbots fail because they don't understand clinical treatment protocols, pre-approval workflows, or appointment deposits. We speak your industry's exact language.
        </p>
      </motion.div>

      {/* Niche Selector Tabs */}
      <div className="flex justify-center">
        <div className="inline-flex p-1.5 bg-slate-900 border border-slate-800 rounded-2xl gap-2 shadow-xl">
          <button
            onClick={() => setSelectedTab('medspa')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold rounded-xl transition flex items-center gap-2 cursor-pointer ${
              selectedTab === 'medspa'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 font-black'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4" />
            <span>Med Spas &amp; Aesthetics</span>
          </button>

          <button
            onClick={() => setSelectedTab('realestate')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold rounded-xl transition flex items-center gap-2 cursor-pointer ${
              selectedTab === 'realestate'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 font-black'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Home className="w-4 h-4" />
            <span>Real Estate Teams</span>
          </button>

          <button
            onClick={() => setSelectedTab('dental')}
            className={`px-5 py-3 text-xs sm:text-sm font-bold rounded-xl transition flex items-center gap-2 cursor-pointer ${
              selectedTab === 'dental'
                ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/20 font-black'
                : 'text-slate-300 hover:text-white hover:bg-slate-800'
            }`}
          >
            <Stethoscope className="w-4 h-4" />
            <span>Dental Practices</span>
          </button>
        </div>
      </div>

      {/* Active Niche Spotlight */}
      <div className="max-w-5xl mx-auto space-y-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.35 }}
            className="space-y-12"
          >
            {/* Niche Hero Highlight Card */}
            <div className="bg-gradient-to-r from-slate-900 via-[#0B1D3A] to-slate-900 border border-cyan-500/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
              <div className="max-w-2xl space-y-3">
                <span className="text-[11px] font-mono text-cyan-400 font-bold uppercase tracking-widest bg-cyan-500/10 px-2.5 py-1 rounded border border-cyan-500/20">
                  {currentNiche.tagline}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white font-heading">
                  {currentNiche.heroHighlight}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                  Our AI Operations Stack integrates natively with Boulevard, Mindbody, JaneApp, FollowUpBoss, Dentrix, and Google Workspace calendar engines.
                </p>
              </div>
            </div>

            {/* Specialized Workflows Grid */}
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-white font-heading text-center">
                Specialized Workflows Built for {currentNiche.title}
              </h3>
              <motion.div
                variants={staggerContainer}
                initial="hidden"
                animate="visible"
                className="grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {currentNiche.workflows.map((flow, idx) => (
                  <motion.div
                    key={idx}
                    variants={fadeInUp}
                    whileHover={{ y: -5, scale: 1.02 }}
                    className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 hover:border-cyan-500/40 transition shadow-lg"
                  >
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-mono font-bold text-xs mb-3">
                      0{idx + 1}
                    </div>
                    <h4 className="text-base font-bold text-white mb-2 font-heading">{flow.name}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{flow.desc}</p>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Mini Case Study Feature Card */}
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeInUp}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 space-y-4 shadow-xl"
            >
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-mono font-bold uppercase">
                <Award className="w-4 h-4" />
                <span>Mini Case Study &amp; Problem-Solution Breakdown</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                <div className="p-4 bg-slate-950 rounded-xl border border-red-500/20 space-y-1">
                  <span className="text-[10px] font-mono text-red-400 uppercase font-bold">The Problem:</span>
                  <p className="text-xs text-slate-200">{currentNiche.caseStudy.problem}</p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-cyan-500/20 space-y-1">
                  <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold">Our AI Solution:</span>
                  <p className="text-xs text-slate-200">{currentNiche.caseStudy.solution}</p>
                </div>

                <div className="p-4 bg-slate-950 rounded-xl border border-emerald-500/30 space-y-1">
                  <span className="text-[10px] font-mono text-emerald-400 uppercase font-bold">The Measured Result:</span>
                  <p className="text-xs font-bold text-emerald-300">{currentNiche.caseStudy.result}</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ALSO SERVING LOGO CLOUD */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="max-w-5xl mx-auto pt-8 border-t border-slate-800/80"
      >
        <div className="text-center space-y-4">
          <span className="text-xs font-mono text-slate-400 uppercase tracking-widest font-bold">
            ALSO PROUDLY SERVING
          </span>
          <p className="text-xs text-slate-300 max-w-lg mx-auto">
            High-ticket local businesses in California requiring fast speed-to-lead and bilingual customer engagement.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            {[
              'High-End Home Services',
              'Luxury Real Estate Brokers',
              'Plastic Surgery Centers',
              'Dermatology Clinics',
              'Boutique Law Firms',
              'High-End Fine Dining',
              'Automotive Customizers',
              'E-commerce Brands',
            ].map((industry, i) => (
              <span
                key={i}
                className="px-4 py-2 bg-slate-900 border border-slate-800 text-slate-300 rounded-full text-xs font-medium hover:border-cyan-500/40 hover:text-cyan-300 transition cursor-default"
              >
                {industry}
              </span>
            ))}
          </div>
        </div>
      </motion.section>

      {/* CTA */}
      <div className="text-center pt-4">
        <motion.button
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          onClick={() => setActiveTab('contact')}
          className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl shadow-cyan-500/25 transition inline-flex items-center gap-2 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-slate-950" />
          <span>Request Industry Specific Audit</span>
          <ArrowRight className="w-4 h-4 text-slate-950" />
        </motion.button>
      </div>
    </div>
  );
};
