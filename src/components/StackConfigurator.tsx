import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { AnimatedCounter } from './AnimatedCounter';
import {
  Sliders,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Zap,
  Bot,
  MessageSquare,
  Star,
  RefreshCcw,
  Calendar,
  Layers,
  ShieldCheck,
  Building2,
  Check
} from 'lucide-react';
import { AgencyConfig, PageSection } from '../types';

interface StackConfiguratorProps {
  config: AgencyConfig;
  setActiveTab: (tab: PageSection) => void;
}

export const StackConfigurator: React.FC<StackConfiguratorProps> = ({ config, setActiveTab }) => {
  const [selectedIndustry, setSelectedIndustry] = useState<string>('Medical Spa & Aesthetics');
  const [leadVolume, setLeadVolume] = useState<number>(100);
  const [avgTicket, setAvgTicket] = useState<number>(500);
  const [currentCrm, setCurrentCrm] = useState<string>('Boulevard / Mindbody');

  const [selectedModules, setSelectedModules] = useState<{ [key: string]: boolean }>({
    missedCallTextback: true,
    webConcierge: true,
    pastClientRecall: true,
    reviewBooster: true,
    bilingualSupport: true,
  });

  const toggleModule = (key: string) => {
    setSelectedModules((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const crmOptions = [
    'Boulevard / Mindbody',
    'JaneApp / Practice Fusion',
    'FollowUpBoss / Salesforce',
    'Dentrix / Eaglesoft',
    'Google Calendar / Custom',
  ];

  // Mathematical ROI calculation
  const selectedCount = Object.values(selectedModules).filter(Boolean).length;
  const missedLeadRate = 0.25;
  const missedLeads = Math.round(leadVolume * missedLeadRate);
  const recoveredLeads = Math.round(missedLeads * (0.15 + selectedCount * 0.08));
  const estimatedMonthlyRevenue = recoveredLeads * avgTicket;

  const estimatedBasePrice = selectedCount <= 2 ? 1490 : selectedCount <= 4 ? 2490 : 3490;
  const roiMultiplier = Math.max(1, Math.round(estimatedMonthlyRevenue / estimatedBasePrice));

  return (
    <div className="bg-[#0B1D3A]/90 border border-slate-800 rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-3">
        <span className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          CUSTOM STACK BUILDER
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
          Build Your Custom AI Operations Proposal
        </h2>
        <p className="text-xs sm:text-sm text-slate-300">
          Select your software integrations and operational modules to calculate your practice's tailored monthly ROI.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Column: Interactive Inputs */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Industry & CRM */}
          <div className="space-y-3 bg-slate-950/80 border border-slate-800 p-5 rounded-2xl">
            <label className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider block">
              1. Select Practice Sector &amp; Booking Engine
            </label>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <span className="text-[11px] text-slate-400 block mb-1">Industry Sector:</span>
                <select
                  value={selectedIndustry}
                  onChange={(e) => setSelectedIndustry(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-400"
                >
                  <option value="Medical Spa & Aesthetics">Medical Spa &amp; Aesthetics</option>
                  <option value="Real Estate Teams & Brokers">Real Estate Teams &amp; Brokers</option>
                  <option value="Cosmetic Dental Practice">Cosmetic Dental Practice</option>
                  <option value="Boutique Law Firm">Boutique Law Firm</option>
                  <option value="High-End Home Services">High-End Home Services</option>
                </select>
              </div>

              <div>
                <span className="text-[11px] text-slate-400 block mb-1">EHR / CRM Integration:</span>
                <select
                  value={currentCrm}
                  onChange={(e) => setCurrentCrm(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-xs text-slate-100 focus:outline-none focus:border-cyan-400"
                >
                  {crmOptions.map((opt, i) => (
                    <option key={i} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Step 2: Sliders */}
          <div className="space-y-4 bg-slate-950/80 border border-slate-800 p-5 rounded-2xl">
            <label className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider block">
              2. Volume &amp; Ticket Value Sliders
            </label>

            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300 font-bold">Monthly Inbound Inquiries:</span>
                <span className="text-cyan-400 font-mono font-extrabold">{leadVolume} inquiries</span>
              </div>
              <input
                type="range"
                min="30"
                max="300"
                step="10"
                value={leadVolume}
                onChange={(e) => setLeadVolume(Number(e.target.value))}
                className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>

            <div>
              <div className="flex justify-between items-center text-xs mb-1">
                <span className="text-slate-300 font-bold">Average Treatment / Deal Value:</span>
                <span className="text-cyan-400 font-mono font-extrabold">${avgTicket}</span>
              </div>
              <input
                type="range"
                min="200"
                max="2000"
                step="50"
                value={avgTicket}
                onChange={(e) => setAvgTicket(Number(e.target.value))}
                className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Step 3: Module Checklist */}
          <div className="space-y-3 bg-slate-950/80 border border-slate-800 p-5 rounded-2xl">
            <label className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-wider block">
              3. Choose Your AI Operations Modules
            </label>

            <div className="space-y-2">
              <label
                onClick={() => toggleModule('missedCallTextback')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                  selectedModules.missedCallTextback
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold block">Instant Missed-Call SMS Text-Back (&lt;45s)</span>
                    <span className="text-[10px] text-slate-400">Captures unhandled inbound phone calls instantly</span>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center border ${
                    selectedModules.missedCallTextback ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-slate-700'
                  }`}
                >
                  {selectedModules.missedCallTextback && <Check className="w-3.5 h-3.5 font-extrabold" />}
                </div>
              </label>

              <label
                onClick={() => toggleModule('webConcierge')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                  selectedModules.webConcierge
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Bot className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold block">24/7 Web &amp; Social DM AI Concierge</span>
                    <span className="text-[10px] text-slate-400">Answers FAQs and locks in deposit bookings on website</span>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center border ${
                    selectedModules.webConcierge ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-slate-700'
                  }`}
                >
                  {selectedModules.webConcierge && <Check className="w-3.5 h-3.5 font-extrabold" />}
                </div>
              </label>

              <label
                onClick={() => toggleModule('pastClientRecall')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                  selectedModules.pastClientRecall
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <RefreshCcw className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold block">90-Day Past Patient Reactivation Workflow</span>
                    <span className="text-[10px] text-slate-400">Automated SMS recall for Botox touchups, hygiene, or listings</span>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center border ${
                    selectedModules.pastClientRecall ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-slate-700'
                  }`}
                >
                  {selectedModules.pastClientRecall && <Check className="w-3.5 h-3.5 font-extrabold" />}
                </div>
              </label>

              <label
                onClick={() => toggleModule('reviewBooster')}
                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer transition ${
                  selectedModules.reviewBooster
                    ? 'bg-cyan-500/10 border-cyan-500/50 text-white'
                    : 'bg-slate-900 border-slate-800 text-slate-400 opacity-60'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <Star className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <div>
                    <span className="text-xs font-bold block">Google Review &amp; Reputation Auto-Filter</span>
                    <span className="text-[10px] text-slate-400">Routes happy patients directly to Google Business reviews</span>
                  </div>
                </div>
                <div
                  className={`w-5 h-5 rounded flex items-center justify-center border ${
                    selectedModules.reviewBooster ? 'bg-cyan-500 border-cyan-400 text-slate-950' : 'border-slate-700'
                  }`}
                >
                  {selectedModules.reviewBooster && <Check className="w-3.5 h-3.5 font-extrabold" />}
                </div>
              </label>
            </div>
          </div>
        </div>

        {/* Right Column: Tailored Proposal Outcome */}
        <div className="lg:col-span-5 bg-gradient-to-b from-slate-950 via-[#0B1D3A] to-slate-950 border border-cyan-500/40 rounded-2xl p-6 shadow-2xl space-y-6 sticky top-24">
          <div className="border-b border-slate-800 pb-4">
            <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest block">
              ESTIMATED ROI &amp; DEPLOYMENT PLAN
            </span>
            <h3 className="text-xl font-bold text-white font-heading mt-1">Custom AI Stack Proposal</h3>
          </div>

          <div className="space-y-3">
            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
              <span className="text-xs text-slate-400">Estimated Monthly Revenue Lift:</span>
              <span className="text-lg font-black text-emerald-400 font-mono flex items-center gap-1">
                +<AnimatedCounter value={estimatedMonthlyRevenue} prefix="$" suffix=" / mo" />
              </span>
            </div>

            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
              <span className="text-xs text-slate-400">Projected ROI Multiplier:</span>
              <span className="text-sm font-extrabold text-cyan-300 font-mono flex items-center gap-1">
                <AnimatedCounter value={roiMultiplier} suffix="x Estimated ROI" />
              </span>
            </div>

            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
              <span className="text-xs text-slate-400">EHR / CRM Integration:</span>
              <span className="text-xs font-bold text-white font-mono">{currentCrm}</span>
            </div>

            <div className="p-3 bg-slate-900/90 border border-slate-800 rounded-xl flex items-center justify-between">
              <span className="text-xs text-slate-400">Deployment SLA:</span>
              <span className="text-xs font-bold text-cyan-400 font-mono">5 - 7 Business Days</span>
            </div>
          </div>

          <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl text-xs space-y-2">
            <div className="flex items-center gap-2 text-cyan-300 font-bold">
              <ShieldCheck className="w-4 h-4 text-cyan-400" />
              <span>Includes 100% Done-For-You Onboarding</span>
            </div>
            <p className="text-[11px] text-slate-300 leading-normal">
              Our California strategy team sets up prompt guardrails, connects your schedule, and tests bilingual responses before launch.
            </p>
          </div>

          <button
            onClick={() => setActiveTab('contact')}
            className="w-full py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Apply to Reserve This Custom Stack</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </div>
    </div>
  );
};
