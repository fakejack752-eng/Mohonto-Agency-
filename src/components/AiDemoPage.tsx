import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Bot,
  Send,
  Sparkles,
  RefreshCw,
  Globe,
  CalendarCheck,
  CheckCircle2,
  Clock,
  User,
  Zap,
  MessageSquare,
  Building2,
  Phone
} from 'lucide-react';
import { AgencyConfig, ChatMessage } from '../types';

interface AiDemoPageProps {
  config: AgencyConfig;
}

export const AiDemoPage: React.FC<AiDemoPageProps> = ({ config }) => {
  const [selectedIndustryMode, setSelectedIndustryMode] = useState<
    'medspa' | 'realestate' | 'dental'
  >('medspa');

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content:
        '¡Hola! Welcome to our 24/7 AI Concierge demo. I can assist you with treatment pricing, downtime, scheduling, and consultations in English or Spanish. How can I help you today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);

  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const modeDetails = {
    medspa: {
      label: 'Med Spa Concierge',
      badge: 'Newport Beach Med Spa',
      prompts: [
        'How much is Botox per unit?',
        '¿Tienen citas este sábado?',
        'Is lip filler painful?',
        'How long does HydraFacial downtime last?',
      ],
      systemPrompt:
        'You are an elite bilingual AI Concierge for a high-end Medical Spa in Pasadena/Newport Beach, California. Respond warmly, concisely, and professionally in English or Spanish. Answer questions about Botox ($13/unit), Dermal Fillers, HydraFacials ($225), downtime, or consultation deposits ($50 refundable). Always guide smoothly toward booking a consult.',
    },
    realestate: {
      label: 'Real Estate ISA',
      badge: 'Pasadena Luxury Real Estate',
      prompts: [
        'I want to see homes in Irvine under $1.5M',
        '¿Califican a compradores sin pre-aprobación?',
        'How quickly can I schedule a home valuation?',
        'What are current mortgage interest rates?',
      ],
      systemPrompt:
        'You are a high-performance Real Estate AI ISA for a top Southern California broker. Respond warmly and concisely in English or Spanish. Qualify buyers/sellers on timeframe, pre-approval status, and target zip code, then offer to book a 15-minute agent call.',
    },
    dental: {
      label: 'Dental Practice Front Desk',
      badge: 'Irvine Cosmetic Dentistry',
      prompts: [
        'Do you accept Delta Dental insurance?',
        'Tengo un dolor de muela muy fuerte',
        'How much is Invisalign consultation?',
        'Can I book a Saturday hygiene cleaning?',
      ],
      systemPrompt:
        'You are a friendly Dental Front Desk AI Concierge for a modern Irvine Dental practice. Respond warmly in English or Spanish. Assist with hygiene recalls, PPO insurance questions, emergency toothache triage, and Invisalign bookings.',
    },
  };

  const currentMode = modeDetails[selectedIndustryMode];

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || inputValue;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputValue('');
    setIsLoading(true);

    try {
      const apiMessages = [...messages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch('/api/chat-concierge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: apiMessages,
          industry: currentMode.label,
          systemPrompt: currentMode.systemPrompt,
        }),
      });

      const data = await res.json();
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          data.reply ||
          'Thank you for reaching out! I can schedule that consultation for you right now.',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      const fallbackMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          '¡Gracias! I would be delighted to schedule your consultation. Would Saturday morning or afternoon work better for you?',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleResetChat = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: `¡Hola! Welcome to the ${currentMode.label} AI Concierge demo. How can I help you today?`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      },
    ]);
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
          INTERACTIVE AI LAB DEMO
        </span>
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white font-heading">
          Don't Just Read About It. Talk to Our AI.
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          This is the exact AI Concierge we deploy for California local brands. Pretend you're a patient looking for lip fillers, laser treatment, or a Saturday appointment. Ask it anything in English or Spanish.
        </p>
      </motion.div>

      {/* Mode Switcher */}
      <div className="flex justify-center">
        <div className="p-1.5 bg-slate-900 border border-slate-800 rounded-2xl flex flex-wrap gap-2 justify-center shadow-xl">
          <button
            onClick={() => {
              setSelectedIndustryMode('medspa');
              handleResetChat();
            }}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              selectedIndustryMode === 'medspa'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-black'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Med Spa Mode
          </button>
          <button
            onClick={() => {
              setSelectedIndustryMode('realestate');
              handleResetChat();
            }}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              selectedIndustryMode === 'realestate'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-black'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Real Estate ISA
          </button>
          <button
            onClick={() => {
              setSelectedIndustryMode('dental');
              handleResetChat();
            }}
            className={`px-4 py-2 text-xs font-bold rounded-xl transition cursor-pointer ${
              selectedIndustryMode === 'dental'
                ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20 font-black'
                : 'text-slate-300 hover:text-white'
            }`}
          >
            Dental Front Desk
          </button>
        </div>
      </div>

      {/* Chat Container */}
      <motion.div
        initial="hidden"
        animate="visible"
        variants={fadeInUp}
        className="max-w-4xl mx-auto"
      >
        <div id="chatbot-demo-container" className="bg-[#0f2448] border border-cyan-500/40 rounded-3xl overflow-hidden shadow-2xl flex flex-col h-[560px]">
          {/* Chat Header Bar */}
          <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-slate-950 font-bold">
                  <Bot className="w-5 h-5 text-slate-950" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-slate-950" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-sm font-bold text-white font-heading">{currentMode.label}</h3>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                    ONLINE 24/7
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 font-mono">{currentMode.badge} • English &amp; Español</p>
              </div>
            </div>

            <button
              onClick={handleResetChat}
              title="Reset Chat Conversation"
              className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 border border-slate-800 rounded-lg text-slate-300 hover:text-white text-xs flex items-center gap-1.5 transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5 text-slate-400" />
              <span className="hidden sm:inline">Reset Demo</span>
            </button>
          </div>

          {/* Quick Test Prompt Chips */}
          <div className="bg-slate-900/80 px-4 py-2.5 border-b border-slate-800/80 flex items-center gap-2 overflow-x-auto scrollbar-none text-xs">
            <span className="text-[10px] font-mono text-cyan-400 font-bold flex-shrink-0 uppercase">
              TEST PROMPTS:
            </span>
            {currentMode.prompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => handleSend(prompt)}
                className="px-3 py-1 bg-slate-950/80 hover:bg-cyan-500/20 hover:border-cyan-400/50 border border-slate-800 text-slate-300 hover:text-cyan-300 rounded-full flex-shrink-0 transition text-[11px] cursor-pointer"
              >
                "{prompt}"
              </button>
            ))}
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4 bg-slate-950/60">
            <AnimatePresence initial={false}>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className={`flex items-start gap-3 ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5">
                      <Bot className="w-4 h-4" />
                    </div>
                  )}

                  <div
                    className={`max-w-[80%] sm:max-w-[70%] p-4 rounded-2xl text-xs sm:text-sm leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium rounded-tr-none shadow-md'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none shadow-md'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    <span
                      className={`text-[9px] font-mono block mt-1.5 ${
                        msg.role === 'user' ? 'text-slate-900/70 text-right' : 'text-slate-500'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-8 h-8 rounded-lg bg-slate-800 border border-slate-700 flex items-center justify-center text-slate-300 flex-shrink-0 mt-0.5">
                      <User className="w-4 h-4" />
                    </div>
                  )}
                </motion.div>
              ))}
            </AnimatePresence>

            {isLoading && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex items-center gap-3"
              >
                <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
                  <Bot className="w-4 h-4 animate-spin" />
                </div>
                <div className="bg-slate-900 border border-slate-800 p-3 rounded-2xl text-xs text-slate-400 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-100" />
                  <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-200" />
                  <span>AI Concierge typing response...</span>
                </div>
              </motion.div>
            )}
            <div ref={chatBottomRef} />
          </div>

          {/* Input Footer Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="p-4 bg-slate-950 border-t border-slate-800 flex items-center gap-3"
          >
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask anything in English or Spanish (e.g. 'How much is Botox?')..."
              className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl px-4 py-3 text-xs sm:text-sm text-white placeholder-slate-500 focus:outline-none transition"
            />
            <button
              type="submit"
              disabled={isLoading || !inputValue.trim()}
              className="px-5 py-3 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-2 transition shadow-lg shadow-cyan-500/20 cursor-pointer"
            >
              <span>Send</span>
              <Send className="w-3.5 h-3.5 text-slate-950" />
            </button>
          </form>
        </div>
      </motion.div>

      {/* 3 Feature Badges Below Demo */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={fadeInUp}
        className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 pt-4"
      >
        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 text-center space-y-2 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
            <Zap className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white font-heading">Answers FAQs Instantly</h4>
          <p className="text-xs text-slate-400">
            Provides immediate, accurate details on pricing, pre-care, and scheduling.
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 text-center space-y-2 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
            <CalendarCheck className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white font-heading">Books Appointments 24/7</h4>
          <p className="text-xs text-slate-400">
            Syncs with Boulevard, Mindbody, or Google Calendar to lock in consults.
          </p>
        </div>

        <div className="bg-slate-900/80 border border-slate-800 rounded-2xl p-5 text-center space-y-2 shadow-lg">
          <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mx-auto">
            <Globe className="w-5 h-5" />
          </div>
          <h4 className="text-sm font-bold text-white font-heading">Fully Bilingual (Eng / Spa)</h4>
          <p className="text-xs text-slate-400">
            Detects user language instantly to serve California's diverse clientele.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
