import React, { useState } from 'react';
import {
  Bell,
  AlertTriangle,
  Wind,
  Heart,
  Building2,
  Check,
  Trash2,
  CheckCheck,
  Filter,
} from 'lucide-react';

interface NotificationsViewProps {
  currentCity: string;
}

export const NotificationsView: React.FC<NotificationsViewProps> = ({ currentCity }) => {
  const [filter, setFilter] = useState<'all' | 'unread' | 'emergency' | 'health'>('all');

  const [notifications, setNotifications] = useState([
    {
      id: '1',
      type: 'emergency',
      title: `Emergency High AQI Alert in ${currentCity}`,
      message: 'PM2.5 levels surged to 184 µg/m³ near Punjabi Junction. Wear N95 masks outdoor.',
      time: '15 mins ago',
      read: false,
      severity: 'Critical',
    },
    {
      id: '2',
      type: 'health',
      title: 'Asthma Advisory Triggered',
      message: 'Air moisture drop with elevated particulate count. Keep rescue inhalers ready.',
      time: '1 hour ago',
      read: false,
      severity: 'Warning',
    },
    {
      id: '3',
      type: 'govt',
      title: 'Municipal Anti-Smog Spray Active',
      message: 'Water cannons dispatched across Financial District & Outer Ring Road.',
      time: '3 hours ago',
      read: true,
      severity: 'Info',
    },
    {
      id: '4',
      type: 'weather',
      title: 'Dust Storm Warning Dispatched',
      message: 'Northern winds carrying loose dust. Secure balcony windows.',
      time: '5 hours ago',
      read: true,
      severity: 'Warning',
    },
  ]);

  const handleMarkAllRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleToggleRead = (id: string) => {
    setNotifications(notifications.map((n) => (n.id === id ? { ...n, read: !n.read } : n)));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const filteredNotifs = notifications.filter((n) => {
    if (filter === 'unread' && n.read) return false;
    if (filter === 'emergency' && n.type !== 'emergency') return false;
    if (filter === 'health' && n.type !== 'health') return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
              <Bell className="w-3 h-3" /> ATMOSIQ DISPATCH FEED
            </span>
            <span className="text-xs text-slate-400">{notifications.filter((n) => !n.read).length} Unread Alerts</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Citizen Notification Center — {currentCity}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Real-time emergency alerts, health directives, and municipal spray dispatches.
          </p>
        </div>

        <button
          onClick={handleMarkAllRead}
          className="px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-cyan-400 text-xs font-bold transition-all flex items-center gap-2 shrink-0"
        >
          <CheckCheck className="w-4 h-4" /> Mark All as Read
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
        {(['all', 'unread', 'emergency', 'health'] as const).map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-2xl border text-xs font-bold capitalize transition-all ${
              filter === f
                ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/30'
                : 'bg-[#12192b] border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {f} Notifications
          </button>
        ))}
      </div>

      {/* Notification List */}
      <div className="space-y-3">
        {filteredNotifs.length === 0 ? (
          <div className="bg-[#12192b] border border-slate-800 rounded-3xl p-8 text-center text-slate-400 text-xs">
            No notifications found under this filter.
          </div>
        ) : (
          filteredNotifs.map((n) => (
            <div
              key={n.id}
              className={`p-5 rounded-3xl border transition-all flex items-start justify-between gap-4 ${
                !n.read
                  ? 'bg-[#12192b] border-cyan-500/40 shadow-lg shadow-cyan-500/5'
                  : 'bg-[#12192b]/60 border-slate-800/80'
              }`}
            >
              <div className="flex items-start gap-3.5">
                <div
                  className={`p-2.5 rounded-2xl border shrink-0 mt-0.5 ${
                    n.severity === 'Critical'
                      ? 'bg-rose-500/10 text-rose-400 border-rose-500/30'
                      : n.severity === 'Warning'
                      ? 'bg-amber-500/10 text-amber-400 border-amber-500/30'
                      : 'bg-blue-500/10 text-blue-400 border-blue-500/30'
                  }`}
                >
                  <AlertTriangle className="w-5 h-5" />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-bold text-white text-sm">{n.title}</h4>
                    {!n.read && (
                      <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
                    )}
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{n.message}</p>
                  <span className="text-[10px] text-slate-500 font-mono block pt-1">{n.time}</span>
                </div>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  onClick={() => handleToggleRead(n.id)}
                  className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition-colors"
                  title="Toggle Read Status"
                >
                  <Check className={`w-4 h-4 ${n.read ? 'text-emerald-400' : ''}`} />
                </button>
                <button
                  onClick={() => handleDelete(n.id)}
                  className="p-2 rounded-xl bg-slate-900 text-slate-500 hover:text-rose-400 transition-colors"
                  title="Delete Alert"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};
