import React from 'react';
import {
  BarChart2,
  TrendingDown,
  TrendingUp,
  Activity,
  Award,
  Layers,
  MapPin,
  Sparkles,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  CartesianGrid,
} from 'recharts';
import { CITIES_DATA } from '../../data/mockData';

interface GovAnalyticsViewProps {
  currentCity: string;
}

export const GovAnalyticsView: React.FC<GovAnalyticsViewProps> = ({ currentCity }) => {
  const trendData = [
    { month: 'Jan', lastYearAqi: 310, currentYearAqi: 285, target: 200 },
    { month: 'Feb', lastYearAqi: 290, currentYearAqi: 260, target: 200 },
    { month: 'Mar', lastYearAqi: 240, currentYearAqi: 210, target: 180 },
    { month: 'Apr', lastYearAqi: 190, currentYearAqi: 175, target: 150 },
    { month: 'May', lastYearAqi: 180, currentYearAqi: 160, target: 150 },
    { month: 'Jun', lastYearAqi: 140, currentYearAqi: 125, target: 120 },
  ];

  const wardComparisonData = [
    { ward: 'Anand Vihar', aqi: 342, reduction: '14%' },
    { ward: 'Wazirpur', aqi: 388, reduction: '18%' },
    { ward: 'Mundka', aqi: 315, reduction: '11%' },
    { ward: 'Punjabi Bagh', aqi: 278, reduction: '22%' },
    { ward: 'RK Puram', aqi: 245, reduction: '25%' },
    { ward: 'Lodhi Road', aqi: 185, reduction: '30%' },
  ];

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold font-mono">
            <BarChart2 className="w-3.5 h-3.5" />
            ENVIRONMENTAL INTELLIGENCE & ANALYTICS
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Historical Trends, Ward Benchmarking & Intervention Effectiveness
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Longitudinal air quality performance analytics, forecast verification, and municipal ROI tracking for {currentCity}.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right font-mono">
            <span className="text-[10px] text-slate-400 block">Forecast Accuracy</span>
            <span className="text-xl font-black text-emerald-400">94.8%</span>
          </div>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Year-over-Year AQI</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-emerald-400">-12.4%</span>
            <span className="text-xs text-slate-400">Improvement</span>
          </div>
          <p className="text-[10px] text-slate-500 font-sans">Compared to same period last year</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Intervention Effectiveness</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-blue-400">88.2%</span>
            <span className="text-xs text-slate-400">Success</span>
          </div>
          <p className="text-[10px] text-slate-500 font-sans">18 active actions achieved target</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Sensor Uptime</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-cyan-400">99.4%</span>
            <span className="text-xs text-slate-400">Reliability</span>
          </div>
          <p className="text-[10px] text-slate-500 font-sans">Continuous IoT stream telemetry</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-1">
          <span className="text-[11px] font-bold text-slate-400 uppercase">Municipal ROI</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-purple-400">3.4x</span>
            <span className="text-xs text-slate-400">Benefit</span>
          </div>
          <p className="text-[10px] text-slate-500 font-sans">Healthcare cost avoidance ratio</p>
        </div>
      </div>

      {/* Main Grid: YoY Trend Chart (7 Cols) + Ward Benchmarking (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* YoY Trend Chart */}
        <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
              <Activity className="w-4 h-4 text-emerald-400" /> Longitudinal AQI Comparison (2025 vs 2026)
            </h3>
            <span className="text-xs text-slate-400 font-mono">Monthly Averages</span>
          </div>

          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="month" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={[100, 350]} />
                <Tooltip
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900 border border-slate-700 text-white p-3 rounded-xl text-xs space-y-1 font-mono shadow-xl">
                          <p className="font-bold text-slate-300">{label}</p>
                          <p className="text-rose-400">2025 AQI: {payload[0]?.value}</p>
                          <p className="text-emerald-400 font-bold">2026 AQI: {payload[1]?.value}</p>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Line type="monotone" dataKey="lastYearAqi" stroke="#ef4444" strokeWidth={2} strokeDasharray="5 5" name="2025 AQI" />
                <Line type="monotone" dataKey="currentYearAqi" stroke="#10b981" strokeWidth={3} name="2026 AQI" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Ward Benchmarking */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-400" /> Ward-by-Ward Air Quality Matrix
            </h3>
            <span className="text-xs text-slate-400 font-mono">Reduction %</span>
          </div>

          <div className="space-y-2.5 max-h-[260px] overflow-y-auto pr-1">
            {wardComparisonData.map((ward, idx) => (
              <div
                key={idx}
                className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between font-mono text-xs"
              >
                <div>
                  <span className="font-bold text-white block">{ward.ward}</span>
                  <span className="text-[10px] text-slate-400">Current AQI: {ward.aqi}</span>
                </div>
                <div className="text-right">
                  <span className="text-emerald-400 font-black text-sm block">-{ward.reduction}</span>
                  <span className="text-[9px] text-slate-500 font-bold">AQI IMPROVEMENT</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
