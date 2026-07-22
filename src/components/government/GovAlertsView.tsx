import React, { useState } from 'react';
import {
  AlertTriangle,
  Radio,
  Flame,
  Send,
  Bell,
  CheckCircle2,
  ShieldAlert,
  Wind,
  Building,
  X,
} from 'lucide-react';
import { MOCK_ALERTS } from '../../data/mockData';
import { AirAlert } from '../../types';

interface GovAlertsViewProps {
  currentCity: string;
}

export const GovAlertsView: React.FC<GovAlertsViewProps> = ({ currentCity }) => {
  const [alertsList, setAlertsList] = useState<AirAlert[]>([
    ...MOCK_ALERTS,
    {
      id: 'ALT-104',
      title: 'Smoke Spike Detected: Agricultural Stubble Cluster',
      severity: 'critical',
      message: 'Satellite infrared sensor detected 14 crop residue fires 22km north-west of city boundary.',
      timestamp: '5 minutes ago',
      region: 'North-West Border',
      actionRequired: 'Dispatch bio-sprayer squadron.',
      read: false,
    },
    {
      id: 'ALT-105',
      title: 'Industrial Stack Violation: Wazirpur Unit 8',
      severity: 'critical',
      message: 'SO2 concentration exceeded 180 ppb safety limit for 45 consecutive minutes.',
      timestamp: '20 minutes ago',
      region: 'Wazirpur Cluster',
      actionRequired: 'Issue power curtailment order.',
      read: false,
    },
  ]);

  const [isBroadcastModal, setIsBroadcastModal] = useState(false);
  const [broadcastTitle, setBroadcastTitle] = useState('');
  const [broadcastMessage, setBroadcastMessage] = useState('');
  const [broadcastTarget, setBroadcastTarget] = useState('All Citizens & Outdoor Workers');

  const handleBroadcast = (e: React.FormEvent) => {
    e.preventDefault();
    if (!broadcastTitle || !broadcastMessage) return;

    const newAlert: AirAlert = {
      id: `ALT-${Date.now().toString().slice(-3)}`,
      title: broadcastTitle,
      severity: 'critical',
      message: broadcastMessage,
      timestamp: 'Just now',
      region: currentCity,
      actionRequired: 'Follow safety advisory.',
      read: false,
    };

    setAlertsList([newAlert, ...alertsList]);
    setIsBroadcastModal(false);
    setBroadcastTitle('');
    setBroadcastMessage('');
    alert(`Emergency Advisory broadcasted to all active AtmosIQ citizen apps in ${currentCity}!`);
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-bold font-mono">
            <Radio className="w-3.5 h-3.5 animate-pulse text-rose-400" />
            EMERGENCY ALERT & BROADCAST COMMAND
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Hazard Triggers & City-Wide Emergency Advisories ({currentCity})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Automated satellite thermal detection, sensor violation spikes, and direct municipal app push notifications.
          </p>
        </div>

        <button
          onClick={() => setIsBroadcastModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs font-mono shadow-lg shadow-rose-600/30 transition-all flex items-center gap-2 self-start md:self-auto"
        >
          <Radio className="w-4 h-4" /> Broadcast Emergency Advisory
        </button>
      </div>

      {/* Alerts Feed */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-rose-400" /> Real-Time Hazard Feed
          </h3>
          <span className="text-xs text-slate-400 font-mono">{alertsList.length} Active Incidents</span>
        </div>

        <div className="space-y-3">
          {alertsList.map((alt) => (
            <div
              key={alt.id}
              className={`p-4 rounded-2xl border transition-all space-y-2 ${
                alt.severity === 'critical'
                  ? 'bg-rose-500/10 border-rose-500/30 text-rose-200'
                  : 'bg-amber-500/10 border-amber-500/30 text-amber-200'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-2.5">
                  <AlertTriangle
                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      alt.severity === 'critical' ? 'text-rose-400' : 'text-amber-400'
                    }`}
                  />
                  <div>
                    <h4 className="text-xs sm:text-sm font-bold text-white flex items-center gap-2">
                      {alt.title}
                      <span className="text-[10px] font-mono font-bold uppercase px-2 py-0.2 rounded bg-slate-900 text-slate-300">
                        {alt.region}
                      </span>
                    </h4>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">{alt.message}</p>
                  </div>
                </div>

                <span className="text-[10px] font-mono text-slate-400 shrink-0">{alt.timestamp}</span>
              </div>

              {alt.actionRequired && (
                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Target Action: <strong className="text-white">{alt.actionRequired}</strong></span>
                  <span className="text-rose-400 font-bold">CRITICAL PRIORITY</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Broadcast Modal */}
      {isBroadcastModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div className="bg-[#12192b] border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4 font-sans">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white font-mono text-sm flex items-center gap-2">
                <Radio className="w-4 h-4 text-rose-400" /> Broadcast City Emergency Push
              </h3>
              <button onClick={() => setIsBroadcastModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleBroadcast} className="space-y-4 text-xs">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold font-mono">Advisory Headline *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. GRAP-3 Severe AQI Alert: Limit Outdoor Activities"
                  value={broadcastTitle}
                  onChange={(e) => setBroadcastTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold font-mono">Target Audience</label>
                <select
                  value={broadcastTarget}
                  onChange={(e) => setBroadcastTarget(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-rose-500"
                >
                  <option value="All Citizens & Outdoor Workers">All Citizens & Outdoor Workers</option>
                  <option value="Schools & Primary Care Centers">Schools & Primary Care Centers</option>
                  <option value="Commercial Freight Logistics Operators">Commercial Freight Logistics Operators</option>
                  <option value="Industrial Factory Managers">Industrial Factory Managers</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold font-mono">Advisory Message Body *</label>
                <textarea
                  rows={3}
                  required
                  placeholder="Detailed instructions for citizens, masks, vehicle restrictions..."
                  value={broadcastMessage}
                  onChange={(e) => setBroadcastMessage(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-rose-500"
                />
              </div>

              <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-[11px] text-rose-300 font-mono">
                ⚠️ Sending will dispatch real-time push notification & SMS alerts to all active AtmosIQ users in {currentCity}.
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsBroadcastModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-rose-600 text-white font-bold flex items-center gap-1.5 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" /> Broadcast Advisory Now
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
