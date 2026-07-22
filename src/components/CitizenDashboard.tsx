import React, { useState, useEffect } from 'react';
import {
  Sun,
  MapPin,
  Heart,
  AlertTriangle,
  ChevronRight,
  Bot,
  Droplets,
  Wind,
  Sparkles,
  ArrowRight,
  Info,
  Clock,
  Compass,
  Trees,
  Bookmark,
  Bell,
  User,
  Settings,
  HelpCircle,
} from 'lucide-react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import { AqiArcGauge } from './AqiArcGauge';
import { CITIES_DATA } from '../data/mockData';
import { getAQIColor, getAQILevel } from '../lib/utils';
import { api } from '../services/apiClient';

// Citizen Portal Sub-Views
import { MyAreaView } from './citizen/MyAreaView';
import { ForecastView } from './citizen/ForecastView';
import { HealthAdviceView } from './citizen/HealthAdviceView';
import { NearbySafePlacesView } from './citizen/NearbySafePlacesView';
import { AqiHistoryView } from './citizen/AqiHistoryView';
import { SavedLocationsView } from './citizen/SavedLocationsView';
import { NotificationsView } from './citizen/NotificationsView';
import { ProfileView } from './citizen/ProfileView';
import { SettingsView } from './citizen/SettingsView';
import { HelpSupportView } from './citizen/HelpSupportView';

