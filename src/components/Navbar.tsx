import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Bot, Settings, Menu, X, ChevronRight, Phone, Sparkles } from 'lucide-react';
import { AgencyConfig, PageSection } from '../types';

interface NavbarProps {
  activeTab: PageSection;
  setActiveTab: (tab: PageSection) => void;
  config: AgencyConfig;
  onOpenCustomizer: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  config,
  onOpenCustomizer,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: PageSection; label: string; badge?: string }[] = [
    { id: 'home', label: 'Home' },
    { id: 'services', label: 'Services & Stack' },
    { id: 'industries', label: 'Industry Solutions' },
    { id: 'demo', label: 'AI Lab Demo', badge: 'LIVE' },
    { id: 'pitchdeck', label: 'Pitch Deck', badge: 'DECK' },
    { id: 'contact', label: 'Apply for Audit' },
  ];

  const handleNavClick = (tab: PageSection) => {
    setActiveTab(tab);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 bg-[#0B1D3A]/90 backdrop-blur-md border-b border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo Brand */}
        <div 
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-600 p-0.5 shadow-lg shadow-cyan-500/20 group-hover:scale-105 transition-transform duration-200">
            <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
              <Bot className="w-5 h-5 text-cyan-400" />
            </div>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-heading font-extrabold text-lg text-white tracking-tight">
                {config.agencyName}
              </span>
              <span className="text-[10px] font-mono font-semibold uppercase px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                AI OPS
              </span>
            </div>
            <p className="text-[11px] text-slate-400 hidden sm:block truncate max-w-[240px]">
              {config.tagline}
            </p>
          </div>
        </div>

        {/* Desktop Nav Items */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 p-1.5 rounded-full border border-slate-800 relative">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`relative px-4 py-2 text-xs font-semibold rounded-full transition-colors duration-200 flex items-center gap-1.5 cursor-pointer z-10 ${
                  isActive ? 'text-slate-950 font-bold' : 'text-slate-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="activeTabPill"
                    className="absolute inset-0 bg-cyan-400 rounded-full shadow-md shadow-cyan-500/30 -z-10"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.2 rounded-full font-bold ${
                      isActive
                        ? 'bg-slate-950 text-cyan-400'
                        : 'bg-cyan-500/20 text-cyan-300 animate-pulse'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        {/* Action Controls */}
        <div className="hidden sm:flex items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onOpenCustomizer}
            title="Customize Agency Details"
            className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700/80 hover:border-cyan-500/50 rounded-xl text-slate-300 hover:text-cyan-400 transition cursor-pointer"
          >
            <Settings className="w-4 h-4" />
          </motion.button>

          <a
            href={`tel:${config.phone.replace(/[^0-9]/g, '')}`}
            className="hidden xl:flex items-center gap-1.5 text-xs text-slate-300 hover:text-cyan-400 px-3 py-2 rounded-lg transition font-mono"
          >
            <Phone className="w-3.5 h-3.5 text-cyan-400" />
            {config.phone}
          </a>

          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => handleNavClick('contact')}
            className="px-4 py-2.5 bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg shadow-cyan-500/25 transition-all duration-200 flex items-center gap-1.5 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5 text-slate-950" />
            <span>Free AI Revenue Audit</span>
          </motion.button>
        </div>

        {/* Mobile menu button */}
        <div className="flex items-center gap-2 lg:hidden">
          <button
            onClick={onOpenCustomizer}
            className="p-2 bg-slate-900 border border-slate-800 rounded-lg text-slate-300"
          >
            <Settings className="w-4 h-4" />
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-300 hover:text-white rounded-lg bg-slate-900 border border-slate-800"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#0B1D3A] border-b border-slate-800 px-4 py-6 space-y-3">
          <div className="space-y-1">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full text-left px-4 py-3 text-sm font-semibold rounded-xl flex items-center justify-between transition ${
                  activeTab === item.id
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'text-slate-300 hover:bg-slate-900'
                }`}
              >
                <span>{item.label}</span>
                {item.badge && (
                  <span className="text-[10px] bg-cyan-950 text-cyan-400 font-mono px-2 py-0.5 rounded-full font-bold">
                    {item.badge}
                  </span>
                )}
              </button>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800/80 space-y-2">
            <button
              onClick={() => handleNavClick('contact')}
              className="w-full py-3 bg-cyan-500 text-slate-950 font-bold text-sm rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <Sparkles className="w-4 h-4" /> Apply for Free AI Audit
            </button>
            <div className="text-center pt-2">
              <a
                href={`tel:${config.phone.replace(/[^0-9]/g, '')}`}
                className="text-xs text-slate-400 hover:text-cyan-400 font-mono"
              >
                Call / Text Us: {config.phone}
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
