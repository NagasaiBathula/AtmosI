import React, { useState, useEffect } from 'react';
import { X, Bell, Loader2 } from 'lucide-react';
import { MOCK_ALERTS } from '../data/mockData';
import { api } from '../services/apiClient';

interface AlertsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  currentCity?: string;
}

export const AlertsDrawer: React.FC<AlertsDrawerProps> = ({ isOpen, onClose, currentCity }) => {
  const [alerts, setAlerts] = useState<any[]>(MOCK_ALERTS);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      api
        .getActiveAlerts(currentCity)
        .then((res) => {
          if (Array.isArray(res) && res.length > 0) {
            setAlerts(res);
          }
        })
        .catch(() => {
          // fallback to MOCK_ALERTS
        })
        .finally(() => setLoading(false));
    }
  }, [isOpen, currentCity]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/50 backdrop-blur-sm animate-fade-in">
      <div className="w-full max-w-sm bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 h-full p-6 shadow-2xl flex flex-col justify-between space-y-4">
        
        <div className="space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
            <div className="flex items-center gap-2">
              <Bell className="w-5 h-5 text-rose-500" />
              <h3 className="font-bold text-slate-900 dark:text-white font-mono text-sm">
                Air Intelligence Alerts
              </h3>
            </div>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-slate-600 dark:hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-3 overflow-y-auto max-h-[75vh] pr-1">
            {loading ? (
              <div className="py-12 flex flex-col items-center justify-center text-slate-400 space-y-2">
                <Loader2 className="w-6 h-6 animate-spin text-blue-500" />
                <span className="text-xs">Fetching active broadcast alerts...</span>
              </div>
            ) : (
              alerts.map((alert, idx) => (
                <div
                  key={alert._id || alert.id || idx}
                  className={`p-3.5 rounded-2xl border space-y-2 ${
                    alert.severity === 'critical'
                      ? 'border-rose-500/30 bg-rose-500/5'
                      : alert.severity === 'warning'
                      ? 'border-amber-500/30 bg-amber-500/5'
                      : 'border-blue-500/30 bg-blue-500/5'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase font-mono ${
                        alert.severity === 'critical'
                          ? 'bg-rose-500 text-white'
                          : alert.severity === 'warning'
                          ? 'bg-amber-500 text-white'
                          : 'bg-blue-500 text-white'
                      }`}
                    >
                      {alert.severity}
                    </span>
                    <span className="text-[10px] text-slate-400">
                      {alert.createdAt ? new Date(alert.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : alert.timestamp || 'Active'}
                    </span>
                  </div>

                  <h4 className="font-bold text-xs text-slate-900 dark:text-white">{alert.title}</h4>
                  <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{alert.message}</p>

                  {(alert.actionRequired || alert.category) && (
                    <div className="text-[10px] font-semibold text-rose-600 dark:text-rose-400 bg-white/60 dark:bg-slate-800/80 p-2 rounded-xl border border-slate-200 dark:border-slate-700">
                      Advisory Category: {alert.category || alert.actionRequired}
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>

        <button
          onClick={onClose}
          className="w-full py-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 font-bold text-xs text-slate-700 dark:text-slate-300"
        >
          Dismiss All Alerts
        </button>
      </div>
    </div>
  );
};
