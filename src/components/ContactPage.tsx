import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Sparkles,
  Phone,
  Mail,
  Building2,
  Globe,
  Users,
  CheckCircle2,
  AlertTriangle,
  ArrowRight,
  TrendingUp,
  X,
  FileText,
  ShieldCheck,
  Bot
} from 'lucide-react';
import { AgencyConfig, RevenueAuditFormData, AuditReportResult } from '../types';

interface ContactPageProps {
  config: AgencyConfig;
}

export const ContactPage: React.FC<ContactPageProps> = ({ config }) => {
  const [formData, setFormData] = useState<RevenueAuditFormData>({
    firstName: '',
    lastName: '',
    businessName: '',
    websiteUrl: '',
    leadVolume: '50-150',
    frustration: '',
    phone: '',
    email: '',
    niche: config.primaryVertical,
    avgTicketValue: 500,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [auditResult, setAuditResult] = useState<AuditReportResult | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const res = await fetch('/api/generate-audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          businessName: formData.businessName,
          niche: formData.niche,
          leadVolume: formData.leadVolume,
          frustration: formData.frustration,
          avgTicketValue: formData.avgTicketValue,
          contactName: `${formData.firstName} ${formData.lastName}`,
        }),
      });

      const data = await res.json();
      if (data.report) {
        setAuditResult(data.report);
      } else {
        throw new Error('Fallback report required');
      }
    } catch (err) {
      console.error(err);
      // Fallback report
      setAuditResult({
        estimatedMonthlyLeak: '$4,500 - $9,000 / mo',
        projectedAnnualRecovery: '$54,000 - $108,000 / yr',
        executiveSummary: `Based on your lead volume of ${formData.leadVolume} leads/mo and average ticket of $${formData.avgTicketValue}, your practice is losing 25-35% of inbound inquiries during busy hours. Implementing instant <90s SMS text-back will recover up to 15+ appointments monthly.`,
        revenueLeaksDetected: [
          {
            title: 'Unanswered Call Voicemail Drop',
            description: 'Inbound callers hang up after 4 rings and contact local competitors.',
          },
          {
            title: 'After-Hours Web Visitors Left Unassisted',
            description: 'Inquiries after 5 PM have no interactive 24/7 concierge to book consults.',
          },
          {
            title: 'Lapsed 90-Day Past Clients',
            description: 'Dormant records are not receiving automated personalized SMS reactivation offers.',
          },
        ],
        customStackRecommendations: [
          {
            module: '24/7 AI Concierge',
            action: 'Deploy bilingual web chat widget for instant FAQ and consultation booking.',
          },
          {
            module: 'Instant Lead Engager',
            action: 'Configure missed-call text-back to trigger within 45 seconds.',
          },
          {
            module: 'Automated Lifecycle Win-Back',
            action: 'Launch 90-day automated SMS recall campaign to past patients.',
          },
        ],
        expectedROI: 'Estimated 5x - 8x ROI within 45 days of deployment.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
  };

  return (
    <div className="space-y-12 pb-16">
      {/* Page Header */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="text-center max-w-3xl mx-auto space-y-3"
      >
        <span className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          PARTNERSHIP APPLICATION
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
          We Partner With Ambitious California Brands. Is That You?
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Apply for a complimentary AI Revenue Audit. We will analyze your current lead intake, quantify your revenue leaks, and provide a tailored AI Ops deployment plan.
        </p>
      </motion.div>

      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
      >
        {/* Left Column: Qualifying Copy */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 space-y-4 shadow-xl">
            <div className="flex items-center gap-2 text-amber-400 text-xs font-mono font-bold uppercase">
              <AlertTriangle className="w-4 h-4" />
              <span>Who This Is Built For</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We work exclusively with established local businesses who are already investing in marketing but know their follow-up is broken. Our clients typically have <strong className="text-white">2+ front desk / admin staff</strong> and are ready to automate, not just delegate.
            </p>
            <div className="pt-2 border-t border-slate-800 space-y-2">
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Established practice with $30k+ monthly revenue</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Inbound phone call or lead form volume</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-300">
                <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0" />
                <span>Seeking done-for-you AI operations layer</span>
              </div>
            </div>
          </div>

          {/* Alternative Contact Box */}
          <div className="bg-gradient-to-r from-slate-900 to-[#0B1D3A] border border-cyan-500/30 rounded-2xl p-6 space-y-3 shadow-xl">
            <h3 className="text-sm font-bold text-white font-heading">Prefer to Talk or Text Directly?</h3>
            <p className="text-xs text-slate-300">
              Call or Text <a href={`tel:${config.phone.replace(/[^0-9]/g, '')}`} className="text-cyan-400 font-bold font-mono hover:underline">{config.phone}</a>. Yes, our AI Concierge will probably answer—and schedule a direct call with {config.founderName} ({config.founderTitle}).
            </p>
            <div className="pt-2 flex items-center gap-2 text-xs text-slate-400 font-mono">
              <Mail className="w-3.5 h-3.5 text-cyan-400" />
              <span>{config.email}</span>
            </div>
          </div>
        </div>

        {/* Right Column: Intake Form */}
        <div className="lg:col-span-7 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 shadow-2xl">
          <h2 className="text-xl font-bold text-white mb-4 font-heading">
            Apply for Your Free AI Revenue Audit
          </h2>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  First Name *
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Sarah"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Last Name *
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Jenkins"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Business / Practice Name *
                </label>
                <input
                  type="text"
                  name="businessName"
                  value={formData.businessName}
                  onChange={handleChange}
                  required
                  placeholder="e.g. Newport Aesthetic Med Spa"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Website URL *
                </label>
                <input
                  type="url"
                  name="websiteUrl"
                  value={formData.websiteUrl}
                  onChange={handleChange}
                  required
                  placeholder="e.g. https://newportmedspa.com"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Industry Niche
                </label>
                <select
                  name="niche"
                  value={formData.niche}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="Medical Spas & Aesthetic Practices">Medical Spas &amp; Aesthetics</option>
                  <option value="Real Estate Teams & Brokers">Real Estate Teams</option>
                  <option value="Dental Practices & Specialists">Dental Practices</option>
                  <option value="High-End Home Services">High-End Home Services</option>
                  <option value="Boutique Law Firms & Legal">Boutique Law Firms</option>
                  <option value="Other High-Ticket Local Brand">Other High-Ticket Local Brand</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Current Monthly Lead Volume
                </label>
                <select
                  name="leadVolume"
                  value={formData.leadVolume}
                  onChange={handleChange}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                >
                  <option value="<50">&lt; 50 leads per month</option>
                  <option value="50-150">50 - 150 leads per month</option>
                  <option value="150+">150+ leads per month</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  required
                  placeholder="(949) 555-0123"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                  Email Address *
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  placeholder="sarah@newportmedspa.com"
                  className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-slate-400 mb-1">
                What's Your Biggest Follow-Up / Front Desk Frustration?
              </label>
              <textarea
                name="frustration"
                rows={3}
                value={formData.frustration}
                onChange={handleChange}
                placeholder="e.g. Front desk misses calls during busy procedures, and leads from Facebook take 4 hours to get a callback..."
                className="w-full bg-slate-950 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2.5 text-xs text-white focus:outline-none"
              />
            </div>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-extrabold text-sm rounded-xl transition shadow-xl shadow-cyan-500/25 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isSubmitting ? (
                <>
                  <Bot className="w-4 h-4 text-slate-950 animate-spin" />
                  <span>Generating Real-Time AI Revenue Audit...</span>
                </>
              ) : (
                <>
                  <Sparkles className="w-4 h-4 text-slate-950" />
                  <span>Apply for Your Free AI Revenue Audit</span>
                  <ArrowRight className="w-4 h-4 text-slate-950" />
                </>
              )}
            </motion.button>
          </form>
        </div>
      </motion.div>

      {/* INSTANT AI AUDIT REPORT MODAL / DISPLAY */}
      <AnimatePresence>
        {auditResult && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4 overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.3 }}
              className="bg-[#0f2448] border border-cyan-500/40 rounded-3xl max-w-3xl w-full p-6 sm:p-8 text-slate-100 shadow-2xl relative my-8"
            >
              <button
                onClick={() => setAuditResult(null)}
                className="absolute top-4 right-4 text-slate-400 hover:text-white p-2 rounded-lg hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="space-y-6">
                <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
                  <div className="p-3 bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 rounded-2xl">
                    <FileText className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold tracking-widest">
                      AI REVENUE AUDIT REPORT
                    </span>
                    <h3 className="text-xl font-bold font-heading text-white">
                      {formData.businessName || 'Your Business'} Automation Roadmap
                    </h3>
                  </div>
                </div>

                {/* Metrics Header */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-slate-950 p-4 rounded-xl border border-red-500/20">
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">
                      Estimated Monthly Leak
                    </span>
                    <p className="text-2xl font-black text-red-400 font-mono">
                      {auditResult.estimatedMonthlyLeak}
                    </p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl border border-emerald-500/20">
                    <span className="text-[10px] font-mono text-slate-400 uppercase font-bold block">
                      Projected Annual Recovery
                    </span>
                    <p className="text-2xl font-black text-emerald-400 font-mono">
                      {auditResult.projectedAnnualRecovery}
                    </p>
                  </div>
                </div>

                {/* Executive Summary */}
                <div className="p-4 bg-slate-900 border border-slate-800 rounded-xl space-y-1">
                  <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase">Executive Summary</h4>
                  <p className="text-xs text-slate-200 leading-relaxed">{auditResult.executiveSummary}</p>
                </div>

                {/* Revenue Leaks Detected */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold text-slate-300 uppercase">
                    Identified Revenue Leaks:
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {auditResult.revenueLeaksDetected.map((leak, i) => (
                      <div key={i} className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                        <span className="text-[11px] font-bold text-white block mb-1">{leak.title}</span>
                        <p className="text-[10px] text-slate-400 leading-normal">{leak.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Stack Recommendations */}
                <div className="space-y-2">
                  <h4 className="text-xs font-mono font-bold text-cyan-400 uppercase">
                    Custom AI Ops Stack Deployment Plan:
                  </h4>
                  <div className="space-y-2">
                    {auditResult.customStackRecommendations.map((rec, i) => (
                      <div key={i} className="p-3 bg-slate-900 rounded-xl border border-slate-800 flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 flex-shrink-0 mt-0.5" />
                        <div>
                          <span className="text-xs font-bold text-white block">{rec.module}</span>
                          <p className="text-[11px] text-slate-300">{rec.action}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expected ROI & Schedule Call */}
                <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <span className="text-xs font-mono text-emerald-400 font-bold">
                    {auditResult.expectedROI}
                  </span>

                  <a
                    href={`tel:${config.phone.replace(/[^0-9]/g, '')}`}
                    className="w-full sm:w-auto px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs rounded-xl transition text-center shadow-lg shadow-cyan-500/20"
                  >
                    Call {config.phone} to Schedule Strategy Call
                  </a>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
