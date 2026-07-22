import React, { useState } from 'react';
import {
  Settings,
  Sun,
  Moon,
  Bell,
  Eye,
  Volume2,
  MapPin,
  Shield,
  Sliders,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface SettingsViewProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  darkMode,
  onToggleDarkMode,
}) => {
  const [fontSize, setFontSize] = useState<'normal' | 'large' | 'xlarge'>('normal');
  const [highContrast, setHighContrast] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [pushAlerts, setPushAlerts] = useState(true);
  const [emailDigest, setEmailDigest] = useState(true);
  const [locationTracking, setLocationTracking] = useState(true);

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
              <Settings className="w-3 h-3" /> SYSTEM PREFERENCES
            </span>
            <span className="text-xs text-slate-400">Custom UI & Accessibility</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">Portal Settings & Accessibility</h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Customize visual theme, notification frequencies, high contrast mode, and motion preferences.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Visual & Theme Settings */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-5">
          <h3 className="text-sm font-bold text-slate-200 pb-2 border-b border-slate-800 flex items-center gap-2">
            <Sun className="w-4 h-4 text-amber-400" /> Theme & Appearance
          </h3>

          <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-900 border border-slate-800 text-xs">
            <div>
              <h4 className="font-bold text-white">Color Theme</h4>
              <p className="text-slate-400">Switch between Dark Twilight and Light Minimalist</p>
            </div>
            <button
              onClick={onToggleDarkMode}
              className="px-4 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-2"
            >
              {darkMode ? <Moon className="w-4 h-4 text-cyan-300" /> : <Sun className="w-4 h-4 text-amber-300" />}
              {darkMode ? 'Dark Mode' : 'Light Mode'}
            </button>
          </div>

          <div className="space-y-2 text-xs">
            <label className="font-bold text-slate-300 block">Font Scale Adjustment</label>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: 'normal', label: 'Normal (100%)' },
                { id: 'large', label: 'Large (115%)' },
                { id: 'xlarge', label: 'Extra Large (130%)' },
              ].map((s) => (
                <button
                  key={s.id}
                  onClick={() => setFontSize(s.id as any)}
                  className={`p-3 rounded-2xl border text-center font-bold transition-all ${
                    fontSize === s.id
                      ? 'bg-blue-600/20 border-blue-500 text-cyan-400'
                      : 'bg-slate-900 border-slate-800 text-slate-400'
                  }`}
                >
                  {s.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Accessibility Suite */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 pb-2 border-b border-slate-800 flex items-center gap-2">
            <Eye className="w-4 h-4 text-cyan-400" /> Accessibility & Assistive Suite
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <h4 className="font-bold text-white">High Contrast Mode</h4>
                <p className="text-slate-400">Enhance border contrast and legibility</p>
              </div>
              <input
                type="checkbox"
                checked={highContrast}
                onChange={(e) => setHighContrast(e.target.checked)}
                className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-cyan-500"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <h4 className="font-bold text-white">Reduced Motion</h4>
                <p className="text-slate-400">Disable smooth scale and fade animations</p>
              </div>
              <input
                type="checkbox"
                checked={reducedMotion}
                onChange={(e) => setReducedMotion(e.target.checked)}
                className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-cyan-500"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Notifications & Permissions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 pb-2 border-b border-slate-800 flex items-center gap-2">
            <Bell className="w-4 h-4 text-amber-400" /> Push Alert Rules
          </h3>

          <div className="space-y-3 text-xs">
            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <h4 className="font-bold text-white">Emergency PM2.5 Push Alerts</h4>
                <p className="text-slate-400">Immediate alerts when local AQI exceeds 150</p>
              </div>
              <input
                type="checkbox"
                checked={pushAlerts}
                onChange={(e) => setPushAlerts(e.target.checked)}
                className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-cyan-500"
              />
            </div>

            <div className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-900 border border-slate-800">
              <div>
                <h4 className="font-bold text-white">Daily Morning Air Summary Email</h4>
                <p className="text-slate-400">Receive morning forecast at 7:00 AM</p>
              </div>
              <input
                type="checkbox"
                checked={emailDigest}
                onChange={(e) => setEmailDigest(e.target.checked)}
                className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-cyan-500"
              />
            </div>
          </div>
        </div>

        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 pb-2 border-b border-slate-800 flex items-center gap-2">
            <MapPin className="w-4 h-4 text-emerald-400" /> Location Permissions
          </h3>

          <div className="p-3.5 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs">
            <div>
              <h4 className="font-bold text-white">Continuous GPS Micro-Telemetry</h4>
              <p className="text-slate-400">Fetch nearest IoT sensor readings dynamically</p>
            </div>
            <input
              type="checkbox"
              checked={locationTracking}
              onChange={(e) => setLocationTracking(e.target.checked)}
              className="w-5 h-5 rounded bg-slate-800 border-slate-700 text-cyan-500"
            />
          </div>
        </div>
      </div>
    </div>
  );
};
