import React, { useState } from 'react';
import {
  MapPin,
  Layers,
  Search,
  Eye,
  Wind,
  Zap,
  GraduationCap,
  HeartPulse,
  Building,
  HardHat,
  Trees,
  Flame,
  Play,
  Pause,
  Filter,
} from 'lucide-react';
import { MOCK_SENSOR_STATIONS, CITIES_DATA } from '../../data/mockData';
import { getAQIColor } from '../../lib/utils';

interface GovMapExperienceViewProps {
  currentCity: string;
}

export const GovMapExperienceView: React.FC<GovMapExperienceViewProps> = ({ currentCity }) => {
  const [activeLayers, setActiveLayers] = useState<string[]>(['aqi', 'heatmap', 'schools', 'industries']);
  const [searchQuery, setSearchQuery] = useState('');
  const [timelineVal, setTimelineVal] = useState(12);

  const toggleLayer = (layerId: string) => {
    setActiveLayers((prev) =>
      prev.includes(layerId) ? prev.filter((l) => l !== layerId) : [...prev, layerId]
    );
  };

  const layersList = [
    { id: 'aqi', label: 'AQI Stations', icon: MapPin },
    { id: 'heatmap', label: 'PM2.5 Heatmap', icon: Flame },
    { id: 'satellite', label: 'Satellite Aerosols', icon: Eye },
    { id: 'weather', label: 'Wind Vector', icon: Wind },
    { id: 'traffic', label: 'Traffic Density', icon: Zap },
    { id: 'schools', label: 'Schools', icon: GraduationCap },
    { id: 'hospitals', label: 'Hospitals', icon: HeartPulse },
    { id: 'industries', label: 'Industrial Plants', icon: Building },
    { id: 'construction', label: 'Construction Sites', icon: HardHat },
    { id: 'green', label: 'Green Canopies', icon: Trees },
  ];

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top Controls Bar */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-5 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search ward, station, or sensitive institution..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 rounded-2xl bg-slate-900 border border-slate-800 text-white text-xs focus:outline-none focus:border-blue-500 font-mono"
          />
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {layersList.map((layer) => {
            const Icon = layer.icon;
            const isActive = activeLayers.includes(layer.id);
            return (
              <button
                key={layer.id}
                onClick={() => toggleLayer(layer.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all flex items-center gap-1.5 shrink-0 ${
                  isActive
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{layer.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Map Viewport */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-4 shadow-xl min-h-[520px] relative flex flex-col justify-between overflow-hidden">
        {/* Interactive Spatial Grid */}
        <div className="relative flex-1 rounded-2xl bg-slate-950 border border-slate-800 overflow-hidden min-h-[440px] flex items-center justify-center">
          <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:20px_20px] opacity-40" />

          {/* Heatmap overlay */}
          {activeLayers.includes('heatmap') && (
            <>
              <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-rose-600/30 blur-3xl animate-pulse" />
              <div className="absolute bottom-1/4 right-1/3 w-56 h-56 rounded-full bg-amber-500/20 blur-3xl" />
            </>
          )}

          {/* Map Station Nodes */}
          <div className="relative z-10 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 p-6">
            {MOCK_SENSOR_STATIONS.map((st) => {
              const colors = getAQIColor(st.aqi);
              return (
                <div
                  key={st.id}
                  className="p-3 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-md flex items-center gap-2 hover:scale-105 transition-transform cursor-pointer"
                >
                  <div className={`w-8 h-8 rounded-xl ${colors.badgeBg} flex items-center justify-center text-xs font-mono font-black`}>
                    {st.aqi}
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white truncate max-w-[120px]">{st.name}</h4>
                    <span className="text-[9px] text-slate-400 font-mono">PM2.5: {st.pollutants.pm25}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="absolute top-4 left-4 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-300">
            Spatial Grid: {currentCity} • Active Layers: {activeLayers.length}
          </div>
        </div>

        {/* Timeline Slider Bar */}
        <div className="mt-3 bg-slate-900/90 border border-slate-800 p-3 rounded-2xl flex items-center gap-4 text-xs font-mono text-slate-300">
          <span className="font-bold text-white">Timeline Playback: {timelineVal}:00 HRS</span>
          <input
            type="range"
            min={0}
            max={23}
            value={timelineVal}
            onChange={(e) => setTimelineVal(parseInt(e.target.value))}
            className="flex-1 accent-blue-500 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
