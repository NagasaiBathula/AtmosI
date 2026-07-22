import React, { useState } from 'react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts';
import { Download, Share2, Layers, Info, CheckCircle2 } from 'lucide-react';
import { CITIES_DATA, MOCK_POLLUTION_SOURCES } from '../../data/mockData';

interface ChartProps {
  title?: string;
  subtitle?: string;
  darkMode?: boolean;
}

// 1. AQI Trend & Forecast Chart
export const AqiTrendChart: React.FC<ChartProps & { data?: any[] }> = ({
  title = 'AQI History & 24h Predictive Trend',
  subtitle = 'Includes confidence interval boundary modeling',
  darkMode = true,
  data,
}) => {
  const chartData = data || [
    { time: '00:00', aqi: 182, lower: 170, upper: 194 },
    { time: '03:00', aqi: 195, lower: 180, upper: 210 },
    { time: '06:00', aqi: 210, lower: 195, upper: 225 },
    { time: '09:00', aqi: 240, lower: 220, upper: 260 },
    { time: '12:00', aqi: 215, lower: 200, upper: 230 },
    { time: '15:00', aqi: 185, lower: 170, upper: 200 },
    { time: '18:00', aqi: 198, lower: 185, upper: 212 },
    { time: '21:00', aqi: 220, lower: 205, upper: 235 },
  ];

  const [downloaded, setDownloaded] = useState(false);

  const handleExportCsv = () => {
    const csvContent =
      'data:text/csv;charset=utf-8,' +
      'Time,AQI,LowerBound,UpperBound\n' +
      chartData.map((e) => `${e.time},${e.aqi},${e.lower},${e.upper}`).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', 'AtmosIQ_AQI_Trend_Report.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 3000);
  };

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            {title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCsv}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            {downloaded ? <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500" /> : <Download className="w-3.5 h-3.5" />}
            <span>{downloaded ? 'CSV Exported' : 'Export CSV'}</span>
          </button>
        </div>
      </div>

      <div className="h-64 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="aqiGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.5} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[50, 300]} />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const dataPoint = payload[0].payload;
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-3 rounded-2xl shadow-xl text-xs text-white space-y-1 font-mono">
                      <div className="font-bold text-cyan-400">{dataPoint.time}</div>
                      <div>AQI Index: <span className="font-bold text-amber-400">{dataPoint.aqi}</span></div>
                      {dataPoint.lower && (
                        <div className="text-[10px] text-slate-400">
                          Confidence Range: {dataPoint.lower} - {dataPoint.upper}
                        </div>
                      )}
                    </div>
                  );
                }
                return null;
              }}
            />
            <Area type="monotone" dataKey="aqi" stroke="#06b6d4" strokeWidth={3} fillOpacity={1} fill="url(#aqiGrad)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 2. Pollution Source Distribution Donut Chart
export const PollutionSourceChart: React.FC<ChartProps> = ({
  title = 'Pollution Source Apportionment',
  subtitle = 'Real-time satellite & sensor AI breakdown',
}) => {
  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white text-sm">{title}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>

      <div className="h-56 w-full flex items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={MOCK_POLLUTION_SOURCES}
              cx="50%"
              cy="50%"
              innerRadius={50}
              outerRadius={80}
              paddingAngle={4}
              dataKey="percentage"
              nameKey="category"
            >
              {MOCK_POLLUTION_SOURCES.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const p = payload[0].payload;
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-2.5 rounded-xl text-xs text-white">
                      <div className="font-bold" style={{ color: p.color }}>{p.category}</div>
                      <div>Share: {p.percentage}%</div>
                      <div className="text-[10px] text-slate-400 mt-1">{p.details}</div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Legend
              formatter={(value) => <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{value}</span>}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

// 3. Multi-City Comparison Chart
export const CityComparisonChart: React.FC<ChartProps> = ({
  title = 'Regional AQI Comparison',
  subtitle = 'Metropolitan Air Quality Index ranking',
}) => {
  const comparisonData = CITIES_DATA.map((c) => ({
    name: c.name,
    aqi: c.currentAqi,
  }));

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
      <div>
        <h3 className="font-bold text-slate-900 dark:text-white text-sm">{title}</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
      </div>

      <div className="h-60 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={comparisonData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <XAxis dataKey="name" stroke="#64748b" fontSize={10} tickLine={false} />
            <YAxis stroke="#64748b" fontSize={11} tickLine={false} />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const p = payload[0].payload;
                  return (
                    <div className="bg-slate-900 border border-slate-700 p-2 rounded-xl text-xs text-white">
                      <div className="font-bold text-cyan-400">{p.name}</div>
                      <div>Current AQI: <span className="font-bold text-amber-400">{p.aqi}</span></div>
                    </div>
                  );
                }
                return null;
              }}
            />
            <Bar dataKey="aqi" fill="#0284c7" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};
