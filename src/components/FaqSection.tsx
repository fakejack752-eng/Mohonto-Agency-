import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, ShieldCheck, Sparkles, PhoneCall, Bot } from 'lucide-react';

interface FaqItem {
  question: string;
  answer: string;
  category: 'trust' | 'tech' | 'operations';
}

export const FaqSection: React.FC = () => {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqs: FaqItem[] = [
    {
      category: 'trust',
      question: 'Will the AI sound robotic or alienate our high-ticket clientele?',
      answer:
        'Not at all. We build fine-tuned, empathetic system prompts custom to your specific practice tone. The AI speaks with professional warmth, accurate medical/aesthetic terminology, and natural phrasing. Furthermore, users can transfer to a human team member at any moment if requested.',
    },
    {
      category: 'operations',
      question: 'Does this replace our front desk staff?',
      answer:
        'No, it empowers them! Your front desk staff is often overwhelmed during peak hours trying to check in in-clinic patients while answering ringing phones. Our AI handles the repetitive after-hours calls, basic FAQ inquiries, and instant text-backs so your front desk can focus 100% on providing a high-touch in-clinic patient experience.',
    },
    {
      category: 'tech',
      question: 'How does it integrate with our software (Boulevard, Mindbody, Dentrix, FollowUpBoss)?',
      answer:
        'We build native API connections and calendar integrations directly with your scheduling engine. The AI checks live calendar openings in real-time and books consultations directly into your calendar without double-booking or creating administrative friction.',
    },
    {
      category: 'trust',
      question: 'Is the AI Concierge HIPAA compliant for medical and dental practices?',
      answer:
        'Yes. Our system uses encrypted data channels, BAA-compliant server endpoints, and zero persistent PHI storage protocols to ensure full HIPAA compliance for California medical spas, plastic surgery centers, and cosmetic dental practices.',
    },
    {
      category: 'operations',
      question: 'How does bilingual support work for Spanish-speaking clients?',
      answer:
        'The AI automatically detects the client’s incoming language within milliseconds. If a caller or messenger writes in Spanish, the AI seamlessly replies in fluent, grammatically flawless Spanish, eliminating language barriers and capturing underserved market share in California.',
    },
    {
      category: 'tech',
      question: 'What happens if a caller asks a complex or unusual question the AI doesn’t know?',
      answer:
        'If an inquiry falls outside the AI’s training parameters, it smoothly responds: "That’s a great question! Let me verify with Dr. Smith’s team and text you back shortly." It then routes a instant summary notification to your practice manager’s smartphone.',
    },
  ];

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-10 max-w-4xl mx-auto shadow-2xl space-y-8">
      <div className="text-center space-y-3">
        <span className="text-xs font-mono font-bold uppercase text-cyan-400 tracking-widest px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20">
          OBJECTION BUSTER &amp; FAQS
        </span>
        <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-heading">
          Frequently Asked Questions
        </h2>
        <p className="text-xs sm:text-sm text-slate-300">
          Everything practice owners need to know about deploying AI Revenue Operations safely and effectively.
        </p>
      </div>

      <div className="space-y-3">
        {faqs.map((faq, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div
              key={idx}
              className={`border rounded-2xl transition-all duration-200 overflow-hidden ${
                isOpen ? 'bg-slate-950 border-cyan-500/40 shadow-lg' : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
              }`}
            >
              <button
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                className="w-full p-5 text-left flex items-center justify-between gap-4 cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`p-2 rounded-lg border ${
                      isOpen
                        ? 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <HelpCircle className="w-4 h-4" />
                  </div>
                  <span className="text-sm sm:text-base font-bold text-white font-heading">
                    {faq.question}
                  </span>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-slate-400 transition-transform duration-300 flex-shrink-0 ${
                    isOpen ? 'rotate-180 text-cyan-400' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {isOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pt-1 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-slate-800/80">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>
    </div>
  );
};
