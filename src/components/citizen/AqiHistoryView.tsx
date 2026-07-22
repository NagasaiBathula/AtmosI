import React, { useState } from 'react';
import {
  Clock,
  Calendar,
  Sparkles,
  TrendingUp,
  TrendingDown,
  Info,
  BarChart3,
  FileText,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';

interface AqiHistoryViewProps {
  currentCity: string;
}

export const AqiHistoryView: React.FC<AqiHistoryViewProps> = ({ currentCity }) => {
  const [timeframe, setTimeframe] = useState<'daily' | 'weekly' | 'monthly'>('weekly');

  const dailyHistory = [
    { time: '12 AM', aqi: 98, pm25: 42, pm10: 88 },
    { time: '4 AM', aqi: 120, pm25: 58, pm10: 105 },
    { time: '8 AM', aqi: 162, pm25: 82, pm10: 134 },
    { time: '12 PM', aqi: 175, pm25: 89, pm10: 145 },
    { time: '4 PM', aqi: 160, pm25: 78, pm10: 128 },
    { time: '8 PM', aqi: 142, pm25: 68, pm10: 115 },
  ];

  const weeklyHistory = [
    { time: 'Mon', aqi: 162, pm25: 82, pm10: 134, note: 'Morning rush hour traffic spike' },
    { time: 'Tue', aqi: 148, pm25: 74, pm10: 122, note: 'Moderate wind dispersion' },
    { time: 'Wed', aqi: 118, pm25: 56, pm10: 95, note: 'Light rain cleared particulate dust' },
    { time: 'Thu', aqi: 95, pm25: 42, pm10: 78, note: 'Cleanest day of the week' },
    { time: 'Fri', aqi: 130, pm25: 62, pm10: 108, note: 'Industrial activity increase' },
    { time: 'Sat', aqi: 155, pm25: 78, pm10: 128, note: 'Thermal inversion layer' },
    { time: 'Sun', aqi: 142, pm25: 70, pm10: 116, note: 'Weekend reduced commercial baseline' },
  ];

  const monthlyHistory = [
    { time: 'Week 1', aqi: 152, pm25: 76, pm10: 125 },
    { time: 'Week 2', aqi: 138, pm25: 68, pm10: 112 },
    { time: 'Week 3', aqi: 115, pm25: 54, pm10: 92 },
    { time: 'Week 4', aqi: 162, pm25: 82, pm10: 134 },
  ];

  const chartData = timeframe === 'daily' ? dailyHistory : timeframe === 'weekly' ? weeklyHistory : monthlyHistory;

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
              <Clock className="w-3 h-3" /> HISTORICAL SENSOR ARCHIVE
            </span>
            <span className="text-xs text-slate-400">Multi-Year Baseline</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            AQI & Particulate History — {currentCity}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Track historical air quality trends, PM2.5 concentrations, and seasonal pollution cycles.
          </p>
        </div>

        {/* Timeframe Selector */}
        <div className="flex items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-2xl p-1.5 shrink-0">
          {(['daily', 'weekly', 'monthly'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                timeframe === tf
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tf.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Historical Chart Card */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold text-slate-200">
            {timeframe === 'daily' ? '24-Hour Timeline' : timeframe === 'weekly' ? '7-Day Trend Analysis' : 'Monthly Historical Trajectory'}
          </h3>

          <div className="flex items-center gap-4 text-xs font-mono">
            <span className="flex items-center gap-1.5 text-cyan-400">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400" /> Overall AQI
            </span>
            <span className="flex items-center gap-1.5 text-amber-400">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400" /> PM2.5 (µg/m³)
            </span>
          </div>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 20, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="aqiGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="pmGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[20, 200]} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 border border-slate-700 text-white p-3 rounded-xl shadow-xl text-xs space-y-1 font-mono">
                        <p className="font-bold text-cyan-400">{data.time || data.label}</p>
                        <p className="text-cyan-300 font-bold">AQI: {data.aqi}</p>
                        <p className="text-amber-400">PM2.5: {data.pm25} µg/m³</p>
                        <p className="text-slate-400">PM10: {data.pm10} µg/m³</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area type="monotone" dataKey="aqi" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#aqiGrad)" />
              <Area type="monotone" dataKey="pm25" stroke="#f59e0b" strokeWidth={2} fillOpacity={1} fill="url(#pmGrad)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Historical Breakdown Cards */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-200">Historical Spikes & AI Analysis Notes</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {weeklyHistory.map((item, idx) => (
            <div key={idx} className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-3">
              <div className="flex items-center justify-between pb-2 border-b border-slate-800">
                <span className="font-bold text-white text-sm">{item.time}</span>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                  AQI {item.aqi}
                </span>
              </div>
              <div className="text-xs text-slate-400 space-y-1">
                <div>PM2.5: <strong className="text-amber-400 font-mono">{item.pm25} µg/m³</strong></div>
                <div>PM10: <strong className="text-slate-200 font-mono">{item.pm10} µg/m³</strong></div>
              </div>
              <p className="text-[11px] text-slate-300 bg-slate-900/90 p-2.5 rounded-xl border border-slate-800 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                <span>{item.note}</span>
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
