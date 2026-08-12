import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Maximize2,
  Minimize2,
  Sparkles,
  PhoneCall,
  Zap,
  TrendingUp,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowRight,
  Sliders,
  DollarSign,
  Layers,
  CalendarCheck,
  Bot,
  Star,
  Award,
  ShieldCheck,
  FileText
} from 'lucide-react';
import { AgencyConfig, PageSection } from '../types';
import { pricingTiersData } from '../config/agencyData';
import { AnimatedCounter } from './AnimatedCounter';

interface PitchDeckPageProps {
  config: AgencyConfig;
  setActiveTab: (tab: PageSection) => void;
}

export const PitchDeckPage: React.FC<PitchDeckPageProps> = ({ config, setActiveTab }) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Interactive Exposure Score State (Slide 3)
  const [phoneScore, setPhoneScore] = useState(4);
  const [speedScore, setSpeedScore] = useState(3);
  const [schedScore, setSchedScore] = useState(5);
  const [reactScore, setReactScore] = useState(2);
  const totalExposureScore = phoneScore + speedScore + schedScore + reactScore;

  // Interactive ROI Worksheet State (Slide 6)
  const [roiMissedCalls, setRoiMissedCalls] = useState(40);
  const [roiLeadValue, setRoiLeadValue] = useState(500);
  const [roiCloseRate, setRoiCloseRate] = useState(25);
  const roiMonthlyRecovery = Math.round(roiMissedCalls * (roiCloseRate / 100) * roiLeadValue);

  // Keyboard Navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === 'Space') {
        setCurrentSlide((prev) => Math.min(prev + 1, 7));
      } else if (e.key === 'ArrowLeft') {
        setCurrentSlide((prev) => Math.max(prev - 1, 0));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const totalSlides = 8;

  const nextSlide = () => setCurrentSlide((prev) => Math.min(prev + 1, totalSlides - 1));
  const prevSlide = () => setCurrentSlide((prev) => Math.max(prev - 1, 0));

  const toggleFullscreen = () => {
    const element = document.getElementById('pitch-deck-container');
    if (!isFullscreen && element) {
      if (element.requestFullscreen) {
        element.requestFullscreen();
      }
      setIsFullscreen(true);
    } else {
      if (document.exitFullscreen) {
        document.exitFullscreen();
      }
      setIsFullscreen(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
  };

  return (
    <div className="space-y-8 pb-16">
      {/* Top Deck Header */}
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 px-4">
        <div>
          <div className="flex items-center gap-2 text-cyan-400 text-xs font-mono font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            <span>INTERACTIVE SALES PITCH DECK</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
            {config.agencyName} Growth Blueprint
          </h1>
        </div>

        {/* Slide Counter & Presenter Controls */}
        <div className="flex items-center gap-3 bg-slate-900/90 border border-slate-800 p-2 rounded-2xl">
          <button
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-400/50 disabled:opacity-30 text-slate-200 transition cursor-pointer"
            title="Previous Slide (Left Arrow)"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-slate-300 px-2">
            SLIDE <span className="text-cyan-400">{currentSlide + 1}</span> / {totalSlides}
          </span>

          <button
            onClick={nextSlide}
            disabled={currentSlide === totalSlides - 1}
            className="p-2 rounded-xl bg-slate-950 border border-slate-800 hover:border-cyan-400/50 disabled:opacity-30 text-slate-200 transition cursor-pointer"
            title="Next Slide (Right Arrow)"
          >
            <ChevronRight className="w-4 h-4" />
          </button>

          <button
            onClick={toggleFullscreen}
            className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 hover:bg-cyan-500/20 transition cursor-pointer"
            title="Fullscreen Presenter Mode"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Slide Navigation Thumbnails Bar */}
      <div className="max-w-6xl mx-auto px-4 overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-2 min-w-max pb-2">
          {[
            '01. Cover',
            '02. $10k Leak',
            '03. Exposure Score',
            '04. AI Growth Flow™',
            '05. AI Voice Receptionist',
            '06. Financial ROI',
            '07. Investment Tiers',
            '08. Next Steps',
          ].map((title, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentSlide(idx)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-mono font-bold transition cursor-pointer ${
                currentSlide === idx
                  ? 'bg-cyan-500 text-slate-950 shadow-lg shadow-cyan-500/25'
                  : 'bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-slate-200'
              }`}
            >
              {title}
            </button>
          ))}
        </div>
      </div>

      {/* Main Slide Viewer Container */}
      <div
        id="pitch-deck-container"
        className="max-w-6xl mx-auto px-4"
      >
        <div className="bg-[#050D1A] border border-cyan-500/30 rounded-3xl min-h-[580px] p-6 sm:p-12 relative overflow-hidden shadow-2xl flex flex-col justify-between">
          {/* Ambient Background Glow Effects */}
          <div className="absolute -top-32 -right-32 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

          {/* Slide Top Branding Header */}
          <div className="flex items-center justify-between border-b border-slate-800/80 pb-4 relative z-10">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-black font-mono text-sm">
                M
              </div>
              <div>
                <span className="text-xs font-bold text-white font-heading uppercase tracking-wider block">
                  {config.agencyName}
                </span>
                <span className="text-[10px] text-slate-400 font-mono">Turnkey AI Business Operating System</span>
              </div>
            </div>

            <div className="text-right">
              <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-widest px-2.5 py-1 rounded bg-cyan-500/10 border border-cyan-500/20">
                AI GROWTH BLUEPRINT &amp; ROI PROPOSAL
              </span>
            </div>
          </div>

          {/* Slide Content Area */}
          <div className="my-8 relative z-10 flex-1 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide}
                initial={{ opacity: 0, x: 30 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -30 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="w-full"
              >
                {/* SLIDE 1: COVER SLIDE */}
                {currentSlide === 0 && (
                  <div className="text-center space-y-6 max-w-3xl mx-auto py-8">
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 text-xs font-mono font-bold uppercase">
                      <Zap className="w-3.5 h-3.5 text-cyan-400 animate-pulse" />
                      <span>TURNKEY AI OPERATING SYSTEM FOR LOCAL BUSINESSES</span>
                    </div>

                    <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-heading leading-tight">
                      Stop Losing Leads.{' '}
                      <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-400">
                        Start Automating Growth.
                      </span>
                    </h1>

                    <p className="text-sm sm:text-lg text-slate-300 max-w-2xl mx-auto font-normal leading-relaxed">
                      Capture, qualify, and book every inbound lead 24/7. Deploy a fully automated AI Voice Receptionist, speed-to-lead workflows, and review engines in under 14 days.
                    </p>

                    <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
                      <button
                        onClick={nextSlide}
                        className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl shadow-cyan-500/25 transition flex items-center gap-2 cursor-pointer"
                      >
                        <span>Begin Blueprint Presentation</span>
                        <ArrowRight className="w-4 h-4 text-slate-950" />
                      </button>

                      <button
                        onClick={() => setActiveTab('contact')}
                        className="px-6 py-4 bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-slate-200 font-bold text-sm rounded-xl transition flex items-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-cyan-400" />
                        <span>Claim Your Free AI Audit</span>
                      </button>
                    </div>

                    <div className="pt-8 border-t border-slate-800/80 grid grid-cols-3 gap-2 text-xs font-mono text-slate-400 max-w-xl mx-auto">
                      <div>⚡ &lt;2-Sec Answer Speed</div>
                      <div>🌙 24/7 Always-On</div>
                      <div>🚀 10–14 Day DFY Setup</div>
                    </div>
                  </div>
                )}

                {/* SLIDE 2: THE $10,000 LEAK (THE PROBLEM) */}
                {currentSlide === 1 && (
                  <div className="space-y-6 max-w-4xl mx-auto">
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-red-400 font-bold uppercase tracking-widest bg-red-500/10 px-3 py-1 rounded border border-red-500/20">
                        THE STATUS QUO LOSS-AVERSION MATRIX
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                        In Today's Market, Buyers Choose the First Business That Responds.
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300">
                        Inbound inquiries shouldn’t go to voicemail or sit in an inbox for hours. Every missed call, delayed email response, or unhandled after-hours query is cash handed directly to your competitors.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                      <div className="p-6 bg-slate-950 border border-red-500/30 rounded-2xl space-y-3 relative group">
                        <div className="w-10 h-10 rounded-xl bg-red-500/10 text-red-400 flex items-center justify-center font-bold">
                          62%
                        </div>
                        <h3 className="text-base font-bold text-white font-heading">Missed After-Hours Calls</h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          62% of calls to local businesses go unanswered after hours or during peak front desk procedure shifts.
                        </p>
                      </div>

                      <div className="p-6 bg-slate-950 border border-amber-500/30 rounded-2xl space-y-3 relative group">
                        <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 flex items-center justify-center font-bold">
                          -80%
                        </div>
                        <h3 className="text-base font-bold text-white font-heading">Response Delay Penalty</h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Speed-to-lead drops by 80% if response time exceeds 5 minutes. Prospects move to the next provider on Google.
                        </p>
                      </div>

                      <div className="p-6 bg-slate-950 border border-slate-800 rounded-2xl space-y-3 relative group">
                        <div className="w-10 h-10 rounded-xl bg-cyan-500/10 text-cyan-400 flex items-center justify-center font-bold">
                          Friction
                        </div>
                        <h3 className="text-base font-bold text-white font-heading">Booking Friction</h3>
                        <p className="text-xs text-slate-300 leading-relaxed">
                          Manual back-and-forth phone tag leads to missing client details, double-booking, and high consultation no-shows.
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* SLIDE 3: YOUR AUDIT EXPOSURE SCORE */}
                {currentSlide === 2 && (
                  <div className="space-y-6 max-w-4xl mx-auto">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                      <div>
                        <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded border border-cyan-500/20">
                          AUDIT FINDINGS CARD
                        </span>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading mt-1">
                          Calculate Your Revenue Exposure Score
                        </h2>
                      </div>

                      <div className="bg-slate-950 border border-cyan-500/40 px-6 py-3 rounded-2xl text-center">
                        <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">
                          Total Exposure Score
                        </span>
                        <p className="text-2xl font-black text-cyan-400 font-mono">
                          <AnimatedCounter value={totalExposureScore} /> / 40
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 bg-slate-950 p-6 rounded-2xl border border-slate-800">
                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-bold text-white uppercase">
                            1. Phone &amp; Call Handling (/10):
                          </label>
                          <span className="text-xs font-bold text-cyan-400 font-mono">{phoneScore}/10</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={phoneScore}
                          onChange={(e) => setPhoneScore(Number(e.target.value))}
                          className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">
                          1 = All calls hit voicemail after 5pm; 10 = Instant &lt;2s answering 24/7
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-bold text-white uppercase">
                            2. Speed-to-Lead (/10):
                          </label>
                          <span className="text-xs font-bold text-cyan-400 font-mono">{speedScore}/10</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={speedScore}
                          onChange={(e) => setSpeedScore(Number(e.target.value))}
                          className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">
                          1 = Follow up in hours/days; 10 = Instant SMS response &lt;60s
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-bold text-white uppercase">
                            3. Scheduling &amp; Calendar (/10):
                          </label>
                          <span className="text-xs font-bold text-cyan-400 font-mono">{schedScore}/10</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={schedScore}
                          onChange={(e) => setSchedScore(Number(e.target.value))}
                          className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">
                          1 = Manual call back required; 10 = Direct 24/7 calendar slot locking
                        </p>
                      </div>

                      <div>
                        <div className="flex justify-between items-center mb-1">
                          <label className="text-xs font-bold text-white uppercase">
                            4. Database Reactivation (/10):
                          </label>
                          <span className="text-xs font-bold text-cyan-400 font-mono">{reactScore}/10</span>
                        </div>
                        <input
                          type="range"
                          min="1"
                          max="10"
                          value={reactScore}
                          onChange={(e) => setReactScore(Number(e.target.value))}
                          className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg"
                        />
                        <p className="text-[10px] text-slate-400 mt-1">
                          1 = Past leads sit cold; 10 = Automated 90-day win-back SMS flows
                        </p>
                      </div>
                    </div>

                    <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl text-xs text-slate-300 flex items-center justify-between">
                      <span>
                        {totalExposureScore < 20
                          ? '🚨 HIGH EXPOSURE: Significant revenue is leaking to local competitors daily.'
                          : '⚠️ MODERATE EXPOSURE: Opportunities exist to automate speed-to-lead and voice intake.'}
                      </span>
                      <button
                        onClick={nextSlide}
                        className="text-cyan-400 font-bold hover:underline flex items-center gap-1 cursor-pointer flex-shrink-0"
                      >
                        <span>See The AI Solution</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                {/* SLIDE 4: THE SOLUTION — THE AI GROWTH FLOW™ */}
                {currentSlide === 3 && (
                  <div className="space-y-6 max-w-5xl mx-auto">
                    <div className="space-y-2 text-center">
                      <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded border border-cyan-500/20">
                        ARCHITECTURE MAP
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                        The AI Growth Flow™ — End-to-End Automation
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300">
                        10-Stage seamless workflow converting raw traffic into repeat client revenue on autopilot.
                      </p>
                    </div>

                    {/* Flow Steps Horizontal Grid */}
                    <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 pt-2">
                      {[
                        { step: '01', name: 'Traffic Inbound', desc: 'Ads, Google, Yelp, Calls' },
                        { step: '02', name: 'Lead Capture', desc: 'Phone, Web Form, DM' },
                        { step: '03', name: 'AI Response', desc: '<2s Voice / <60s Text' },
                        { step: '04', name: 'Qualification', desc: 'Bilingual AI Triage' },
                        { step: '05', name: 'Auto Booking', desc: 'Calendar Slot Lock' },
                        { step: '06', name: 'Reminders', desc: 'SMS Anti-No-Show' },
                        { step: '07', name: 'Service', desc: 'In-Clinic Treatment' },
                        { step: '08', name: 'Review Engine', desc: 'Automated 5-Star SMS' },
                        { step: '09', name: 'Reactivation', desc: '90-Day VIP Win-Back' },
                        { step: '10', name: 'CRM Dispatch', desc: 'Central Command Log' },
                      ].map((s, idx) => (
                        <div
                          key={idx}
                          className="bg-slate-950 p-3 rounded-xl border border-slate-800 hover:border-cyan-500/40 transition text-center space-y-1"
                        >
                          <span className="text-[10px] font-mono text-cyan-400 font-bold block">{s.step}</span>
                          <h4 className="text-xs font-bold text-white font-heading">{s.name}</h4>
                          <p className="text-[9px] text-slate-400">{s.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SLIDE 5: ANCHOR PRODUCT — 24/7 AI VOICE RECEPTIONIST */}
                {currentSlide === 4 && (
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center max-w-4xl mx-auto">
                    <div className="lg:col-span-7 space-y-4">
                      <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded border border-cyan-500/20">
                        ANCHOR PRODUCT
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                        24/7 Inbound AI Voice Receptionist
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                        Sounds remarkably human. Answers every inbound call on the first ring, handles emergency triage, answers service questions, and locks appointments directly into your calendar.
                      </p>

                      <div className="space-y-2 pt-2 text-xs text-slate-200">
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          <span>Answers phone calls in under 2 seconds</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          <span>Natural, human-like voice tone in English &amp; Spanish</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          <span>Emergency triage &amp; live calendar slot locking</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 text-cyan-400" />
                          <span>Automatic CRM call summary logging (&lt;30 words)</span>
                        </div>
                      </div>
                    </div>

                    {/* iPhone Graphic Mockup */}
                    <div className="lg:col-span-5 flex justify-center">
                      <div className="w-64 bg-slate-950 border-4 border-slate-800 rounded-[36px] p-4 shadow-2xl relative">
                        <div className="w-20 h-4 bg-slate-800 rounded-full mx-auto mb-6" />
                        <div className="text-center space-y-4 py-4">
                          <div className="w-16 h-16 rounded-full bg-cyan-500/20 border-2 border-cyan-400 flex items-center justify-center mx-auto text-cyan-400 animate-pulse">
                            <PhoneCall className="w-8 h-8" />
                          </div>
                          <div>
                            <p className="text-xs font-mono text-cyan-400 uppercase font-bold">INBOUND CALL ANSWERED</p>
                            <h4 className="text-sm font-bold text-white mt-1">AI Receptionist Live</h4>
                            <p className="text-[10px] text-slate-400 font-mono mt-0.5">00:14 • 100% Automated</p>
                          </div>
                          <div className="p-3 bg-slate-900 rounded-xl text-left text-[10px] text-slate-300 font-mono border border-slate-800">
                            "Thanks for calling Newport Med Spa! I can help you schedule a Botox or HydraFacial appointment right now. What day works best?"
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SLIDE 6: ESTIMATED FINANCIAL ROI WORKSHEET */}
                {currentSlide === 5 && (
                  <div className="space-y-6 max-w-4xl mx-auto">
                    <div className="space-y-2">
                      <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded border border-cyan-500/20">
                        FINANCIAL BREAKDOWN CARD
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                        Estimated Financial ROI Worksheet
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-slate-950 p-6 rounded-2xl border border-slate-800 font-mono">
                      <div className="lg:col-span-7 space-y-4 text-xs">
                        <div>
                          <div className="flex justify-between text-slate-300 mb-1">
                            <span>1. Estimated Missed Calls/Mo:</span>
                            <span className="text-cyan-400 font-bold">{roiMissedCalls} calls</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="150"
                            value={roiMissedCalls}
                            onChange={(e) => setRoiMissedCalls(Number(e.target.value))}
                            className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-slate-300 mb-1">
                            <span>2. Average Job / Lead Value:</span>
                            <span className="text-cyan-400 font-bold">${roiLeadValue}</span>
                          </div>
                          <input
                            type="range"
                            min="150"
                            max="2000"
                            step="50"
                            value={roiLeadValue}
                            onChange={(e) => setRoiLeadValue(Number(e.target.value))}
                            className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg"
                          />
                        </div>

                        <div>
                          <div className="flex justify-between text-slate-300 mb-1">
                            <span>3. Close Rate Percentage:</span>
                            <span className="text-cyan-400 font-bold">{roiCloseRate}%</span>
                          </div>
                          <input
                            type="range"
                            min="10"
                            max="50"
                            step="5"
                            value={roiCloseRate}
                            onChange={(e) => setRoiCloseRate(Number(e.target.value))}
                            className="w-full accent-cyan-400 h-2 bg-slate-800 rounded-lg"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-5 bg-slate-900 p-6 rounded-xl border border-cyan-500/30 text-center space-y-3">
                        <span className="text-[10px] text-slate-400 uppercase font-bold block">
                          4. Estimated Monthly Recovery
                        </span>
                        <p className="text-3xl font-black text-emerald-400">
                          <AnimatedCounter value={roiMonthlyRecovery} prefix="$" suffix="/mo" />
                        </p>
                        <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-300">
                          Target Payback Window: <strong className="text-cyan-400">&lt; 30 Days</strong>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {/* SLIDE 7: RECOMMENDED TIER & INVESTMENT */}
                {currentSlide === 6 && (
                  <div className="space-y-6 max-w-5xl mx-auto">
                    <div className="space-y-2 text-center">
                      <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded border border-cyan-500/20">
                        TRANSPARENT INVESTMENT TIERS
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
                        Choose Your AI Operating System Tier
                      </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      {pricingTiersData.map((tier) => (
                        <div
                          key={tier.id}
                          className={`bg-slate-950 p-5 rounded-2xl border flex flex-col justify-between transition ${
                            tier.popular
                              ? 'border-cyan-400 shadow-xl shadow-cyan-500/10'
                              : 'border-slate-800 hover:border-slate-700'
                          }`}
                        >
                          <div>
                            {tier.badge && (
                              <span className="text-[9px] font-mono font-bold text-cyan-400 uppercase bg-cyan-500/10 px-2 py-0.5 rounded block w-fit mb-2">
                                {tier.badge}
                              </span>
                            )}
                            <h3 className="text-sm font-bold text-white font-heading">{tier.name}</h3>
                            <div className="my-2">
                              <span className="text-xs text-slate-400 block font-mono">Setup: {tier.setupFee}</span>
                              <span className="text-lg font-black text-cyan-400 font-mono">{tier.monthlyFee}</span>
                            </div>

                            <ul className="space-y-1.5 pt-2 text-[11px] text-slate-300 border-t border-slate-800/80">
                              {tier.features.map((f, i) => (
                                <li key={i} className="flex items-start gap-1.5">
                                  <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 flex-shrink-0 mt-0.5" />
                                  <span>{f}</span>
                                </li>
                              ))}
                            </ul>
                          </div>

                          <div className="mt-4 pt-2">
                            <button
                              onClick={() => setActiveTab('contact')}
                              className="w-full py-2 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl transition cursor-pointer"
                            >
                              {tier.ctaText}
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* SLIDE 8: NEXT STEPS & KICKOFF */}
                {currentSlide === 7 && (
                  <div className="text-center space-y-6 max-w-2xl mx-auto py-4">
                    <span className="text-xs font-mono text-cyan-400 font-bold uppercase tracking-widest bg-cyan-500/10 px-3 py-1 rounded border border-cyan-500/20">
                      ONBOARDING BLUEPRINT
                    </span>
                    <h2 className="text-2xl sm:text-4xl font-extrabold text-white font-heading">
                      Ready to Automate Your Business Growth?
                    </h2>

                    <div className="space-y-3 text-left max-w-md mx-auto">
                      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 font-bold font-mono flex items-center justify-center flex-shrink-0">
                          1
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white font-heading">Sign Proposal &amp; Onboarding Form</h4>
                          <p className="text-[10px] text-slate-400">Lock in your build slot &amp; intake details.</p>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 font-bold font-mono flex items-center justify-center flex-shrink-0">
                          2
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white font-heading">10–14 Day Tech Build &amp; Custom Testing</h4>
                          <p className="text-[10px] text-slate-400">Done-for-you voice/chat prompt engineering &amp; CRM sync.</p>
                        </div>
                      </div>

                      <div className="p-4 bg-slate-950 border border-slate-800 rounded-xl flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-cyan-500/20 text-cyan-400 font-bold font-mono flex items-center justify-center flex-shrink-0">
                          3
                        </div>
                        <div>
                          <h4 className="text-xs font-bold text-white font-heading">Staff Training &amp; Official Launch</h4>
                          <p className="text-[10px] text-slate-400">Turn on 24/7 AI coverage &amp; watch leads book automatically.</p>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4">
                      <button
                        onClick={() => setActiveTab('contact')}
                        className="px-8 py-4 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-sm rounded-xl shadow-xl shadow-cyan-500/25 transition inline-flex items-center gap-2 cursor-pointer"
                      >
                        <Sparkles className="w-4 h-4 text-slate-950" />
                        <span>Schedule My Free AI Audit Now</span>
                        <ArrowRight className="w-4 h-4 text-slate-950" />
                      </button>
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slide Footer Bar */}
          <div className="flex items-center justify-between border-t border-slate-800/80 pt-4 relative z-10 text-xs text-slate-400 font-mono">
            <span>Mohonto Agency Operating Framework</span>
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="hover:text-cyan-400 disabled:opacity-30 cursor-pointer"
              >
                Previous
              </button>
              <span>•</span>
              <button
                onClick={nextSlide}
                disabled={currentSlide === totalSlides - 1}
                className="hover:text-cyan-400 disabled:opacity-30 cursor-pointer"
              >
                Next
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
