import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, PhoneCall, Volume2, Globe, Sparkles, CheckCircle2, User, Bot } from 'lucide-react';

export const VoiceDemoPlayer: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [language, setLanguage] = useState<'english' | 'spanish'>('english');
  const [activeStep, setActiveStep] = useState<number>(0);

  const transcripts = {
    english: [
      {
        speaker: 'caller',
        name: 'Inbound Caller',
        text: 'Hi, I missed a call from your office. I was calling to check prices for Botox and if you have availability this Friday afternoon?',
      },
      {
        speaker: 'ai',
        name: 'Bilingual AI Voice Agent',
        text: 'Hello! Thanks for returning our call. Dr. Smith’s Botox treatments are $14 per unit, and we currently have openings this Friday at 2:15 PM and 4:00 PM. Would either of those times work for you?',
      },
      {
        speaker: 'caller',
        name: 'Inbound Caller',
        text: '4:00 PM on Friday works perfectly!',
      },
      {
        speaker: 'ai',
        name: 'Bilingual AI Voice Agent',
        text: 'Wonderful! I’ve reserved 4:00 PM this Friday for your consultation. I just sent a text to this number with a 1-click confirmation link. See you Friday!',
      },
    ],
    spanish: [
      {
        speaker: 'caller',
        name: 'Llamada Inbound',
        text: 'Hola, vi una llamada perdida. Quería preguntar sobre los precios de tratamiento y si tienen disponibilidad para este viernes por la tarde.',
      },
      {
        speaker: 'ai',
        name: 'Bilingual AI Voice Agent',
        text: '¡Hola! Gracias por llamar a nuestra clínica. Tenemos espacios disponibles este viernes a las 2:15 PM y a las 4:00 PM. ¿Cuál horario prefiere?',
      },
      {
        speaker: 'caller',
        name: 'Llamada Inbound',
        text: 'A las 4:00 PM me queda excelente.',
      },
      {
        speaker: 'ai',
        name: 'Bilingual AI Voice Agent',
        text: '¡Excelente! Le he reservado la cita para este viernes a las 4:00 PM. Le acabo de enviar un mensaje de texto con la confirmación. ¡Le esperamos!',
      },
    ],
  };

  const currentTranscript = transcripts[language];

  // Auto progression ticker when playing
  useEffect(() => {
    let interval: any;
    if (isPlaying) {
      interval = setInterval(() => {
        setActiveStep((prev) => {
          if (prev >= currentTranscript.length - 1) {
            setIsPlaying(false);
            return 0;
          }
          return prev + 1;
        });
      }, 3500);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentTranscript]);

  return (
    <div className="bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 max-w-4xl mx-auto shadow-2xl space-y-6">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-b border-slate-800 pb-5">
        <div className="space-y-1 text-center sm:text-left">
          <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-mono font-bold uppercase">
            <Volume2 className="w-3.5 h-3.5 animate-pulse" />
            <span>AI VOICE AGENT AUDIO SIMULATION</span>
          </div>
          <h3 className="text-xl font-bold text-white font-heading">
            Listen to 24/7 AI Phone Voice Concierge
          </h3>
        </div>

        {/* Language Switcher Pills */}
        <div className="p-1 bg-slate-950 border border-slate-800 rounded-xl inline-flex gap-1">
          <button
            onClick={() => {
              setLanguage('english');
              setActiveStep(0);
              setIsPlaying(false);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
              language === 'english'
                ? 'bg-cyan-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>English Call</span>
          </button>

          <button
            onClick={() => {
              setLanguage('spanish');
              setActiveStep(0);
              setIsPlaying(false);
            }}
            className={`px-3 py-1.5 text-xs font-bold rounded-lg transition flex items-center gap-1.5 cursor-pointer ${
              language === 'spanish'
                ? 'bg-cyan-500 text-slate-950 shadow-md font-black'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <Globe className="w-3.5 h-3.5" />
            <span>Español (Spanish)</span>
          </button>
        </div>
      </div>

      {/* Audio Simulation Waveform & Play Control */}
      <div className="p-5 bg-slate-950 rounded-2xl border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="w-12 h-12 rounded-2xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold flex items-center justify-center shadow-lg shadow-cyan-500/20 transition cursor-pointer flex-shrink-0"
        >
          {isPlaying ? <Pause className="w-6 h-6 fill-slate-950" /> : <Play className="w-6 h-6 fill-slate-950 ml-0.5" />}
        </button>

        {/* Waveform visual bars */}
        <div className="flex-1 w-full flex items-center justify-center gap-1 h-8 px-2">
          {[40, 65, 30, 85, 50, 95, 40, 70, 90, 60, 30, 80, 100, 45, 75, 50, 85, 30, 65, 90, 40, 75, 50].map(
            (height, i) => (
              <motion.div
                key={i}
                animate={isPlaying ? { height: [`${Math.max(15, height * 0.3)}%`, `${height}%`, `${Math.max(15, height * 0.3)}%`] } : { height: '25%' }}
                transition={{ repeat: Infinity, duration: 0.8 + (i % 5) * 0.1 }}
                className={`w-1.5 rounded-full ${
                  isPlaying ? 'bg-cyan-400' : 'bg-slate-700'
                }`}
              />
            )
          )}
        </div>

        <span className="text-xs font-mono font-bold text-slate-400 flex items-center gap-1.5 flex-shrink-0">
          <PhoneCall className="w-4 h-4 text-cyan-400" />
          <span>{isPlaying ? 'Call Live In-Progress...' : 'Click Play to Simulate Call'}</span>
        </span>
      </div>

      {/* Transcript Ticker Display */}
      <div className="space-y-3 pt-2">
        {currentTranscript.map((line, idx) => {
          const isActive = idx === activeStep;
          const isPassed = idx < activeStep;

          return (
            <motion.div
              key={idx}
              animate={{ opacity: isActive ? 1 : isPassed ? 0.6 : 0.3, scale: isActive ? 1 : 0.98 }}
              className={`p-4 rounded-xl border transition-all duration-300 flex items-start gap-3 ${
                isActive
                  ? line.speaker === 'ai'
                    ? 'bg-cyan-950/30 border-cyan-500/50 text-white shadow-lg'
                    : 'bg-slate-950 border-slate-700 text-white'
                  : 'bg-slate-950/40 border-slate-800'
              }`}
            >
              <div
                className={`p-2 rounded-lg border flex-shrink-0 ${
                  line.speaker === 'ai'
                    ? 'bg-cyan-500/20 border-cyan-500/40 text-cyan-400'
                    : 'bg-slate-800 border-slate-700 text-slate-300'
                }`}
              >
                {line.speaker === 'ai' ? <Bot className="w-4 h-4" /> : <User className="w-4 h-4" />}
              </div>

              <div className="space-y-0.5">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                  {line.name}
                </span>
                <p className="text-xs sm:text-sm leading-relaxed">{line.text}</p>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
