import React from 'react';
import { motion } from 'motion/react';
import {
  MessageSquareCode,
  PhoneCall,
  Star,
  RefreshCw,
  BrainCircuit,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Sparkles,
  ShieldCheck,
  Check
} from 'lucide-react';
import { AgencyConfig, PageSection } from '../types';
import { serviceModules } from '../config/agencyData';
import { StackConfigurator } from './StackConfigurator';
import { FaqSection } from './FaqSection';

interface ServicesPageProps {
  config: AgencyConfig;
  setActiveTab: (tab: PageSection) => void;
}

export const ServicesPage: React.FC<ServicesPageProps> = ({ config, setActiveTab }) => {
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'MessageSquareCode':
        return <MessageSquareCode className="w-6 h-6 text-cyan-400" />;
      case 'PhoneCall':
        return <PhoneCall className="w-6 h-6 text-cyan-400" />;
      case 'Star':
        return <Star className="w-6 h-6 text-cyan-400" />;
      case 'RefreshCw':
        return <RefreshCw className="w-6 h-6 text-cyan-400" />;
      case 'BrainCircuit':
        return <BrainCircuit className="w-6 h-6 text-cyan-400" />;
      default:
        return <Sparkles className="w-6 h-6 text-cyan-400" />;
    }
  };

  return (
    <div className="space-y-16 pb-16">
      {/* Page Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto space-y-4"
      >
        <span className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          FULL-STACK AI OPERATIONS
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
          We Don't Sell Software. We Deliver Revenue Operations.
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          SaaS dashboards sit unused. Traditional agencies charge $4,000/mo to drive leads that die on voicemail. We engineer, deploy, and manage the complete AI Operations stack for your practice.
        </p>
      </motion.div>

      {/* Detailed Breakdown of 5 Modules */}
      <div className="space-y-8 max-w-6xl mx-auto">
        {serviceModules.map((module, idx) => (
          <motion.div
            key={module.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: idx * 0.1 }}
            className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 sm:p-8 transition-all duration-300 shadow-xl"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Module Title & Number */}
              <div className="lg:col-span-4 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 rounded-xl">
                    {getIcon(module.iconName)}
                  </div>
                  <span className="text-sm font-mono font-bold text-slate-400">
                    MODULE {module.number}
                  </span>
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white font-heading">{module.name}</h3>
                  <p className="text-xs font-mono text-cyan-400 font-semibold">{module.subtitle}</p>
                </div>
                <div className="p-3 bg-slate-950/80 border border-slate-800 rounded-xl text-xs text-slate-300">
                  <strong className="text-red-400 block mb-0.5">The Pain It Solves:</strong>
                  {module.pain}
                </div>
              </div>

              {/* AI Solution Bullets */}
              <div className="lg:col-span-8 space-y-4">
                <h4 className="text-xs font-mono font-bold uppercase text-slate-300 tracking-wider">
                  What The AI Operations Stack Does:
                </h4>
                <ul className="space-y-2.5">
                  {module.solutionBullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between gap-4">
                  <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Measured Outcome: {module.outcome}
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* CUSTOM STACK CONFIGURATOR */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <StackConfigurator config={config} setActiveTab={setActiveTab} />
      </motion.section>

      {/* COMPARISON MATRIX SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto pt-8"
      >
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-2xl font-bold text-white font-heading">
            Why California Businesses Choose AI Ops Over Traditional Options
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Compare DIY software and traditional marketing agencies with our Done-For-You AI Revenue Operations layer.
          </p>
        </div>

        <div className="overflow-x-auto bg-slate-900/90 border border-slate-800 rounded-2xl shadow-xl">
          <table className="w-full text-left text-xs sm:text-sm border-collapse">
            <thead>
              <tr className="border-b border-slate-800 bg-slate-950 text-slate-300">
                <th className="p-4 font-bold uppercase text-[11px]">Feature / Capability</th>
                <th className="p-4 font-bold uppercase text-[11px] text-slate-400">DIY Software (SaaS)</th>
                <th className="p-4 font-bold uppercase text-[11px] text-slate-400">Marketing Agency</th>
                <th className="p-4 font-bold uppercase text-[11px] text-cyan-400 bg-cyan-500/10">
                  {config.agencyName} AI Ops
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300">
              <tr>
                <td className="p-4 font-semibold text-white">Speed-to-Lead Response</td>
                <td className="p-4 text-slate-400">Requires manual staff action</td>
                <td className="p-4 text-slate-400">Only sends leads to CRM</td>
                <td className="p-4 text-emerald-400 font-bold bg-cyan-500/5">Instant &lt;90s SMS text-back</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">24/7 After-Hours Booking</td>
                <td className="p-4 text-slate-400">Static web form only</td>
                <td className="p-4 text-slate-400">No coverage after 5 PM</td>
                <td className="p-4 text-emerald-400 font-bold bg-cyan-500/5">Bilingual 24/7 AI Concierge</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Bilingual Support (Eng/Spa)</td>
                <td className="p-4 text-slate-400">Requires complex translation add-ons</td>
                <td className="p-4 text-slate-400">English-only default</td>
                <td className="p-4 text-emerald-400 font-bold bg-cyan-500/5">Native Spanish &amp; English AI</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Setup &amp; Maintenance</td>
                <td className="p-4 text-slate-400">DIY setup (20+ hours)</td>
                <td className="p-4 text-slate-400">Hands-off on phone calls</td>
                <td className="p-4 text-emerald-400 font-bold bg-cyan-500/5">100% Done-For-You by Strategist</td>
              </tr>
              <tr>
                <td className="p-4 font-semibold text-white">Monthly Investment</td>
                <td className="p-4 text-slate-400">$300 - $800 + setup time</td>
                <td className="p-4 text-slate-400">$3,000 - $5,000/mo</td>
                <td className="p-4 text-cyan-300 font-bold bg-cyan-500/5">Starting at {config.startingPrice}</td>
              </tr>
            </tbody>
          </table>
        </div>
      </motion.section>

      {/* TRANSPARENT INVESTMENT TIERS SECTION */}
      <motion.section
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-50px' }}
        transition={{ duration: 0.5 }}
        className="max-w-6xl mx-auto pt-8"
      >
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-3">
          <span className="text-xs font-mono font-extrabold uppercase text-cyan-400 tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            TRANSPARENT INVESTMENT TIERS
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
            Simple, Predictable Pricing Designed for High ROI
          </h2>
          <p className="text-xs sm:text-sm text-slate-300">
            Every tier includes 100% done-for-you technical build, workflow mapping, staff onboarding, and continuous optimization.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            whileHover={{ y: -6 }}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 flex flex-col justify-between shadow-xl"
          >
            <div>
              <h3 className="text-lg font-bold text-white font-heading">AI Business Starter</h3>
              <div className="my-3">
                <span className="text-xs text-slate-400 block font-mono">One-Time Setup: $2,500</span>
                <span className="text-2xl font-black text-cyan-400 font-mono">$297/mo</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>4-5 Page High-Converting AI Website</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>CRM Setup &amp; Dispatch Central</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>24/7 Web Chatbot Widget</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Google Review Engine</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Missed-Call Text Back</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setActiveTab('contact')}
              className="w-full mt-6 py-3 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs rounded-xl transition cursor-pointer"
            >
              Get Starter Tier
            </button>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="bg-slate-900/90 border-2 border-cyan-400 rounded-2xl p-6 flex flex-col justify-between shadow-2xl relative"
          >
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-cyan-500 text-slate-950 text-[10px] font-mono font-extrabold uppercase px-3 py-0.5 rounded-full shadow-lg">
              MOST POPULAR
            </div>
            <div>
              <h3 className="text-lg font-bold text-white font-heading">AI Business Growth</h3>
              <div className="my-3">
                <span className="text-xs text-slate-400 block font-mono">One-Time Setup: $5,000</span>
                <span className="text-2xl font-black text-cyan-400 font-mono">$597/mo</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-3">
                <li className="flex items-start gap-2 font-semibold text-cyan-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Everything in Starter Tier</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Speed-to-Lead Automation (&lt;60s)</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Database Reactivation Engine</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Multi-Channel Lead Qualification</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setActiveTab('contact')}
              className="w-full mt-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg shadow-cyan-500/25 transition cursor-pointer"
            >
              Deploy Growth Tier
            </button>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 flex flex-col justify-between shadow-xl"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-cyan-400 uppercase bg-cyan-500/10 px-2 py-0.5 rounded block w-fit mb-2">
                24/7 VOICE RECEPTIONIST
              </span>
              <h3 className="text-lg font-bold text-white font-heading">AI Business Pro</h3>
              <div className="my-3">
                <span className="text-xs text-slate-400 block font-mono">One-Time Setup: $8,500</span>
                <span className="text-2xl font-black text-cyan-400 font-mono">$997/mo</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-3">
                <li className="flex items-start gap-2 font-semibold text-cyan-300">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Everything in Growth Tier</span>
                </li>
                <li className="flex items-start gap-2 font-bold text-white">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>24/7 Inbound AI Voice Receptionist</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Live Emergency Triage &amp; Booking</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Automated CRM Summary Logging</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setActiveTab('contact')}
              className="w-full mt-6 py-3 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs rounded-xl transition cursor-pointer"
            >
              Launch Pro Tier
            </button>
          </motion.div>

          <motion.div
            whileHover={{ y: -6 }}
            className="bg-slate-900/90 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 flex flex-col justify-between shadow-xl"
          >
            <div>
              <span className="text-[10px] font-mono font-bold text-purple-400 uppercase bg-purple-500/10 px-2 py-0.5 rounded block w-fit mb-2">
                ENTERPRISE
              </span>
              <h3 className="text-lg font-bold text-white font-heading">AI Business Elite</h3>
              <div className="my-3">
                <span className="text-xs text-slate-400 block font-mono">Setup: From $15,000</span>
                <span className="text-2xl font-black text-cyan-400 font-mono">$1,500–$2,500+/mo</span>
              </div>
              <ul className="space-y-2 text-xs text-slate-300 border-t border-slate-800/80 pt-3">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Custom Multi-Agent Architecture</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Dedicated EHR/PMS API Sync</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>Multi-Location Franchise Setup</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                  <span>White-Glove VIP SLA Support</span>
                </li>
              </ul>
            </div>
            <button
              onClick={() => setActiveTab('contact')}
              className="w-full mt-6 py-3 bg-slate-950 hover:bg-slate-800 border border-slate-700 text-slate-200 font-bold text-xs rounded-xl transition cursor-pointer"
            >
              Inquire for Elite Tier
            </button>
          </motion.div>
        </div>

        <p className="text-[11px] text-slate-400 text-center mt-4 font-mono">
          *Note: Third-party telephony, SMS, email, AI, and platform usage fees are billed separately based on usage.
        </p>
      </motion.section>

      {/* FINAL CALL TO ACTION (AUDIT LEAD MAGNET CARD) */}
      <motion.section
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="max-w-4xl mx-auto bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 border border-cyan-500/40 p-8 sm:p-12 rounded-3xl text-center space-y-6 shadow-2xl relative overflow-hidden"
      >
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <span className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-widest px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30">
          FREE 10-MINUTE AUDIT
        </span>
        <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
          Ready to See Where Your Business Is Leaking Revenue?
        </h2>
        <p className="text-sm sm:text-base text-slate-300 max-w-2xl mx-auto leading-relaxed">
          Book a Free 10-Minute AI Automation Audit. We will evaluate your current response workflows, calculate your lost revenue score, and design a custom AI Growth Flow™ blueprint for your team.
        </p>
        <div>
          <button
            onClick={() => setActiveTab('contact')}
            className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl shadow-cyan-500/25 transition inline-flex items-center gap-2 cursor-pointer"
          >
            <Sparkles className="w-4 h-4 text-slate-950" />
            <span>Schedule My Free AI Audit Now</span>
            <ArrowRight className="w-4 h-4 text-slate-950" />
          </button>
        </div>
      </motion.section>
    </div>
  );
};
