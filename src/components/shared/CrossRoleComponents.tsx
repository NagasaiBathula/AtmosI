import React, { useState } from 'react';
import {
  Globe,
  Settings,
  HelpCircle,
  MessageSquare,
  X,
  Check,
  Sun,
  Moon,
  Sliders,
  Bell,
  User,
  Shield,
  Eye,
  Send,
  Sparkles,
} from 'lucide-react';
import { usePersonalization, Language } from '../../context/PersonalizationContext';

// 1. Language Switcher Dropdown / Pills
export const LanguageSwitcher: React.FC = () => {
  const { personalization, setLanguage } = usePersonalization();
  const [open, setOpen] = useState(false);

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'ta', name: 'தமிழ் (Tamil)' },
    { code: 'mr', name: 'मराठी (Marathi)' },
    { code: 'bn', name: 'বাংলা (Bengali)' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
  ];

  const currentLangObj = languages.find((l) => l.code === personalization.language) || languages[0];

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 text-xs font-semibold hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
      >
        <Globe className="w-3.5 h-3.5 text-cyan-500" />
        <span>{currentLangObj.name}</span>
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-2xl p-2 z-50 space-y-1">
          <div className="px-2 py-1 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            Select Platform Language
          </div>
          {languages.map((l) => (
            <button
              key={l.code}
              onClick={() => {
                setLanguage(l.code);
                setOpen(false);
              }}
              className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                personalization.language === l.code
                  ? 'bg-cyan-500/10 text-cyan-500 font-bold'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <span>{l.name}</span>
              {personalization.language === l.code && <Check className="w-3.5 h-3.5 text-cyan-500" />}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// 2. Settings Drawer
export const SettingsDrawer: React.FC<{ isOpen: boolean; onClose: () => void }> = ({
  isOpen,
  onClose,
}) => {
  const { personalization, setHealthPreferences, toggleHighContrast, toggleReducedMotion } =
    usePersonalization();

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 max-w-md w-full h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto space-y-6">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-cyan-500" />
            <h2 className="font-bold text-slate-900 dark:text-white text-base">AtmosIQ Platform Settings</h2>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Settings Body */}
        <div className="space-y-6 flex-1 text-xs">
          {/* Health Group */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <User className="w-4 h-4 text-cyan-500" />
              Health Sensitivity Profile
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {(['General', 'Asthma/Respiratory', 'Senior', 'Parent/Child'] as const).map((group) => (
                <button
                  key={group}
                  onClick={() => setHealthPreferences({ sensitivityGroup: group })}
                  className={`p-2.5 rounded-xl border text-left transition-colors ${
                    personalization.healthPreferences.sensitivityGroup === group
                      ? 'bg-cyan-500/10 border-cyan-500 text-cyan-500 font-bold'
                      : 'bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300'
                  }`}
                >
                  {group}
                </button>
              ))}
            </div>
          </div>

          {/* Alert Thresholds */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Bell className="w-4 h-4 text-amber-500" />
              Push Alert Threshold (AQI {personalization.healthPreferences.thresholdAqi})
            </h3>
            <input
              type="range"
              min="50"
              max="300"
              step="10"
              value={personalization.healthPreferences.thresholdAqi}
              onChange={(e) => setHealthPreferences({ thresholdAqi: Number(e.target.value) })}
              className="w-full accent-cyan-500 cursor-pointer"
            />
            <p className="text-[10px] text-slate-400">
              Triggers emergency notifications when local AQI exceeds {personalization.healthPreferences.thresholdAqi}.
            </p>
          </div>

          {/* Accessibility & Visual Controls */}
          <div className="space-y-3">
            <h3 className="font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <Eye className="w-4 h-4 text-purple-500" />
              Accessibility & UI Preferences
            </h3>
            <div className="space-y-2">
              <button
                onClick={toggleHighContrast}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
              >
                <span>High Contrast Mode</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${personalization.highContrast ? 'bg-cyan-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
                  {personalization.highContrast ? 'ON' : 'OFF'}
                </span>
              </button>

              <button
                onClick={toggleReducedMotion}
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700"
              >
                <span>Reduced Motion Animations</span>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${personalization.reducedMotion ? 'bg-cyan-500 text-slate-950' : 'bg-slate-700 text-slate-300'}`}>
                  {personalization.reducedMotion ? 'ON' : 'OFF'}
                </span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <button
            onClick={onClose}
            className="w-full py-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md"
          >
            Save Preferences
          </button>
        </div>

      </div>
    </div>
  );
};

// 3. Floating Support & Feedback Widget
export const FeedbackSupportWidget: React.FC = () => {
  const [open, setOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!feedback.trim()) return;
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFeedback('');
      setOpen(false);
    }, 2000);
  };

  return (
    <div className="fixed bottom-6 right-6 z-40">
      {open ? (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl w-80 p-5 shadow-2xl space-y-3 animate-fade-in">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-cyan-500" />
              <h4 className="font-bold text-slate-900 dark:text-white text-xs">AtmosIQ Platform Feedback</h4>
            </div>
            <button onClick={() => setOpen(false)} className="text-slate-400 hover:text-white">
              <X className="w-4 h-4" />
            </button>
          </div>

          {submitted ? (
            <div className="p-3 text-center text-xs text-emerald-400 font-bold space-y-1">
              <Check className="w-6 h-6 mx-auto text-emerald-400" />
              <div>Thank you! Your feedback has been received.</div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <textarea
                placeholder="Suggest a feature or report an AQI sensor issue..."
                value={feedback}
                onChange={(e) => setFeedback(e.target.value)}
                className="w-full h-24 p-3 rounded-2xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              />
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
              >
                <Send className="w-3.5 h-3.5" />
                <span>Submit Feedback</span>
              </button>
            </form>
          )}
        </div>
      ) : (
        <button
          onClick={() => setOpen(true)}
          className="p-3.5 rounded-full bg-cyan-600 hover:bg-cyan-500 text-white shadow-xl shadow-cyan-500/30 hover:scale-110 active:scale-95 transition-all flex items-center gap-2 text-xs font-bold"
        >
          <MessageSquare className="w-4 h-4" />
          <span className="hidden sm:inline">Feedback</span>
        </button>
      )}
    </div>
  );
};
