import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  PhoneOff,
  PhoneCall,
  Layers,
  UserCheck,
  CalendarCheck,
  TrendingUp,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  MessageSquare,
  Star,
  RefreshCcw,
  Zap,
  Building2,
  Bot,
  Sliders,
  Play,
  Award
} from 'lucide-react';
import { AgencyConfig, PageSection } from '../types';
import { SmsSimulator } from './SmsSimulator';
import { OperationsToggle } from './OperationsToggle';
import { VoiceDemoPlayer } from './VoiceDemoPlayer';
import { StackConfigurator } from './StackConfigurator';
import { FaqSection } from './FaqSection';
import { AnimatedCounter } from './AnimatedCounter';
import { TrustMarquee } from './TrustMarquee';

interface HomepageProps {
  config: AgencyConfig;
  setActiveTab: (tab: PageSection) => void;
  onOpenCaseStudies?: () => void;
}

export const Homepage: React.FC<HomepageProps> = ({ config, setActiveTab, onOpenCaseStudies }) => {
  // Calculator state
  const [monthlyLeads, setMonthlyLeads] = useState<number>(80);
  const [avgTicket, setAvgTicket] = useState<number>(450);
  const [missedRate, setMissedRate] = useState<number>(30);

  // Math for calculator
  const missedCallsMonth = Math.round(monthlyLeads * (missedRate / 100));
  const lostRevenueMonth = missedCallsMonth * avgTicket;
  const lostRevenueYear = lostRevenueMonth * 12;
  const projectedRecoveredYear = Math.round(lostRevenueYear * 0.65);

  const clientType = config.primaryVertical.includes('Medical Spa')
    ? 'Botox Appointment'
    : config.primaryVertical.includes('Real Estate')
    ? 'Listing Appointment'
    : 'Consultation';

  // Animation variants
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <div className="space-y-24 pb-16">
      {/* HERO SECTION */}
      <section className="relative pt-8 pb-12 overflow-hidden">
        {/* Glow ambient background */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-gradient-to-b from-cyan-500/10 via-blue-500/5 to-transparent blur-3xl pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Left Content Column */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="lg:col-span-7 space-y-6"
            >
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-semibold font-mono">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                <span>⚡ TURNKEY AI OPERATING SYSTEM FOR LOCAL BUSINESSES</span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-[1.15] font-heading">
                Stop Losing Leads.{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400">
                  Start Automating Growth.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-normal max-w-2xl">
                Capture, qualify, and book every inbound lead 24/7. Deploy a fully automated AI Voice Receptionist, speed-to-lead workflows, and review engines in under 14 days.
              </p>

              {/* CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-2">
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab('contact')}
                  className="px-6 py-4 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl shadow-cyan-500/25 transition-all duration-200 flex items-center justify-center gap-2 group cursor-pointer"
                >
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Claim Your Free AI Audit</span>
                  <ArrowRight className="w-4 h-4 text-slate-950 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setActiveTab('pitchdeck')}
                  className="px-6 py-4 bg-slate-900/90 hover:bg-slate-800 text-cyan-300 border border-cyan-500/40 hover:border-cyan-400 font-bold text-sm rounded-xl transition flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                >
                  <Play className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />
                  <span>View Interactive Pitch Deck</span>
                </motion.button>
              </div>

              {/* Key Trust Badges */}
              <div className="pt-4 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-slate-300 text-xs font-mono">
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>&lt;2-Sec Answer Speed</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>24/7 Coverage</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                  <span>10–14 Day DFY Setup</span>
                </div>
              </div>
            </motion.div>

            {/* Right Hero Graphic Mockup */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="lg:col-span-5 relative"
            >
              <div className="relative rounded-2xl bg-gradient-to-b from-slate-900/90 to-[#0B1D3A] border border-cyan-500/30 p-6 shadow-2xl backdrop-blur-xl">
                {/* Serene Business Owner Visual Banner */}
                <div className="relative h-48 rounded-xl overflow-hidden bg-slate-950 border border-slate-800 mb-6 flex flex-col justify-end p-4">
                  <img
                    src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80"
                    alt="Serene Practice Owner"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 mix-blend-luminosity"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
                  <div className="relative z-10 flex items-center justify-between">
                    <div>
                      <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest font-bold">
                        LIVE REVENUE FEED
                      </span>
                      <h4 className="text-sm font-bold text-white">Newport Beach Practice Calendar</h4>
                    </div>
                    <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" /> 100% Automated
                    </span>
                  </div>
                </div>

                {/* Simulated Real-Time Lead Booking Notifications */}
                <div className="space-y-3">
                  <motion.div
                    whileHover={{ scale: 1.02, x: 2 }}
                    className="p-3 bg-slate-950/90 border border-cyan-500/30 rounded-xl flex items-center justify-between shadow-lg"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-emerald-500/20 text-emerald-400 rounded-lg">
                        <CalendarCheck className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Botox Consultation Booked</p>
                        <p className="text-[10px] text-slate-400">Missed Call at 8:42 PM → AI Texted in 38s</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 font-mono">+$450.00</span>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02, x: 2 }}
                    className="p-3 bg-slate-950/90 border border-slate-800 rounded-xl flex items-center justify-between"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-blue-500/20 text-blue-400 rounded-lg">
                        <MessageSquare className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Bilingual Inquiry (Español)</p>
                        <p className="text-[10px] text-slate-400">Web Chatbot Qualified HydraFacial</p>
                      </div>
                    </div>
                    <span className="text-[10px] font-mono text-cyan-400 bg-cyan-500/10 px-2 py-1 rounded">
                      SPANISH
                    </span>
                  </motion.div>

                  <motion.div
                    whileHover={{ scale: 1.02, x: 2 }}
                    className="p-3 bg-slate-950/90 border border-slate-800 rounded-xl flex items-center justify-between opacity-80"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-2 bg-purple-500/20 text-purple-400 rounded-lg">
                        <RefreshCcw className="w-4 h-4" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">Dormant Client Re-Booked</p>
                        <p className="text-[10px] text-slate-400">90-Day Win-Back SMS Flow</p>
                      </div>
                    </div>
                    <span className="text-xs font-bold text-emerald-400 font-mono">+$600.00</span>
                  </motion.div>
                </div>

                <div className="mt-4 pt-3 border-t border-slate-800 text-center">
                  <p className="text-[11px] text-slate-400">
                    Recovering an average of <strong className="text-cyan-400">15–20 missed appointments</strong> every month.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* MARQUEE TRUST BAR */}
      <TrustMarquee />

      {/* REVENUE LEAKS PROBLEM SECTION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-extrabold uppercase text-red-400 tracking-widest px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20">
            THE COST OF THE STATUS QUO
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 font-heading">
            In Today’s Market, Buyers Choose the First Business That Responds.
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-3 leading-relaxed">
            Inbound inquiries shouldn’t go to voicemail or sit in an inbox for hours. Every missed call, delayed email response, or unhandled after-hours query is cash handed directly to your competitors.
          </p>
        </div>

        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1 */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bg-slate-900/80 border border-slate-800 hover:border-red-500/40 rounded-2xl p-6 transition duration-300 relative group shadow-lg"
          >
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mb-4 group-hover:scale-110 transition-transform font-mono font-black text-lg">
              62%
            </div>
            <h3 className="text-lg font-bold text-white mb-2 font-heading">62% Unanswered Calls</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              62% of calls to local businesses go unanswered after hours or during peak operating shifts, sending hot leads straight to competitors.
            </p>
          </motion.div>

          {/* Column 2 */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 rounded-2xl p-6 transition duration-300 relative group shadow-lg"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-4 group-hover:scale-110 transition-transform font-mono font-black text-lg">
              -80%
            </div>
            <h3 className="text-lg font-bold text-white mb-2 font-heading">80% Drop in Conversion</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Speed-to-lead drops by 80% if response time exceeds 5 minutes. Delaying outreach means losing the client before you even connect.
            </p>
          </motion.div>

          {/* Column 3 */}
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -6, scale: 1.01 }}
            className="bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-2xl p-6 transition duration-300 relative group shadow-lg"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400 mb-4 group-hover:scale-110 transition-transform font-mono font-black text-lg">
              Friction
            </div>
            <h3 className="text-lg font-bold text-white mb-2 font-heading">Manual Booking Friction</h3>
            <p className="text-xs text-slate-300 leading-relaxed">
              Manual scheduling leads to missing details, double-booking, and high consultation no-show rates that drain practice revenue.
            </p>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* INTERACTIVE SMS SIMULATOR */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <SmsSimulator />
      </motion.section>

      {/* AI VOICE AUDIO SIMULATION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <VoiceDemoPlayer />
      </motion.section>

      {/* INTERACTIVE REVENUE LEAK CALCULATOR WITH ANIMATED COUNTERS */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-gradient-to-r from-slate-900 via-[#0B1D3A] to-slate-900 border border-cyan-500/30 rounded-3xl p-6 sm:p-10 shadow-2xl relative overflow-hidden">
          <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="max-w-3xl mb-8">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase mb-2">
              <Sliders className="w-4 h-4" />
              <span>Interactive ROI Estimator</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
              Calculate Your Lost Revenue
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 mt-1">
              Adjust your monthly lead volume, average appointment ticket, and estimated missed call rate to see your potential revenue leak.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Sliders Input */}
            <div className="lg:col-span-7 space-y-6">
              {/* Slider 1: Monthly Leads */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-300 uppercase">
                    Monthly Inbound Calls / Leads:
                  </label>
                  <span className="text-sm font-extrabold text-cyan-400 font-mono">
                    <AnimatedCounter value={monthlyLeads} suffix=" leads/mo" />
                  </span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="300"
                  step="5"
                  value={monthlyLeads}
                  onChange={(e) => setMonthlyLeads(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Slider 2: Avg Ticket Value */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-300 uppercase">
                    Average Treatment / Consultation Ticket:
                  </label>
                  <span className="text-sm font-extrabold text-cyan-400 font-mono">
                    <AnimatedCounter value={avgTicket} prefix="$" />
                  </span>
                </div>
                <input
                  type="range"
                  min="150"
                  max="1500"
                  step="25"
                  value={avgTicket}
                  onChange={(e) => setAvgTicket(Number(e.target.value))}
                  className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>

              {/* Slider 3: Missed Call Rate */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label className="text-xs font-bold text-slate-300 uppercase">
                    Estimated Unanswered / Missed Call Rate (%):
                  </label>
                  <span className="text-sm font-extrabold text-amber-400 font-mono">
                    <AnimatedCounter value={missedRate} suffix="%" />
                  </span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="50"
                  step="5"
                  value={missedRate}
                  onChange={(e) => setMissedRate(Number(e.target.value))}
                  className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
                />
              </div>
            </div>

            {/* Results Output Box */}
            <div className="lg:col-span-5 bg-slate-950/90 border border-slate-800 rounded-2xl p-6 space-y-4">
              <div>
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Estimated Monthly Revenue Leak
                </span>
                <p className="text-2xl sm:text-3xl font-extrabold text-red-400 font-mono">
                  <AnimatedCounter value={lostRevenueMonth} prefix="$" suffix=" / mo" />
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800">
                <span className="text-[10px] font-mono text-slate-400 uppercase tracking-wider block">
                  Projected Annual Lost Revenue
                </span>
                <p className="text-xl sm:text-2xl font-bold text-slate-200 font-mono">
                  <AnimatedCounter value={lostRevenueYear} prefix="$" suffix=" / yr" />
                </p>
              </div>

              <div className="p-4 bg-cyan-500/10 border border-cyan-500/30 rounded-xl space-y-1">
                <div className="flex items-center gap-2 text-cyan-400 text-xs font-bold">
                  <TrendingUp className="w-4 h-4" />
                  <span>Projected Annual AI Ops Recovery:</span>
                </div>
                <p className="text-2xl font-black text-cyan-300 font-mono">
                  <AnimatedCounter value={projectedRecoveredYear} prefix="+$" />
                </p>
                <p className="text-[11px] text-slate-300 leading-tight">
                  Based on a 65% conversion recovery via instant &lt;90s SMS engagement.
                </p>
              </div>

              <button
                onClick={() => setActiveTab('contact')}
                className="w-full py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl transition shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Claim Your Free Revenue Audit</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>
            </div>
          </div>
        </div>
      </motion.section>

      {/* OPERATIONS BEFORE vs AFTER TOGGLE SECTION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <OperationsToggle setActiveTab={setActiveTab} />
      </motion.section>

      {/* CUSTOM STACK CONFIGURATOR */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <StackConfigurator config={config} setActiveTab={setActiveTab} />
      </motion.section>

      {/* THE SOLUTION INTRO (THE AI OPS STACK) */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-mono font-extrabold uppercase text-cyan-400 tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
            THE AI BUSINESS OPERATING SYSTEM
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 font-heading">
            Turn Missing Leads Into Booked Revenue On Autopilot
          </h2>
          <p className="text-sm sm:text-base text-slate-300 mt-2">
            A fully integrated done-for-you automation layer engineered to capture, qualify, and convert leads 24/7 across every channel.
          </p>
        </div>

        {/* 4-Step Horizontal Flow */}
        <motion.div variants={staggerContainer} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 relative flex flex-col justify-between hover:border-cyan-500/40 transition shadow-lg"
          >
            <div>
              <span className="text-2xl font-black text-cyan-400/40 font-mono block mb-2">01</span>
              <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl w-fit mb-3">
                <PhoneCall className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1 font-heading">24/7 AI Voice Receptionist</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Answers inbound calls in &lt;2 seconds with custom brand voice, emergency triage, and instant calendar slot booking.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800">
              <span className="text-[10px] font-mono text-cyan-400 font-semibold block">
                Outcome: Zero missed inbound calls.
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 relative flex flex-col justify-between hover:border-cyan-500/40 transition shadow-lg"
          >
            <div>
              <span className="text-2xl font-black text-cyan-400/40 font-mono block mb-2">02</span>
              <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl w-fit mb-3">
                <Bot className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1 font-heading">Web Chat &amp; Instant SMS</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Engages web traffic instantly (&lt;60s response), qualifies lead inquiries, and converts visitors into booked appointments.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800">
              <span className="text-[10px] font-mono text-cyan-400 font-semibold block">
                Outcome: Instant speed-to-lead.
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 relative flex flex-col justify-between hover:border-cyan-500/40 transition shadow-lg"
          >
            <div>
              <span className="text-2xl font-black text-cyan-400/40 font-mono block mb-2">03</span>
              <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl w-fit mb-3">
                <Star className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1 font-heading">Reactivation &amp; Review Engine</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Re-engages dormant lead databases and automatically triggers 5-star Google review campaigns post-service.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800">
              <span className="text-[10px] font-mono text-cyan-400 font-semibold block">
                Outcome: $4k-$12k dormant pipeline.
              </span>
            </div>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            whileHover={{ y: -6 }}
            className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 relative flex flex-col justify-between hover:border-cyan-500/40 transition shadow-lg"
          >
            <div>
              <span className="text-2xl font-black text-cyan-400/40 font-mono block mb-2">04</span>
              <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-xl w-fit mb-3">
                <Layers className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-white mb-1 font-heading">CRM &amp; Workflow Central</h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Centralizes all lead data, messaging, appointment reminders, and dispatch logistics into one unified dashboard.
              </p>
            </div>
            <div className="mt-4 pt-3 border-t border-slate-800">
              <span className="text-[10px] font-mono text-cyan-400 font-semibold block">
                Outcome: Complete operational clarity.
              </span>
            </div>
          </motion.div>
        </motion.div>
      </motion.section>

      {/* SOCIAL PROOF / PILOT RESULTS */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-4">
              <span className="text-xs font-mono font-bold uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/30 px-3 py-1 rounded-full">
                PILOT CASE RESULTS
              </span>
              <h3 className="text-2xl font-bold text-white font-heading">
                Newport Beach Med Spa Pilot Outcome
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Our pilot partner, a high-volume aesthetic practice in Newport Beach, deployed the full AI Revenue Operations Stack to handle after-hours inquiries and missed call follow-up.
              </p>

              <div className="pt-2">
                <button
                  onClick={onOpenCaseStudies}
                  className="px-4 py-2.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 font-bold text-xs rounded-xl transition flex items-center gap-2 cursor-pointer"
                >
                  <Award className="w-4 h-4 text-cyan-400" />
                  <span>Explore All Case Studies &amp; Outcomes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="bg-slate-950 p-5 rounded-2xl border border-cyan-500/20 text-center">
                <span className="text-2xl sm:text-3xl font-black text-cyan-400 font-mono block">
                  <AnimatedCounter value={17} />
                </span>
                <span className="text-xs text-slate-300 font-medium">Missed Consults Recovered</span>
                <span className="text-[10px] text-slate-400 block mt-1">First 30 Days</span>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-emerald-500/20 text-center">
                <span className="text-2xl sm:text-3xl font-black text-emerald-400 font-mono block">
                  <AnimatedCounter value={4200} prefix="$" />
                </span>
                <span className="text-xs text-slate-300 font-medium">Re-Booked Revenue</span>
                <span className="text-[10px] text-slate-400 block mt-1">Zero Added Ad Spend</span>
              </div>

              <div className="bg-slate-950 p-5 rounded-2xl border border-slate-800 text-center">
                <span className="text-2xl sm:text-3xl font-black text-blue-400 font-mono block">&lt;45s</span>
                <span className="text-xs text-slate-300 font-medium">Avg Lead Response</span>
                <span className="text-[10px] text-slate-400 block mt-1">Eng &amp; Spa Support</span>
              </div>
            </div>
          </div>
        </div>
      </motion.section>

      {/* FAQ SECTION */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <FaqSection />
      </motion.section>

      {/* BOTTOM HERO CTA BANNER */}
      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        variants={fadeInUp}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-700 rounded-3xl p-8 sm:p-12 text-center text-slate-950 shadow-2xl relative overflow-hidden">
          <div className="max-w-3xl mx-auto space-y-6 relative z-10">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950 tracking-tight font-heading">
              Stop Losing Leads to Voicemail. Let's Build Your AI Ops Stack.
            </h2>
            <p className="text-sm sm:text-base font-medium text-slate-900 max-w-xl mx-auto">
              We analyze your current lead intake, identify your revenue leaks, and build a customized done-for-you automation layer starting at {config.startingPrice}.
            </p>
            <div className="pt-2">
              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setActiveTab('contact')}
                className="px-8 py-4 bg-slate-950 hover:bg-slate-900 text-cyan-300 hover:text-cyan-200 font-extrabold text-sm rounded-xl shadow-2xl transition cursor-pointer inline-flex items-center gap-2"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                <span>Apply for a Free Revenue Audit</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </div>
          </div>
        </div>
      </motion.section>
    </div>
  );
};