interface CitizenDashboardProps {
  currentCity: string;
  onOpenAiCopilot: () => void;
  onNavigateTab?: (tab: string) => void;
  onOpenAlerts?: () => void;
  onOpenReportModal?: () => void;
  activeNav?: string;
  onCityChange?: (city: string) => void;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export const CitizenDashboard: React.FC<CitizenDashboardProps> = ({
  currentCity,
  onOpenAiCopilot,
  onNavigateTab,
  onOpenAlerts,
  onOpenReportModal,
  activeNav = 'home',
  onCityChange,
  darkMode = true,
  onToggleDarkMode,
}) => {
  const [internalTab, setInternalTab] = useState<string>(activeNav);

  // Sync internalTab when activeNav prop changes from Sidebar
  useEffect(() => {
    if (activeNav) {
      setInternalTab(activeNav);
    }
  }, [activeNav]);

  const defaultCityData = CITIES_DATA.find((c) => c.name === currentCity) || CITIES_DATA[3] || CITIES_DATA[0];
  const [liveAqi, setLiveAqi] = useState<number>(defaultCityData.name === 'Hyderabad' ? 162 : defaultCityData.currentAqi);
  const [todayTrend, setTodayTrend] = useState<any[]>([
    { time: '12 AM', aqi: 98, level: 'Good' },
    { time: '4 AM', aqi: 120, level: 'Moderate' },
    { time: '8 AM', aqi: 162, level: 'Moderate' },
    { time: '12 PM', aqi: 175, level: 'Moderate' },
    { time: '4 PM', aqi: 160, level: 'Moderate' },
    { time: '8 PM', aqi: 142, level: 'Moderate' },
  ]);

  useEffect(() => {
    api
      .getLiveAqi(currentCity)
      .then((res) => {
        if (res && typeof res.aqi === 'number') {
          setLiveAqi(res.aqi);
        }
      })
      .catch(() => {});

    api
      .get24hForecast(currentCity)
      .then((res) => {
        if (Array.isArray(res) && res.length > 0) {
          setTodayTrend(
            res.map((item: any) => ({
              time: item.hour || item.time || '12 PM',
              aqi: item.predictedAqi || item.aqi || 150,
              level: getAQILevel(item.predictedAqi || item.aqi || 150),
            }))
          );
        }
      })
      .catch(() => {});
  }, [currentCity]);

  const aqi = liveAqi;
  const level = getAQILevel(aqi);

  const [activeTipIndex, setActiveTipIndex] = useState(0);

  const healthTips = [
    'Drink plenty of water and keep yourself hydrated to reduce the impact of pollution.',
    'Keep indoor plants like Snake Plant and Peace Lily to improve indoor air quality naturally.',
    'Wear an N95 respirator mask during peak traffic hours (08:00–10:00) when PM2.5 levels spike.',
  ];

  const hotspots = [
    { name: 'Punjagutta', aqi: 184, color: 'bg-rose-500', text: '184 AQI' },
    { name: 'Ameerpet', aqi: 165, color: 'bg-amber-500', text: '165 AQI' },
    { name: 'Madhapur', aqi: 152, color: 'bg-emerald-500', text: '152 AQI' },
  ];

  const citizenTabs = [
    { id: 'overview', label: 'Overview', icon: Sun },
    { id: 'map', label: 'Map', icon: MapPin },
    { id: 'forecast', label: 'Forecast', icon: Clock },
    { id: 'report', label: 'Report', icon: HelpCircle },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="space-y-6 pb-12 animate-fade-in font-sans">
      {/* Sub-Navigation Tabs Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800/80">
        {citizenTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = internalTab === tab.id || (internalTab === 'home' && tab.id === 'overview') || (internalTab === 'my_area' && tab.id === 'map');
          return (
            <button
              key={tab.id}
              onClick={() => setInternalTab(tab.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : 'bg-[#12192b]/60 text-slate-400 hover:text-white hover:bg-[#12192b]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Render Sub-View according to internalTab */}
      {(internalTab === 'map' || internalTab === 'my_area') && (
        <MyAreaView currentCity={currentCity} onOpenReportModal={onOpenReportModal} />
      )}

      {internalTab === 'forecast' && (
        <ForecastView currentCity={currentCity} />
      )}

      {(internalTab === 'report' || internalTab === 'help') && (
        <HelpSupportView onOpenReportModal={onOpenReportModal} />
      )}

      {internalTab === 'profile' && (
        <ProfileView currentCity={currentCity} onCityChange={onCityChange} />
      )}

      {/* Default Overview Home View */}
      {(internalTab === 'overview' || internalTab === 'home' || !citizenTabs.some((t) => t.id === internalTab)) && (
        <div className="space-y-6">
          {/* Top Grid Row: Current Air Quality + AI Air Summary & Weather */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Current Air Quality Gauge Card (Left - 5 Cols) */}
            <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col justify-between relative overflow-hidden">
              <div className="flex items-center justify-between pb-2">
                <h2 className="text-sm font-bold text-slate-200 tracking-wide">Current Air Quality</h2>
                <Info className="w-4 h-4 text-slate-500 cursor-pointer hover:text-slate-300" />
              </div>

              <div className="py-2">
                <AqiArcGauge aqi={aqi} statusLabel={level} />
              </div>

              <div className="text-center text-[11px] text-slate-400 pt-1">
                Real-time sensor network feed • Updated 2 mins ago
              </div>
            </div>

            {/* AI Air Summary & Weather Stack (Right - 7 Cols) */}
            <div className="lg:col-span-7 flex flex-col justify-between space-y-5">
              {/* AI Air Summary Card */}
              <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
                <div className="flex items-center justify-between">
                  <h2 className="text-sm font-bold text-slate-200 tracking-wide">AI Air Summary</h2>
                  <Sparkles className="w-4 h-4 text-cyan-400 animate-pulse" />
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400 flex-shrink-0">
                    <Bot className="w-6 h-6" />
                  </div>

                  <div className="space-y-3 flex-1">
                    <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                      Air quality is moderate today in <strong className="text-white">{currentCity}</strong>. It's a good time for indoor activities. People with asthma should avoid outdoor exercise.
                    </p>

                    <div>
                      <button
                        onClick={() => setInternalTab('health_advice')}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 border border-blue-500/30 text-xs font-bold transition-all group"
                      >
                        <span>View Health Advice</span>
                        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Weather & Parameters Card */}
              <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-amber-500/10 text-amber-400">
                    <Sun className="w-7 h-7" />
                  </div>
                  <div>
                    <div className="text-2xl font-extrabold text-white font-mono">32°C</div>
                    <div className="text-xs font-medium text-slate-400">Sunny</div>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-4 sm:gap-6 border-t sm:border-t-0 sm:border-l border-slate-800 pt-3 sm:pt-0 sm:pl-6 text-xs">
                  <div>
                    <span className="text-slate-400 block text-[11px]">Humidity</span>
                    <span className="font-bold text-white font-mono">42%</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">Wind</span>
                    <span className="font-bold text-white font-mono">12 km/h</span>
                  </div>
                  <div>
                    <span className="text-slate-400 block text-[11px]">UV Index</span>
                    <span className="font-bold text-white font-mono">5 Moderate</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions Bar */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
            <button
              onClick={() => setInternalTab('forecast')}
              className="p-4 rounded-2xl bg-[#12192b] border border-slate-800/90 hover:border-blue-500/50 transition-all group flex flex-col items-center justify-center gap-2 text-center shadow-lg"
            >
              <div className="w-10 h-10 rounded-2xl bg-amber-500/10 text-amber-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Sun className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-200">View Forecast</span>
            </button>

            <button
              onClick={() => setInternalTab('safe_places')}
              className="p-4 rounded-2xl bg-[#12192b] border border-slate-800/90 hover:border-blue-500/50 transition-all group flex flex-col items-center justify-center gap-2 text-center shadow-lg"
            >
              <div className="w-10 h-10 rounded-2xl bg-purple-500/10 text-purple-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <MapPin className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-200">Nearby Safe Places</span>
            </button>

            <button
              onClick={() => setInternalTab('health_advice')}
              className="p-4 rounded-2xl bg-[#12192b] border border-slate-800/90 hover:border-blue-500/50 transition-all group flex flex-col items-center justify-center gap-2 text-center shadow-lg"
            >
              <div className="w-10 h-10 rounded-2xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <Heart className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-200">Health Tips</span>
            </button>

            <button
              onClick={onOpenReportModal}
              className="p-4 rounded-2xl bg-[#12192b] border border-slate-800/90 hover:border-rose-500/50 transition-all group flex flex-col items-center justify-center gap-2 text-center shadow-lg"
            >
              <div className="w-10 h-10 rounded-2xl bg-rose-500/10 text-rose-400 flex items-center justify-center group-hover:scale-110 transition-transform">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <span className="text-xs font-bold text-slate-200">Report Pollution</span>
            </button>
          </div>

          {/* Middle Grid Row: AQI Trend (Today) + Nearby Hotspots */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* AQI Trend (Today) Chart Card (7 Cols) */}
            <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-200 tracking-wide">AQI Trend (Today)</h2>
                <span className="text-xs text-slate-400 font-mono">12 AM - 8 PM</span>
              </div>

              <div className="h-52 w-full pt-2">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={todayTrend} margin={{ top: 20, right: 15, left: -20, bottom: 5 }}>
                    <XAxis dataKey="time" stroke="#64748b" fontSize={11} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={11} tickLine={false} domain={[50, 200]} />
                    <Tooltip
                      content={({ active, payload, label }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-slate-900 border border-slate-700 text-white p-2.5 rounded-xl shadow-xl text-xs space-y-1 font-mono">
                              <p className="font-bold text-slate-300">{label}</p>
                              <p className="text-amber-400 font-extrabold">{data.aqi} AQI ({data.level})</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="aqi"
                      stroke="#f97316"
                      strokeWidth={3}
                      dot={(props: any) => {
                        const { cx, cy, payload } = props;
                        const dotColor = payload.aqi > 170 ? '#ef4444' : payload.aqi > 150 ? '#f97316' : payload.aqi > 100 ? '#eab308' : '#22c55e';
                        return (
                          <g key={payload.time}>
                            <text x={cx} y={cy - 12} fill="#ffffff" fontSize="10" fontWeight="bold" textAnchor="middle">
                              {payload.aqi}
                            </text>
                            <circle cx={cx} cy={cy} r={5} fill={dotColor} stroke="#0f172a" strokeWidth={2} />
                          </g>
                        );
                      }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Nearby Hotspots Card (5 Cols) */}
            <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-200 tracking-wide">Nearby Hotspots</h2>
                <span className="text-xs text-slate-400">{currentCity}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
                <div className="sm:col-span-6 h-32 rounded-2xl bg-slate-950/80 border border-slate-800/80 relative overflow-hidden flex items-center justify-center p-2 group">
                  <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:12px_12px] opacity-40" />
                  
                  <div className="absolute top-6 left-8 flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-rose-500 animate-ping absolute" />
                    <span className="w-3 h-3 rounded-full bg-rose-500 relative" />
                  </div>
                  <div className="absolute top-14 left-20 flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-amber-500 animate-ping absolute" />
                    <span className="w-3 h-3 rounded-full bg-amber-500 relative" />
                  </div>
                  <div className="absolute bottom-6 left-12 flex items-center gap-1">
                    <span className="w-3 h-3 rounded-full bg-emerald-500 animate-ping absolute" />
                    <span className="w-3 h-3 rounded-full bg-emerald-500 relative" />
                  </div>

                  <span className="text-[10px] text-slate-400 font-mono z-10 bg-slate-900/90 px-2 py-1 rounded-lg border border-slate-800">
                    Live Sensor Feed
                  </span>
                </div>

                <div className="sm:col-span-6 space-y-2.5">
                  {hotspots.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className={`w-2.5 h-2.5 rounded-full ${item.color}`} />
                        <span className="font-semibold text-slate-200">{item.name}</span>
                      </div>
                      <span className="text-slate-400 font-mono text-[11px] font-bold">{item.text}</span>
                    </div>
                  ))}
                </div>
              </div>

              <button
                onClick={() => onNavigateTab && onNavigateTab('map')}
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-blue-400 text-xs font-bold transition-all border border-slate-800 text-center"
              >
                View on Map
              </button>
            </div>
          </div>

          {/* Bottom Grid Row: Health Tip + Recent Alerts */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <div className="lg:col-span-6 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
              <h2 className="text-sm font-bold text-slate-200 tracking-wide">Health Tip of the Day</h2>

              <div className="flex items-center gap-4">
                <div className="w-20 h-20 rounded-2xl bg-blue-600/10 border border-blue-500/20 flex items-center justify-center p-2 flex-shrink-0 text-blue-400">
                  <svg viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeWidth="2.5" className="w-12 h-12 text-blue-400">
                    <path d="M 28 16 C 28 8, 36 8, 36 16 L 36 32 C 36 32, 48 34, 52 46 C 56 58, 42 60, 34 52 C 32 50, 32 38, 32 32 C 32 38, 32 50, 30 52 C 22 60, 8 58, 12 46 C 16 34, 28 32, 28 32 Z" />
                  </svg>
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-sans">
                  "{healthTips[activeTipIndex]}"
                </p>
              </div>

              <div className="flex items-center justify-center gap-1.5 pt-1">
                {healthTips.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTipIndex(idx)}
                    className={`h-2 rounded-full transition-all ${
                      activeTipIndex === idx ? 'w-6 bg-blue-500' : 'w-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="lg:col-span-6 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-200 tracking-wide">Recent Alerts</h2>
                <button
                  onClick={() => setInternalTab('notifications')}
                  className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1"
                >
                  <span>View All Alerts</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <div className="space-y-3">
                <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white">High AQI Alert in {currentCity}</h4>
                      <p className="text-[11px] text-slate-300 mt-0.5">Avoid outdoor activities</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono flex-shrink-0">2h ago</span>
                </div>

                <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/20 flex items-start justify-between gap-3">
                  <div className="flex items-start gap-2.5">
                    <AlertTriangle className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-bold text-white">Dust Storm Warning</h4>
                      <p className="text-[11px] text-slate-300 mt-0.5">Wear mask when going out</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono flex-shrink-0">5h ago</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Branding */}
      <footer className="pt-6 border-t border-slate-800/80 text-center text-xs text-slate-500">
        AtmosIQ AI Citizen Experience • Powered by Municipal Sensor Networks & Deep Learning
      </footer>
    </div>
  );
};
