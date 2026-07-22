import React, { useState } from 'react';
import {
  X,
  Sparkles,
  Send,
  Bot,
  User,
  RefreshCw,
  HelpCircle,
  Building2,
  Users,
} from 'lucide-react';
import { UserRole } from '../types';

interface AiAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  currentCity: string;
}

export const AiAssistantModal: React.FC<AiAssistantModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  currentCity,
}) => {
  if (!isOpen) return null;

  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<
    { role: 'user' | 'assistant'; text: string; timestamp: string }[]
  >([
    {
      role: 'assistant',
      text: `Hello! I am **AtmosIQ AI Copilot** (powered by Google Gemini 2.5). I am currently analyzing environmental streams for **${currentCity}** under your **${currentRole.toUpperCase()}** profile.\n\nHow can I support your decision making today?`,
      timestamp: 'Just now',
    },
  ]);

  const quickPrompts =
    currentRole === 'citizen'
      ? [
          `Is it safe for morning outdoor exercise in ${currentCity} tomorrow?`,
          `What respirator mask should my child wear in high AQI?`,
          `Recommend purified indoor safe places nearby.`,
        ]
      : [
          `Draft an emergency GRAP Stage III traffic diversion order for ${currentCity}.`,
          `Model the AQI reduction % of deploying 4 anti-smog guns at Anand Vihar.`,
          `Synthesize a regulatory compliance summary for CPCB.`,
        ];

  const handleSendPrompt = async (textToSend?: string) => {
    const userQuery = textToSend || prompt;
    if (!userQuery.trim() || loading) return;

    const newMsg = { role: 'user' as const, text: userQuery, timestamp: 'Now' };
    setMessages((prev) => [...prev, newMsg]);
    setPrompt('');
    setLoading(true);

    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: userQuery,
          role: currentRole,
          location: currentCity,
          promptType: currentRole === 'citizen' ? 'citizen_health' : 'gov_decision',
        }),
      });
      const data = await res.json();
      const reply = data?.data?.text || 'I analyzed the atmospheric parameters and provided decision support.';
      
      setMessages((prev) => [
        ...prev,
        { role: 'assistant', text: reply, timestamp: 'Now' },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        {
          role: 'assistant',
          text: 'Unable to connect to Gemini AI model service. Please ensure GEMINI_API_KEY is configured.',
          timestamp: 'Now',
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full h-[600px] shadow-2xl flex flex-col justify-between relative overflow-hidden">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 dark:border-slate-800 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-gradient-to-tr from-cyan-600 to-blue-600 text-white shadow-md">
              <Sparkles className="w-5 h-5 animate-spin-slow" />
            </div>
            <div>
              <h2 className="font-bold text-slate-900 dark:text-white font-mono text-sm flex items-center gap-2">
                AtmosIQ AI Copilot
                <span className="px-2 py-0.5 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-[10px] uppercase font-bold">
                  Gemini 2.5
                </span>
              </h2>
              <p className="text-[11px] text-slate-400">
                Active Context: {currentCity} • Persona: {currentRole}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Message Stream */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 flex-1">
          {messages.map((msg, idx) => (
            <div
              key={idx}
              className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              {msg.role === 'assistant' && (
                <div className="w-8 h-8 rounded-xl bg-cyan-500/10 text-cyan-500 flex items-center justify-center flex-shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
              )}

              <div
                className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed space-y-1 font-sans ${
                  msg.role === 'user'
                    ? 'bg-cyan-600 text-white rounded-br-none'
                    : 'bg-slate-100 dark:bg-slate-800/80 text-slate-800 dark:text-slate-200 border border-slate-200/60 dark:border-slate-700/60 rounded-bl-none whitespace-pre-line'
                }`}
              >
                <div>{msg.text}</div>
                <span className="text-[9px] opacity-60 block text-right font-mono">{msg.timestamp}</span>
              </div>

              {msg.role === 'user' && (
                <div className="w-8 h-8 rounded-xl bg-blue-600 text-white flex items-center justify-center flex-shrink-0 font-bold text-xs">
                  U
                </div>
              )}
            </div>
          ))}

          {loading && (
            <div className="flex gap-3 items-center text-xs text-slate-400 font-mono">
              <RefreshCw className="w-4 h-4 animate-spin text-cyan-500" />
              <span>Analyzing atmospheric vectors with Gemini 2.5...</span>
            </div>
          )}
        </div>

        {/* Quick Suggestions & Input */}
        <div className="p-4 border-t border-slate-100 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-900/50 space-y-3">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {quickPrompts.map((qp, idx) => (
              <button
                key={idx}
                onClick={() => handleSendPrompt(qp)}
                className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-[11px] font-semibold text-slate-600 dark:text-slate-300 whitespace-nowrap hover:border-cyan-500 transition-colors"
              >
                💡 {qp}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendPrompt();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Ask AtmosIQ AI Copilot anything about air quality, health, or policy..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
            <button
              type="submit"
              disabled={loading || !prompt.trim()}
              className="p-3 rounded-2xl bg-cyan-500 hover:bg-cyan-400 disabled:opacity-50 text-slate-950 font-bold transition-all"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};
