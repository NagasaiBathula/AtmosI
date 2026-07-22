import React from 'react';
import { Settings, Moon, Sun, Bell, Database, Shield, Sliders } from 'lucide-react';

interface GovSettingsViewProps {
  darkMode: boolean;
  onToggleDarkMode: () => void;
}

export const GovSettingsView: React.FC<GovSettingsViewProps> = ({ darkMode, onToggleDarkMode }) => {
  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <h2 className="text-base font-bold text-white font-mono flex items-center gap-2">
            <Settings className="w-5 h-5 text-blue-400" /> Command Center Portal Configuration
          </h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-white">Visual Interface Theme</h4>
              <p className="text-[11px] text-slate-400">Toggle dark / light display mode for night shifts.</p>
            </div>
            <button
              onClick={onToggleDarkMode}
              className="p-2.5 rounded-xl bg-slate-800 text-white hover:bg-slate-700 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-blue-400" />}
            </button>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 flex items-center justify-between">
            <div>
              <h4 className="text-xs font-bold text-white">Automatic CPCB Telemetry Sync</h4>
              <p className="text-[11px] text-slate-400">Sync with Central Pollution Control Board API every 60 seconds.</p>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold font-mono">
              ENABLED
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
