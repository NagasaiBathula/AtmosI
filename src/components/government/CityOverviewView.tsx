import React from 'react';
import {
  Building2,
  Users,
  ShieldAlert,
  GraduationCap,
  HeartPulse,
  Trees,
  TrendingUp,
  MapPin,
  AlertTriangle,
  Info,
  CheckCircle2,
} from 'lucide-react';
import { CITIES_DATA, MOCK_HOTSPOTS } from '../../data/mockData';
import { getAQIColor, getAQILevel } from '../../lib/utils';

interface CityOverviewViewProps {
  currentCity: string;
}

export const CityOverviewView: React.FC<CityOverviewViewProps> = ({ currentCity }) => {
  const cityData = CITIES_DATA.find((c) => c.name === currentCity) || CITIES_DATA[0];
  const aqi = cityData.currentAqi;
  const colors = getAQIColor(aqi);

  // Vulnerable groups breakdown
  const sensitiveZones = [
    { name: 'Public Primary & Secondary Schools', count: 482, highRiskCount: 124, icon: GraduationCap, color: 'text-amber-400' },
    { name: 'Hospitals & Respiratory Clinics', count: 186, highRiskCount: 42, icon: HeartPulse, color: 'text-rose-400' },
    { name: 'Senior Citizen Care Centers', count: 94, highRiskCount: 28, icon: Users, color: 'text-purple-400' },
    { name: 'Urban Green Canopy Parks', count: 142, coverage: '14.2%', icon: Trees, color: 'text-emerald-400' },
  ];

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top Banner Overview */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold font-mono">
            <Building2 className="w-3.5 h-3.5" />
            MUNICIPAL AIR QUALITY MATRIX
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            City Overview & Environmental Risk Profile: {currentCity}
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Holistic demographic exposure tracking, sensitive zone vulnerability assessment, and green buffer coverage.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-mono">AI Risk Score</span>
            <span className="text-2xl font-black text-rose-400 font-mono">78 / 100</span>
          </div>
          <div className="w-12 h-12 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-400 font-mono font-bold text-lg">
            HIGH
          </div>
        </div>
      </div>

      {/* Top Metrics Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase font-mono tracking-wider">
            Current Region AQI
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-white font-mono">{aqi}</span>
            <span className={`px-2 py-0.5 rounded text-xs font-bold ${colors.badgeBg}`}>
              {getAQILevel(aqi)}
            </span>
          </div>
          <p className="text-[11px] text-slate-400">Mean 24h weighted station average</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase font-mono tracking-wider">
            Population Exposure
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-amber-400 font-mono">14.8 M</span>
            <span className="text-xs text-slate-400 font-semibold">Citizens</span>
          </div>
          <p className="text-[11px] text-slate-400">3.2M children & seniors in elevated zones</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase font-mono tracking-wider">
            Critical Hotspot Wards
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-rose-500 font-mono">12 Wards</span>
            <span className="text-xs text-slate-400 font-semibold">GRAP-3</span>
          </div>
          <p className="text-[11px] text-slate-400">Anand Vihar, Wazirpur, Mundka</p>
        </div>

        <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-2">
          <span className="text-[11px] font-bold text-slate-400 uppercase font-mono tracking-wider">
            Green Tree Canopy
          </span>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-extrabold text-emerald-400 font-mono">14.2%</span>
            <span className="text-xs text-slate-400 font-semibold">Target 20%</span>
          </div>
          <p className="text-[11px] text-slate-400">1,420 Hectares municipal parks</p>
        </div>
      </div>

      {/* Main Grid: Sensitive Institutions + High Risk Wards */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sensitive Institutions Risk Grid (7 Cols) */}
        <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-rose-400" /> Sensitive Institutions & Vulnerability Index
            </h3>
            <span className="text-xs text-slate-400 font-mono">Real-time Sensor Buffer</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {sensitiveZones.map((zone, idx) => {
              const Icon = zone.icon;
              return (
                <div
                  key={idx}
                  className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all space-y-2"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2.5 rounded-xl bg-slate-800 ${zone.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white leading-tight">{zone.name}</h4>
                      <span className="text-[11px] text-slate-400 font-mono font-bold">{zone.count} Total Facilities</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-slate-400">High Air Risk Exposure:</span>
                    <span className="text-rose-400 font-bold">
                      {zone.highRiskCount ? `${zone.highRiskCount} Schools/Hospitals` : zone.coverage}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* High Risk Municipal Wards (5 Cols) */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-400" /> Highest Exposure Wards
            </h3>
            <span className="text-xs text-slate-400 font-mono">AQI {'>'} 300</span>
          </div>

          <div className="space-y-3">
            {MOCK_HOTSPOTS.map((hot) => (
              <div
                key={hot.id}
                className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3"
              >
                <div>
                  <h4 className="text-xs font-bold text-white">{hot.zoneName}</h4>
                  <p className="text-[10px] text-slate-400 mt-0.5">Primary: {hot.primarySource}</p>
                </div>
                <div className="text-right">
                  <span className="text-xs font-mono font-extrabold text-rose-400 block">{hot.currentAqi} AQI</span>
                  <span className="text-[9px] font-bold px-1.5 py-0.5 rounded bg-rose-500/10 text-rose-400 font-mono">
                    CRITICAL
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
