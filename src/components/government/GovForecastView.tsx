import React, { useState } from 'react';
import {
  Clock,
  TrendingUp,
  AlertTriangle,
  Sparkles,
  Wind,
  Sun,
  ShieldAlert,
  Calendar,
  Layers,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Area,
  AreaChart,
} from 'recharts';
import { MOCK_24H_FORECAST, MOCK_7DAY_FORECAST } from '../../data/mockData';

interface GovForecastViewProps {
  currentCity: string;
}

export const GovForecastView: React.FC<GovForecastViewProps> = ({ currentCity }) => {
  const [timeframe, setTimeframe] = useState<'24h' | '48h' | '7d'>('24h');

  const activeData = timeframe === '7d' ? MOCK_7DAY_FORECAST : MOCK_24H_FORECAST;

  const expectedHotspots = [
    { zone: 'Anand Vihar Transit Hub', expectedAqi: 360, time: '20:00 PM Today', status: 'Severe Spike' },
    { zone: 'Wazirpur Industrial Cluster', expectedAqi: 340, time: '08:00 AM Tomorrow', status: 'Inversion Trap' },
    { zone: 'Mundka Demolition Site', expectedAqi: 310, time: '14:00 PM Tomorrow', status: 'Dust Resuspension' },
  ];

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold font-mono">
            <Clock className="w-3.5 h-3.5" />
            HIGH-ACCURACY FORECASTING MATRIX
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Multi-Scale AI Predictive Dispersion Model ({currentCity})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Deep neural ensemble predicting hourly AQI, meteorology inversion traps, and upcoming hotspot risks.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          {(['24h', '48h', '7d'] as const).map((tf) => (
            <button
              key={tf}
              onClick={() => setTimeframe(tf)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono transition-all uppercase ${
                timeframe === tf
                  ? 'bg-blue-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              {tf === '24h' ? '24 Hours' : tf === '48h' ? '48 Hours' : '7 Days'}
            </button>
          ))}
        </div>
      </div>

      {/* Main Chart Area */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-blue-400" />
            <h3 className="text-sm font-bold text-white font-mono">
              Predicted AQI Trajectory with 95% Confidence Band
            </h3>
          </div>
          <span className="text-xs text-slate-400 font-mono">Model Confidence: 94.2%</span>
        </div>

        <div className="h-64 w-full pt-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={activeData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
              <defs>
                <linearGradient id="colorAqi" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f97316" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#f97316" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
              <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[100, 400]} />
              <Tooltip
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    const data = payload[0].payload;
                    return (
                      <div className="bg-slate-900 border border-slate-700 text-white p-3 rounded-xl text-xs space-y-1 font-mono shadow-xl">
                        <p className="font-bold text-slate-300">{label}</p>
                        <p className="text-amber-400 font-extrabold">{data.aqi} AQI</p>
                        <p className="text-[10px] text-slate-400">
                          Confidence Range: {data.confidenceLower} - {data.confidenceUpper} AQI
                        </p>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Area type="monotone" dataKey="aqi" stroke="#f97316" strokeWidth={3} fillOpacity={1} fill="url(#colorAqi)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Meteorological Factors & Expected Hotspots Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Expected Hotspots Forecast (7 Cols) */}
        <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" /> Anticipated Hotspot Spikes
            </h3>
            <span className="text-xs text-slate-400 font-mono">Proactive Prevention</span>
          </div>

          <div className="space-y-3">
            {expectedHotspots.map((exp, idx) => (
              <div
                key={idx}
                className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="text-xs font-bold text-white">{exp.zone}</h4>
                  <p className="text-[11px] text-slate-400 mt-0.5">
                    Expected Peak: <strong className="text-slate-200">{exp.time}</strong>
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-xs font-mono font-black text-rose-400 block">{exp.expectedAqi} AQI</span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 font-mono">
                    {exp.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Weather Inversion Dynamics (5 Cols) */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
              <Wind className="w-4 h-4 text-cyan-400" /> Meteorological Inversion Factors
            </h3>
            <span className="text-xs text-slate-400 font-mono">IMD Sync</span>
          </div>

          <div className="space-y-3 text-xs">
            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Surface Wind Velocity:</span>
              <span className="font-bold text-white font-mono">6.2 km/h (Stagnant)</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Boundary Layer Height:</span>
              <span className="font-bold text-rose-400 font-mono">180m (Trapped Aerosols)</span>
            </div>

            <div className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between">
              <span className="text-slate-400">Relative Humidity:</span>
              <span className="font-bold text-amber-400 font-mono">78% (Smog Formation)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
