import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { AgencyConfig, PageSection } from './types';
import { defaultAgencyConfig } from './config/agencyData';
import { Navbar } from './components/Navbar';
import { Homepage } from './components/Homepage';
import { ServicesPage } from './components/ServicesPage';
import { IndustrySolutionsPage } from './components/IndustrySolutionsPage';
import { AiDemoPage } from './components/AiDemoPage';
import { PitchDeckPage } from './components/PitchDeckPage';
import { ContactPage } from './components/ContactPage';
import { Footer } from './components/Footer';
import { AgencyCustomizerModal } from './components/AgencyCustomizerModal';
import { FloatingAiWidget } from './components/FloatingAiWidget';
import { CaseStudyModal } from './components/CaseStudyModal';

export default function App() {
  const [agencyConfig, setAgencyConfig] = useState<AgencyConfig>(defaultAgencyConfig);
  const [activeTab, setActiveTab] = useState<PageSection>('home');
  const [customizerOpen, setCustomizerOpen] = useState<boolean>(false);
  const [caseStudiesOpen, setCaseStudiesOpen] = useState<boolean>(false);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  const renderActivePage = () => {
    switch (activeTab) {
      case 'home':
        return (
          <Homepage
            config={agencyConfig}
            setActiveTab={setActiveTab}
            onOpenCaseStudies={() => setCaseStudiesOpen(true)}
          />
        );
      case 'services':
        return <ServicesPage config={agencyConfig} setActiveTab={setActiveTab} />;
      case 'industries':
        return <IndustrySolutionsPage config={agencyConfig} setActiveTab={setActiveTab} />;
      case 'demo':
        return <AiDemoPage config={agencyConfig} />;
      case 'pitchdeck':
        return <PitchDeckPage config={agencyConfig} setActiveTab={setActiveTab} />;
      case 'contact':
        return <ContactPage config={agencyConfig} />;
      default:
        return (
          <Homepage
            config={agencyConfig}
            setActiveTab={setActiveTab}
            onOpenCaseStudies={() => setCaseStudiesOpen(true)}
          />
        );
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B1D3A] text-slate-100 selection:bg-cyan-500 selection:text-slate-950 font-sans">
      {/* Animated Fixed Scroll Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 via-teal-300 to-blue-500 origin-left z-50 shadow-[0_0_12px_rgba(6,182,212,0.8)] pointer-events-none"
        style={{ scaleX }}
      />

      {/* Top Navbar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        config={agencyConfig}
        onOpenCustomizer={() => setCustomizerOpen(true)}
      />

      {/* Main Page Content with Animated Transitions */}
      <main className="flex-1 pt-6 px-2 sm:px-4">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
          >
            {renderActivePage()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <Footer config={agencyConfig} setActiveTab={setActiveTab} />

      {/* Persistent Floating 24/7 AI Widget */}
      <FloatingAiWidget
        config={agencyConfig}
        onNavigateToAudit={() => setActiveTab('contact')}
      />

      {/* Case Study Deep Dive Modal */}
      <CaseStudyModal
        isOpen={caseStudiesOpen}
        onClose={() => setCaseStudiesOpen(false)}
        setActiveTab={setActiveTab}
      />

      {/* Variable Customizer Modal */}
      <AgencyCustomizerModal
        isOpen={customizerOpen}
        onClose={() => setCustomizerOpen(false)}
        config={agencyConfig}
        onSave={(newConfig) => setAgencyConfig(newConfig)}
      />
    </div>
  );
}
