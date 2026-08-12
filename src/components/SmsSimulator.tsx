import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  PhoneCall,
  PhoneOff,
  MessageSquare,
  Sparkles,
  Bot,
  CheckCheck,
  Zap,
  Globe,
  Clock,
  RotateCcw
} from 'lucide-react';

export const SmsSimulator: React.FC = () => {
  const [lang, setLang] = useState<'en' | 'es'>('en');
  const [step, setStep] = useState<'idle' | 'calling' | 'missed' | 'sending_sms' | 'replied'>('idle');
  const [customText, setCustomText] = useState('');
  const [messages, setMessages] = useState<
    Array<{ id: string; sender: 'lead' | 'ai'; text: string; time: string }>
  >([]);

  const sampleIncoming = {
    en: [
      'Hi, I called about Botox pricing and Saturday consults!',
      'Do you have any lip filler openings this afternoon?',
      'How much is a initial consultation deposit?',
    ],
    es: [
      '¡Hola! Llamé para preguntar el precio de Botox este sábado.',
      '¿Tienen citas disponibles para tratamiento facial hoy?',
      '¿Atienden pacientes sin seguro médico?',
    ],
  };

  const sampleAiReplies = {
    en: '¡Hola! Thanks for calling Newport Aesthetics! Sorry we missed your call. We offer Botox at $13/unit and have 2 openings this Saturday at 11am or 2pm. Would you like me to reserve one for you?',
    es: '¡Hola! Gracias por llamar a Newport Aesthetics. Sentimos perder su llamada. Ofrecemos Botox a $13/unidad y tenemos 2 citas este sábado a las 11am y 2pm. ¿Desea que reserve una para usted?',
  };

  const handleSimulateCall = (selectedQuery?: string) => {
    setStep('calling');
    setMessages([]);

    setTimeout(() => {
      setStep('missed');
      setTimeout(() => {
        setStep('sending_sms');

        const leadQuery = selectedQuery || customText || sampleIncoming[lang][0];
        const newMsgList = [
          {
            id: '1',
            sender: 'lead' as const,
            text: leadQuery,
            time: '12:00 PM (Missed Call)',
          },
        ];
        setMessages(newMsgList);

        setTimeout(() => {
          setMessages([
            ...newMsgList,
            {
              id: '2',
              sender: 'ai' as const,
              text: sampleAiReplies[lang],
              time: '12:00 PM (<45s Speed-to-Lead)',
            },
          ]);
          setStep('replied');
        }, 1200);
      }, 1000);
    }, 1500);
  };

  const handleReset = () => {
    setStep('idle');
    setMessages([]);
    setCustomText('');
  };

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto shadow-2xl relative overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Control Column */}
        <div className="lg:col-span-6 space-y-5">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-mono text-[11px] font-bold uppercase">
              <Zap className="w-3.5 h-3.5" />
              <span>INTERACTIVE SIMULATION</span>
            </div>
            <h3 className="text-2xl font-bold text-white font-heading">
              Test Speed-to-Lead Missed Call Text-Back
            </h3>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              When a caller hangs up, traditional front desk staff take hours to call back—losing 80% of leads. Watch how our AI Ops engine sends a personalized SMS in <strong className="text-cyan-400">&lt;45 seconds</strong>.
            </p>
          </div>

          {/* Language Switcher */}
          <div className="flex items-center gap-3">
            <span className="text-xs font-mono text-slate-400 font-bold uppercase flex items-center gap-1">
              <Globe className="w-3.5 h-3.5 text-cyan-400" /> Language:
            </span>
            <div className="p-1 bg-slate-950 border border-slate-800 rounded-xl inline-flex gap-1">
              <button
                onClick={() => {
                  setLang('en');
                  handleReset();
                }}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                  lang === 'en'
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                English
              </button>
              <button
                onClick={() => {
                  setLang('es');
                  handleReset();
                }}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition ${
                  lang === 'es'
                    ? 'bg-cyan-500 text-slate-950 shadow-md'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Español
              </button>
            </div>
          </div>

          {/* Sample Query Selectors */}
          <div className="space-y-2">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase block">
              1. Select a Sample Inbound Lead Scenario:
            </span>
            <div className="space-y-2">
              {sampleIncoming[lang].map((sample, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSimulateCall(sample)}
                  disabled={step !== 'idle' && step !== 'replied'}
                  className="w-full text-left p-3 bg-slate-950 hover:bg-cyan-500/10 border border-slate-800 hover:border-cyan-500/40 rounded-xl text-xs text-slate-200 hover:text-cyan-300 transition flex items-center justify-between group cursor-pointer disabled:opacity-50"
                >
                  <span className="line-clamp-1">"{sample}"</span>
                  <PhoneCall className="w-4 h-4 text-cyan-400 opacity-60 group-hover:opacity-100 flex-shrink-0 ml-2" />
                </button>
              ))}
            </div>
          </div>

          {/* Action Button */}
          <div className="flex items-center gap-3 pt-2">
            <button
              onClick={() => handleSimulateCall()}
              disabled={step !== 'idle' && step !== 'replied'}
              className="flex-1 py-3.5 bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-extrabold text-xs sm:text-sm rounded-xl shadow-lg shadow-cyan-500/25 transition flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              <PhoneOff className="w-4 h-4 text-slate-950" />
              <span>Simulate Unanswered Call</span>
            </button>

            {step === 'replied' && (
              <button
                onClick={handleReset}
                className="p-3.5 bg-slate-950 hover:bg-slate-800 border border-slate-800 text-slate-300 rounded-xl text-xs font-bold transition flex items-center gap-1.5"
              >
                <RotateCcw className="w-4 h-4 text-slate-400" />
                <span>Reset</span>
              </button>
            )}
          </div>
        </div>

        {/* Right Column: Simulated Smartphone Mockup */}
        <div className="lg:col-span-6 flex justify-center">
          <div className="w-[300px] sm:w-[320px] bg-slate-950 border-4 border-slate-800 rounded-[36px] shadow-2xl p-4 relative overflow-hidden flex flex-col h-[500px]">
            {/* Phone Speaker Notch */}
            <div className="w-28 h-4 bg-slate-900 rounded-full mx-auto mb-3 flex items-center justify-center">
              <div className="w-8 h-1 bg-slate-800 rounded-full" />
            </div>

            {/* Simulated Screen Header */}
            <div className="bg-slate-900/90 p-3 rounded-2xl border border-slate-800/80 mb-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400 font-bold text-xs">
                  <Bot className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white font-heading">Newport Aesthetics AI</h4>
                  <span className="text-[9px] text-emerald-400 font-mono font-semibold flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" /> SMS Active
                  </span>
                </div>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 font-bold">SMS</span>
            </div>

            {/* Screen State Content */}
            <div className="flex-1 bg-slate-900/50 rounded-2xl p-3 border border-slate-800/60 overflow-y-auto space-y-3">
              {step === 'idle' && (
                <div className="h-full flex flex-col items-center justify-center text-center p-4 space-y-3 text-slate-500">
                  <PhoneCall className="w-10 h-10 text-slate-600 animate-pulse" />
                  <p className="text-xs">Click a scenario on the left to trigger a simulated missed call.</p>
                </div>
              )}

              {step === 'calling' && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="h-full flex flex-col items-center justify-center space-y-4 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-red-500/20 border border-red-500/50 flex items-center justify-center text-red-400 animate-bounce">
                    <PhoneCall className="w-8 h-8" />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-white block">Inbound Call...</span>
                    <span className="text-[10px] font-mono text-slate-400">Front Desk Busy (No Answer)</span>
                  </div>
                </motion.div>
              )}

              {step === 'missed' && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="p-3 bg-red-500/10 border border-red-500/30 rounded-xl text-center space-y-1"
                >
                  <span className="text-[11px] font-bold text-red-400 block font-mono">
                    ⚠️ MISSED CALL DETECTED
                  </span>
                  <span className="text-[10px] text-slate-300 block">
                    Triggering AI Ops Speed-to-Lead Engine...
                  </span>
                </motion.div>
              )}

              {(step === 'sending_sms' || step === 'replied') && (
                <div className="space-y-3">
                  {messages.map((m) => (
                    <motion.div
                      key={m.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${
                        m.sender === 'lead' ? 'items-end' : 'items-start'
                      }`}
                    >
                      <div
                        className={`p-3 rounded-2xl text-[11px] leading-relaxed max-w-[85%] ${
                          m.sender === 'lead'
                            ? 'bg-slate-800 text-slate-200 rounded-tr-none border border-slate-700'
                            : 'bg-cyan-500 text-slate-950 font-medium rounded-tl-none shadow-lg'
                        }`}
                      >
                        <p>{m.text}</p>
                      </div>
                      <span className="text-[9px] font-mono text-slate-500 mt-1 flex items-center gap-1">
                        {m.sender === 'ai' && <CheckCheck className="w-3 h-3 text-cyan-400" />}
                        {m.time}
                      </span>
                    </motion.div>
                  ))}

                  {step === 'sending_sms' && (
                    <div className="flex items-center gap-2 p-2 bg-slate-900 border border-slate-800 rounded-xl text-[10px] text-cyan-400 font-mono">
                      <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                      <span>AI generating instant text-back...</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Bottom Screen Bar */}
            <div className="pt-2 text-center text-[9px] font-mono text-slate-500">
              ⚡ Powered by {lang === 'es' ? 'AI Concierge Bilingüe' : '24/7 AI Speed-to-Lead Engine'}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
