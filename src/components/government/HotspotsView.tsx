import React, { useState } from 'react';
import {
  Flame,
  MapPin,
  Users,
  AlertTriangle,
  TrendingUp,
  ShieldCheck,
  Send,
  CheckCircle2,
  Clock,
  Filter,
  ArrowRight,
} from 'lucide-react';
import { MOCK_HOTSPOTS } from '../../data/mockData';
import { getAQIColor } from '../../lib/utils';
import { HotspotZone } from '../../types';

interface HotspotsViewProps {
  currentCity: string;
  onOpenReportModal?: () => void;
}

export const HotspotsView: React.FC<HotspotsViewProps> = ({ currentCity }) => {
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotZone>(MOCK_HOTSPOTS[0]);
  const [dispatchedTask, setDispatchedTask] = useState<string | null>(null);

  const extendedHotspots = [
    ...MOCK_HOTSPOTS,
    {
      id: 'HOT-04',
      zoneName: 'Punjabi Bagh Junction Corridor',
      city: 'Delhi NCR',
      currentAqi: 298,
      primarySource: 'High Volume Traffic Intersection & Flyover Construction',
      riskLevel: 'High' as const,
      lat: 28.6672,
      lng: 77.1258,
      contributingFactors: [
        'Ring road diesel truck congestion (52%)',
        'Flyover construction dust re-suspension (35%)',
      ],
      recommendedAction: 'Deploy 2 water misting cannons and reroute commercial trucks during peak hours.',
    },
    {
      id: 'HOT-05',
      zoneName: 'Mayapuri Scrap & Industrial Hub',
      city: 'Delhi NCR',
      currentAqi: 328,
      primarySource: 'Open Biomass Burning & Metal Smelting',
      riskLevel: 'Critical' as const,
      lat: 28.6312,
      lng: 77.1124,
      contributingFactors: [
        'Illegal scrap wire burning (60%)',
        'Diesel generator set operation (25%)',
      ],
      recommendedAction: 'Conduct nocturnal drone surveillance and seal non-compliant recycling yards.',
    },
  ];

  const handleDispatchInspection = (hotspotId: string) => {
    setDispatchedTask(hotspotId);
    setTimeout(() => {
      setDispatchedTask(null);
    }, 4000);
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 text-xs font-bold font-mono">
            <Flame className="w-3.5 h-3.5" />
            CRITICAL HOTSPOT COMMAND MATRIX
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Hotspot Rankings, Impact Modeling & Emergency Dispatch
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            AI-ranked municipal micro-zones exceeding 250 AQI threshold. Deploy enforcement units directly to location.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-2 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-400 text-xs font-bold font-mono flex items-center gap-2">
            <AlertTriangle className="w-4 h-4" /> {extendedHotspots.length} Active Hotspot Zones
          </span>
        </div>
      </div>

      {/* Main Grid: Hotspot Rankings Table (7 Cols) + Selected Details (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Rankings Table */}
        <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 font-mono">
              Priority Hotspot Ranking ({currentCity})
            </h3>
            <span className="text-xs text-slate-400 font-mono">Sorted by Risk & AQI</span>
          </div>

          <div className="space-y-3">
            {extendedHotspots.map((hotspot, idx) => {
              const colors = getAQIColor(hotspot.currentAqi);
              const isSelected = selectedHotspot.id === hotspot.id;

              return (
                <div
                  key={hotspot.id}
                  onClick={() => setSelectedHotspot(hotspot)}
                  className={`p-4 rounded-2xl border transition-all cursor-pointer space-y-2 ${
                    isSelected
                      ? 'bg-blue-600/10 border-blue-500/60 shadow-lg shadow-blue-500/10'
                      : 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="w-7 h-7 rounded-xl bg-slate-800 text-slate-300 flex items-center justify-center text-xs font-bold font-mono">
                        #{idx + 1}
                      </span>
                      <div>
                        <h4 className="text-xs font-bold text-white flex items-center gap-2">
                          {hotspot.zoneName}
                          <span
                            className={`px-2 py-0.2 rounded text-[9px] font-bold uppercase font-mono ${
                              hotspot.riskLevel === 'Critical'
                                ? 'bg-rose-500/20 text-rose-400'
                                : 'bg-amber-500/20 text-amber-400'
                            }`}
                          >
                            {hotspot.riskLevel}
                          </span>
                        </h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          Primary Source: <span className="text-slate-200 font-medium">{hotspot.primarySource}</span>
                        </p>
                      </div>
                    </div>

                    <div className="text-right flex-shrink-0">
                      <span className={`px-2.5 py-1 rounded-xl text-xs font-extrabold font-mono ${colors.badgeBg}`}>
                        AQI {hotspot.currentAqi}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/60">
                    <span>Population Affected: ~140,000 citizens</span>
                    <span className="text-blue-400 font-bold flex items-center gap-1">
                      Inspect <ArrowRight className="w-3 h-3" />
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Selected Hotspot Intelligence & Action Panel (5 Cols) */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center gap-2">
                <Flame className="w-4 h-4 text-rose-400" /> Hotspot Deep Analysis
              </h3>
              <span className="text-xs text-rose-400 font-mono font-bold">{selectedHotspot.zoneName}</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-400">Current Measured AQI:</span>
                <span className="text-xl font-black text-rose-400 font-mono">{selectedHotspot.currentAqi}</span>
              </div>

              <div className="space-y-1">
                <span className="text-[11px] font-bold text-slate-300 font-mono">Contributing Micro-Sources:</span>
                <ul className="space-y-1 text-xs text-slate-400">
                  {selectedHotspot.contributingFactors.map((f, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-amber-400">•</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-3 rounded-xl bg-blue-600/10 border border-blue-500/20 text-xs text-slate-300 space-y-1">
                <span className="font-bold text-blue-400 block font-mono">🤖 Recommended AI Action:</span>
                <p>{selectedHotspot.recommendedAction}</p>
              </div>
            </div>

            {/* 24-Hour Forecast Prediction for this hotspot */}
            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
              <span className="text-xs font-bold text-slate-300 font-mono block">24h Predicted Trajectory</span>
              <div className="flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">08:00 AM: 342 AQI</span>
                <span className="text-slate-400">14:00 PM: 295 AQI</span>
                <span className="text-rose-400 font-bold">20:00 PM: 360 AQI (Spike)</span>
              </div>
            </div>
          </div>

          {/* Action Dispatch Button */}
          <div className="space-y-2">
            <button
              onClick={() => handleDispatchInspection(selectedHotspot.id)}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center justify-center gap-2"
            >
              {dispatchedTask === selectedHotspot.id ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Task Dispatched to Field Officer!
                </>
              ) : (
                <>
                  <Send className="w-4 h-4" /> Dispatch Field Inspection Unit
                </>
              )}
            </button>
            <p className="text-[10px] text-slate-500 text-center font-mono">
              Creates urgent task on officer mobile app with GPS coordinates & evidence upload requirement.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
