import React, { useState } from 'react';
import {
  Cloud,
  Sun,
  CloudRain,
  Wind,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  AlertTriangle,
  ChevronRight,
  Info,
  Calendar,
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { getAQIColor, getAQILevel } from '../../lib/utils';

interface ForecastViewProps {
  currentCity: string;
}

export const ForecastView: React.FC<ForecastViewProps> = ({ currentCity }) => {
  const [activeTab, setActiveTab] = useState<'24h' | '48h' | '72h' | '7d'>('24h');

  // Datasets for different time ranges
  const data24h = [
    { time: '06:00 AM', aqi: 110, temp: '26°C', risk: 'Moderate', confidence: 96 },
    { time: '09:00 AM', aqi: 162, temp: '29°C', risk: 'High', confidence: 95 },
    { time: '12:00 PM', aqi: 175, temp: '32°C', risk: 'High', confidence: 94 },
    { time: '03:00 PM', aqi: 168, temp: '33°C', risk: 'High', confidence: 93 },
    { time: '06:00 PM', aqi: 154, temp: '30°C', risk: 'Moderate', confidence: 92 },
    { time: '09:00 PM', aqi: 140, temp: '28°C', risk: 'Moderate', confidence: 91 },
    { time: '12:00 AM', aqi: 125, temp: '26°C', risk: 'Moderate', confidence: 90 },
  ];

  const data7d = [
    { time: 'Today (Mon)', aqi: 162, temp: '32°C', weather: 'Sunny', risk: 'Moderate', confidence: 95, ai: 'Peak traffic dust expected in the morning.' },
    { time: 'Tue', aqi: 148, temp: '31°C', weather: 'Partly Cloudy', risk: 'Moderate', confidence: 92, ai: 'Favorable winds disperse PM2.5 particles.' },
    { time: 'Wed', aqi: 118, temp: '29°C', weather: 'Light Rain', risk: 'Low', confidence: 90, ai: 'Precipitation will cleanse ambient particulate matter.' },
    { time: 'Thu', aqi: 95, temp: '28°C', weather: 'Clear', risk: 'Low', confidence: 88, ai: 'Excellent outdoor conditions expected.' },
    { time: 'Fri', aqi: 130, temp: '30°C', weather: 'Sunny', risk: 'Moderate', confidence: 86, ai: 'Industrial activity surge over weekend start.' },
    { time: 'Sat', aqi: 155, temp: '32°C', weather: 'Hazy', risk: 'High', confidence: 84, ai: 'Thermal inversion traps surface emissions.' },
    { time: 'Sun', aqi: 142, temp: '31°C', weather: 'Partly Cloudy', risk: 'Moderate', confidence: 82, ai: 'Reduced commercial traffic improves baseline air.' },
  ];

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
              <Sparkles className="w-3 h-3" /> GEMINI AI ATMOSPHERIC ENGINE
            </span>
            <span className="text-xs text-slate-400">94% Historical Accuracy</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Predictive Air Quality Forecast — {currentCity}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            AI-modeled multi-horizon dispersion forecasts incorporating weather, winds, and municipal satellite telemetry.
          </p>
        </div>

        {/* Range Selector Pill Switch */}
        <div className="flex items-center gap-1 bg-slate-900/90 border border-slate-800 rounded-2xl p-1.5 shrink-0">
          {(['24h', '48h', '72h', '7d'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                activeTab === tab
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tab.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Main Prediction Trend Chart Card */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200">
              {activeTab === '7d' ? '7-Day AQI Trajectory' : 'Hourly AQI Prediction Curve'}
            </h3>
            <p className="text-xs text-slate-400">Calculated with 3D wind velocity vector models</p>
          </div>

          <div className="flex items-center gap-3 text-xs font-mono">
            <span className="flex items-center gap-1 text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400" /> &lt;100 Good
            </span>
            <span className="flex items-center gap-1 text-amber-400">
              <span className="w-2 h-2 rounded-full bg-amber-400" /> 101-150 Moderate
            </span>
            <span className="flex items-center gap-1 text-rose-400">
              <span className="w-2 h-2 rounded-full bg-rose-400" /> 150+ Poor
            </span>
          </div>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={activeTab === '7d' ? data7d : data24h}
              margin={{ top: 10, right: 20, left: -20, bottom: 0 }}
            >
              <defs>
                <linearGradient id="aqiForecastGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="time"
                stroke="#64748b"
                fontSize={11}
                tickLine={false}
              />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[50, 220]} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 border border-slate-700 text-white p-3 rounded-xl shadow-xl text-xs space-y-1 font-mono">
                        <p className="font-bold text-cyan-400">{data.day || data.time}</p>
                        <p className="text-amber-400 font-extrabold">{data.aqi} AQI ({data.risk} Risk)</p>
                        <p className="text-slate-400">Confidence: {data.confidence}%</p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area
                type="monotone"
                dataKey="aqi"
                stroke="#3b82f6"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#aqiForecastGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Forecast Cards Grid */}
      <div className="space-y-4">
        <h3 className="text-sm font-bold text-slate-200">
          Detailed Forecast Breakdown & Health Directives
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {data7d.map((item, idx) => {
            const levelInfo = getAQILevel(item.aqi);
            const colors = getAQIColor(item.aqi);
            return (
              <div
                key={idx}
                className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-4 hover:border-slate-700 transition-all"
              >
                {/* Top Card Line */}
                <div className="flex items-center justify-between pb-2 border-b border-slate-800/80">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-cyan-400" />
                    <span className="font-bold text-white text-sm">{item.time}</span>
                  </div>
                  <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${colors.badgeBg}`}>
                    AQI {item.aqi}
                  </span>
                </div>

                {/* Weather & Temp Info */}
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-2">
                    <Sun className="w-4 h-4 text-amber-400" />
                    <span className="text-slate-300 font-medium">{item.weather}</span>
                  </div>
                  <span className="text-white font-mono font-bold">{item.temp}</span>
                </div>

                {/* AI Explanation Card */}
                <div className="p-3 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs space-y-1.5">
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                    <span className="flex items-center gap-1 text-cyan-400">
                      <Sparkles className="w-3 h-3" /> AI Reasoning
                    </span>
                    <span>{item.confidence}% Confidence</span>
                  </div>
                  <p className="text-slate-300 leading-snug">{item.ai}</p>
                </div>

                {/* Health Recommendation Footer */}
                <div className="pt-1 flex items-center justify-between text-[11px]">
                  <span className="text-slate-400">Risk Profile:</span>
                  <span className={`font-bold font-mono ${item.aqi > 150 ? 'text-rose-400' : 'text-amber-400'}`}>
                    {item.risk} Risk
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
