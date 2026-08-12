import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bot, X, Send, Sparkles, MessageSquare, RefreshCw, ChevronDown, CheckCircle2, User } from 'lucide-react';
import { AgencyConfig, ChatMessage } from '../types';

interface FloatingAiWidgetProps {
  config: AgencyConfig;
  onNavigateToAudit: () => void;
}

export const FloatingAiWidget: React.FC<FloatingAiWidgetProps> = ({
  config,
  onNavigateToAudit,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: '1',
      role: 'assistant',
      content: `¡Hola! I am ${config.agencyName}'s 24/7 AI Concierge. Ask me about our AI Ops stack, treatment pricing, or how we recover missed calls!`,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isLoading]);

  const handleSend = async (textToSend?: string) => {
    const query = textToSend || input;
    if (!query.trim() || isLoading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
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
          industry: config.primaryVertical,
          systemPrompt: `You are the official 24/7 AI Concierge for ${config.agencyName}, an AI Operations Agency serving California practices (${config.serviceArea}). Answer concisely in English or Spanish. Detail how we implement 24/7 AI Concierges, instant missed call text-back (<90s), and lifecycle reactivation starting at ${config.startingPrice}. Always offer to help them apply for a free revenue audit!`,
        }),
      });

      const data = await res.json();
      const assistantMsg: ChatMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content:
          data.reply ||
          `I would be glad to help you set up an AI Operations audit with ${config.founderName}!`,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, assistantMsg]);
    } catch (err) {
      console.error(err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: `Thanks for your interest! Would you like me to guide you to apply for a free AI Revenue Audit?`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="mb-4 w-[360px] sm:w-[400px] h-[520px] bg-[#0f2448] border border-cyan-500/40 rounded-3xl shadow-2xl overflow-hidden flex flex-col text-slate-100"
          >
            {/* Header */}
            <div className="bg-slate-950 px-5 py-4 border-b border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-slate-950 font-bold">
                    <Bot className="w-5 h-5" />
                  </div>
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-slate-950 animate-pulse" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-xs font-bold text-white font-heading">{config.agencyName} Concierge</h4>
                    <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-cyan-500/20 text-cyan-300 font-bold">
                      24/7 LIVE
                    </span>
                  </div>
                  <p className="text-[10px] text-slate-400 font-mono">Bilingual AI Ops Assistant</p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  onClick={onNavigateToAudit}
                  className="px-2.5 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 rounded-lg text-[10px] font-bold border border-cyan-500/30 transition flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3" /> Audit
                </button>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800 transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Quick Prompts */}
            <div className="bg-slate-900/90 px-3 py-2 border-b border-slate-800 flex items-center gap-1.5 overflow-x-auto text-[10px] scrollbar-none">
              <span className="text-cyan-400 font-mono font-bold flex-shrink-0">Ask:</span>
              <button
                onClick={() => handleSend('How does missed call text-back work?')}
                className="px-2 py-0.5 bg-slate-950 hover:bg-cyan-500/20 border border-slate-800 text-slate-300 rounded-full flex-shrink-0 transition"
              >
                "Missed call text-back?"
              </button>
              <button
                onClick={() => handleSend('¿Tienen soporte en español?')}
                className="px-2 py-0.5 bg-slate-950 hover:bg-cyan-500/20 border border-slate-800 text-slate-300 rounded-full flex-shrink-0 transition"
              >
                "¿Soporte en español?"
              </button>
            </div>

            {/* Messages Body */}
            <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-950/60 text-xs">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex items-start gap-2.5 ${
                    msg.role === 'user' ? 'justify-end' : 'justify-start'
                  }`}
                >
                  {msg.role === 'assistant' && (
                    <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400 flex-shrink-0 mt-0.5">
                      <Bot className="w-3.5 h-3.5" />
                    </div>
                  )}

                  <div
                    className={`max-w-[82%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.role === 'user'
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-slate-950 font-medium rounded-tr-none'
                        : 'bg-slate-900 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    <p className="whitespace-pre-wrap">{msg.content}</p>
                    <span
                      className={`text-[8px] font-mono block mt-1 ${
                        msg.role === 'user' ? 'text-slate-900/70 text-right' : 'text-slate-500'
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>

                  {msg.role === 'user' && (
                    <div className="w-7 h-7 rounded-lg bg-slate-800 flex items-center justify-center text-slate-300 flex-shrink-0 mt-0.5">
                      <User className="w-3.5 h-3.5" />
                    </div>
                  )}
                </div>
              ))}

              {isLoading && (
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-cyan-500/20 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Bot className="w-3.5 h-3.5 animate-spin" />
                  </div>
                  <div className="bg-slate-900 border border-slate-800 p-2.5 rounded-xl text-[11px] text-slate-400 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-100" />
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-200" />
                    <span>AI Concierge thinking...</span>
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Input Footer */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSend();
              }}
              className="p-3 bg-slate-950 border-t border-slate-800 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask our 24/7 AI Concierge..."
                className="flex-1 bg-slate-900 border border-slate-800 focus:border-cyan-400 rounded-xl px-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none"
              />
              <button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="p-2.5 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-40 text-slate-950 font-bold rounded-xl transition cursor-pointer"
              >
                <Send className="w-3.5 h-3.5 text-slate-950" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <motion.button
        onClick={() => setIsOpen(!isOpen)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="relative group p-4 bg-gradient-to-tr from-cyan-500 via-teal-400 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-slate-950 rounded-2xl shadow-2xl shadow-cyan-500/40 flex items-center gap-3 cursor-pointer border border-cyan-300/50"
      >
        <div className="relative">
          <Bot className="w-6 h-6 text-slate-950" />
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-slate-950 animate-ping" />
        </div>
        <span className="hidden sm:inline text-xs font-black uppercase tracking-wider font-heading">
          24/7 AI Concierge
        </span>
        <div className="px-2 py-0.5 rounded-full bg-slate-950/80 text-cyan-300 font-mono text-[9px] font-extrabold hidden sm:block">
          TEST LIVE
        </div>
      </motion.button>
    </div>
  );
};
