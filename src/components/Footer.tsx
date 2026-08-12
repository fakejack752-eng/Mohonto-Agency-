import React, { useState } from 'react';
import { Bot, Phone, Mail, Shield, X } from 'lucide-react';
import { AgencyConfig, PageSection } from '../types';

interface FooterProps {
  config: AgencyConfig;
  setActiveTab: (tab: PageSection) => void;
}

export const Footer: React.FC<FooterProps> = ({ config, setActiveTab }) => {
  const [privacyOpen, setPrivacyOpen] = useState(false);

  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                <Bot className="w-4 h-4" />
              </div>
              <span className="font-heading font-bold text-white text-base">
                {config.agencyName}
              </span>
            </div>
            <p className="text-xs text-slate-400 max-w-sm leading-relaxed">
              {config.tagline}. We build and manage the 24/7 bilingual AI Revenue Operations layer for ambitious local brands.
            </p>
            <p className="text-[11px] font-mono text-cyan-400">
              Proudly serving Los Angeles, Orange County, and Southern California businesses.
            </p>
          </div>

          {/* Page Links */}
          <div className="md:col-span-4 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase text-slate-300">Quick Navigation</h4>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <button
                onClick={() => {
                  setActiveTab('home');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-slate-400 hover:text-cyan-400 transition"
              >
                Homepage
              </button>
              <button
                onClick={() => {
                  setActiveTab('services');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-slate-400 hover:text-cyan-400 transition"
              >
                Services &amp; Stack
              </button>
              <button
                onClick={() => {
                  setActiveTab('industries');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-slate-400 hover:text-cyan-400 transition"
              >
                Industry Solutions
              </button>
              <button
                onClick={() => {
                  setActiveTab('demo');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-slate-400 hover:text-cyan-400 transition"
              >
                AI Lab Demo
              </button>
              <button
                onClick={() => {
                  setActiveTab('contact');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="text-left text-slate-400 hover:text-cyan-400 transition"
              >
                Apply for Audit
              </button>
            </div>
          </div>

          {/* Direct Contact */}
          <div className="md:col-span-3 space-y-2">
            <h4 className="text-xs font-mono font-bold uppercase text-slate-300">Direct Contact</h4>
            <div className="space-y-1.5 text-xs">
              <a
                href={`tel:${config.phone.replace(/[^0-9]/g, '')}`}
                className="flex items-center gap-2 text-slate-300 hover:text-cyan-400 font-mono transition"
              >
                <Phone className="w-3.5 h-3.5 text-cyan-400" />
                <span>{config.phone}</span>
              </a>
              <div className="flex items-center gap-2 text-slate-400 font-mono">
                <Mail className="w-3.5 h-3.5 text-cyan-400" />
                <span>{config.email}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-[11px] text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} {config.agencyName}. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <button
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-slate-300 transition"
            >
              Privacy Policy &amp; Compliance
            </button>
            <span>•</span>
            <span className="text-slate-400 font-mono">California AI Operations</span>
          </div>
        </div>
      </div>

      {/* Privacy Modal */}
      {privacyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/80 backdrop-blur-md p-4">
          <div className="bg-[#0f2448] border border-slate-700 rounded-2xl max-w-lg w-full p-6 text-slate-200 relative shadow-2xl space-y-4">
            <button
              onClick={() => setPrivacyOpen(false)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-cyan-400 font-bold font-heading text-lg">
              <Shield className="w-5 h-5" />
              <span>Privacy &amp; Data Security Notice</span>
            </div>
            <p className="text-xs leading-relaxed text-slate-300">
              {config.agencyName} respects user data privacy. All communications, lead form intakes, and AI concierge interactions are encrypted and handled with strict confidentiality. We maintain HIPAA-compliant tooling standards for medical aesthetics and dental practices.
            </p>
            <div className="pt-2 text-right">
              <button
                onClick={() => setPrivacyOpen(false)}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-bold"
              >
                Close Notice
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
};
