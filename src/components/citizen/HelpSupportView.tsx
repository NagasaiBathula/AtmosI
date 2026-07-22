import React, { useState } from 'react';
import {
  HelpCircle,
  ChevronDown,
  Phone,
  Mail,
  MessageSquare,
  AlertTriangle,
  Send,
  CheckCircle2,
  Sparkles,
  LifeBuoy,
} from 'lucide-react';

interface HelpSupportViewProps {
  onOpenReportModal?: () => void;
}

export const HelpSupportView: React.FC<HelpSupportViewProps> = ({ onOpenReportModal }) => {
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [feedbackText, setFeedbackText] = useState('');
  const [feedbackSent, setFeedbackSent] = useState(false);

  const faqs = [
    {
      q: 'How is the AtmosIQ AQI calculated?',
      a: 'AtmosIQ calculates real-time Air Quality Index using municipal IoT sensor arrays monitoring PM2.5, PM10, NO2, CO, SO2, and O3. Values are standardized according to National Air Quality Standards.',
    },
    {
      q: 'Which mask type is best for PM2.5 protection?',
      a: 'An N95 or FFP2 certified respirator mask filters at least 95% of non-oily airborne particles down to 0.3 microns. Cloth or surgical masks do not create an airtight face seal required against fine combustion dust.',
    },
    {
      q: 'How accurate are the Gemini AI 72-hour forecasts?',
      a: 'Our deep neural dispersion model achieves a 94.2% historical prediction accuracy by combining satellite optical depth, Doppler radar wind velocity vectors, and local traffic emission baselines.',
    },
    {
      q: 'How can I report illegal burning or construction dust?',
      a: 'Click "Report Pollution Issue" in the header or button below. You can attach geo-tagged photos, select the pollution category, and submit directly to the Pollution Control Board squad.',
    },
  ];

  const handleSendFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedbackText) return;
    setFeedbackSent(true);
    setFeedbackText('');
    setTimeout(() => setFeedbackSent(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
              <LifeBuoy className="w-3 h-3" /> CITIZEN SUPPORT & DESK
            </span>
            <span className="text-xs text-slate-400">24/7 Municipal Helpline</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">Help, FAQs & Municipal Contacts</h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Get answers to air quality questions or connect directly with Pollution Control Officers.
          </p>
        </div>

        {onOpenReportModal && (
          <button
            onClick={onOpenReportModal}
            className="px-4 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-bold transition-all shadow-lg shadow-rose-600/30 flex items-center gap-2 shrink-0"
          >
            <AlertTriangle className="w-4 h-4" /> Report Air Issue
          </button>
        )}
      </div>

      {/* Grid: FAQs (7 Cols) & Direct Contacts (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* FAQs Accordion */}
        <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 pb-2 border-b border-slate-800 flex items-center gap-2">
            <HelpCircle className="w-4 h-4 text-cyan-400" /> Frequently Asked Questions
          </h3>

          <div className="space-y-3">
            {faqs.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-slate-900 border border-slate-800 overflow-hidden transition-all"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-4 text-left flex items-center justify-between text-xs font-bold text-white hover:text-cyan-400 transition-colors"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180 text-cyan-400' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-4 pb-4 pt-1 text-xs text-slate-300 leading-relaxed border-t border-slate-800/60 bg-slate-950/40">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Support Hotline & Feedback */}
        <div className="lg:col-span-5 space-y-5">
          {/* Support Direct Contacts */}
          <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
            <h3 className="text-sm font-bold text-slate-200 pb-2 border-b border-slate-800 flex items-center gap-2">
              <Phone className="w-4 h-4 text-emerald-400" /> Emergency Municipal Helplines
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">Pollution Control Board Control Room</h4>
                  <p className="text-slate-400 font-mono">Toll-Free: 1800-425-1010</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/10 text-emerald-400">
                  24/7 Active
                </span>
              </div>

              <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="font-bold text-white">Medical Emergency Ambulance</h4>
                  <p className="text-slate-400 font-mono">Dial: 108</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-500/10 text-rose-400">
                  Immediate Response
                </span>
              </div>
            </div>
          </div>

          {/* Feedback Form */}
          <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-400" /> Submit Portal Feedback
            </h3>

            <form onSubmit={handleSendFeedback} className="space-y-3 text-xs">
              <textarea
                rows={3}
                required
                placeholder="Share your thoughts on the platform..."
                value={feedbackText}
                onChange={(e) => setFeedbackText(e.target.value)}
                className="w-full p-3 rounded-2xl bg-slate-900 border border-slate-800 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
              />

              <div className="flex items-center justify-between">
                {feedbackSent && (
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <CheckCircle2 className="w-4 h-4" /> Feedback received!
                  </span>
                )}
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-all ml-auto flex items-center gap-1.5"
                >
                  <Send className="w-3.5 h-3.5" /> Submit
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
