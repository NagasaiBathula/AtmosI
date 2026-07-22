import React, { useState } from 'react';
import {
  Layers,
  Wind,
  ZoomIn,
  ZoomOut,
  Hospital,
  School,
  Trees,
  Search,
  Globe2,
  Play,
  Pause,
  MapPin,
  X,
  Flame,
} from 'lucide-react';
import { MOCK_SENSOR_STATIONS, CITIES_DATA, MOCK_HOTSPOTS } from '../../data/mockData';
import { getAQIColor, getAQILevel } from '../../lib/utils';
import { SensorStation } from '../../types';

interface SharedMapProps {
  currentCity: string;
  onCityChange: (city: string) => void;
}

export const SharedMap: React.FC<SharedMapProps> = ({ currentCity, onCityChange }) => {
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showWindVectors, setShowWindVectors] = useState(true);
  const [showHotspots, setShowHotspots] = useState(true);
  const [showFacilities, setShowFacilities] = useState(false);
  const [isSatellite, setIsSatellite] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);
  const [timelineHour, setTimelineHour] = useState(12);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedStation, setSelectedStation] = useState<SensorStation | null>(null);

  const citySensors = MOCK_SENSOR_STATIONS.filter((s) => s.city === currentCity);
  const cityHotspots = MOCK_HOTSPOTS.filter((h) => h.city === currentCity);

  return (
    <div className="space-y-4">
      {/* Layer & Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-xl">
        <div className="flex items-center gap-2">
          <Layers className="w-4 h-4 text-cyan-500" />
          <span className="font-bold text-xs text-slate-900 dark:text-white font-mono">GIS Map Layers:</span>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-2.5 py-1 rounded-xl font-bold transition-all border ${
              showHeatmap
                ? 'bg-rose-500/10 text-rose-500 border-rose-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            🔥 Heatmap
          </button>

          <button
            onClick={() => setShowWindVectors(!showWindVectors)}
            className={`px-2.5 py-1 rounded-xl font-bold transition-all border ${
              showWindVectors
                ? 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            💨 Wind Vectors
          </button>

          <button
            onClick={() => setShowHotspots(!showHotspots)}
            className={`px-2.5 py-1 rounded-xl font-bold transition-all border ${
              showHotspots
                ? 'bg-amber-500/10 text-amber-500 border-amber-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            ⚠️ Hotspots
          </button>

          <button
            onClick={() => setShowFacilities(!showFacilities)}
            className={`px-2.5 py-1 rounded-xl font-bold transition-all border ${
              showFacilities
                ? 'bg-emerald-500/10 text-emerald-500 border-emerald-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            🏥 Hospitals & Schools
          </button>

          <button
            onClick={() => setIsSatellite(!isSatellite)}
            className={`px-2.5 py-1 rounded-xl font-bold transition-all border ${
              isSatellite
                ? 'bg-indigo-500/10 text-indigo-500 border-indigo-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-400 border-slate-200 dark:border-slate-700'
            }`}
          >
            🛰️ Satellite Mode
          </button>
        </div>
      </div>

      {/* Map Surface View */}
      <div
        className={`relative rounded-3xl overflow-hidden border border-slate-800 h-[500px] shadow-2xl flex items-center justify-center transition-colors ${
          isSatellite ? 'bg-slate-950' : 'bg-[#0a0f1d]'
        }`}
      >
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-300"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          <svg className="w-full h-full max-w-4xl" viewBox="0 0 800 500" fill="none">
            {/* Land Shape */}
            <path
              d="M100 120 Q 250 80 400 140 T 700 180 T 750 380 Q 500 450 300 400 Z"
              fill={isSatellite ? '#060a12' : '#0f172a'}
              stroke="#1e293b"
              strokeWidth="2"
            />

            {/* Heatmap Overlay */}
            {showHeatmap &&
              citySensors.map((sensor, idx) => {
                const colors = getAQIColor(sensor.aqi);
                const cx = 250 + (idx * 110) % 380;
                const cy = 150 + (idx * 80) % 220;
                return (
                  <g key={`heat-${sensor.id}`}>
                    <circle cx={cx} cy={cy} r={sensor.aqi / 3} fill={colors.accent} opacity="0.2" />
                    <circle cx={cx} cy={cy} r={sensor.aqi / 6} fill={colors.accent} opacity="0.35" />
                  </g>
                );
              })}

            {/* Hotspot Markers */}
            {showHotspots &&
              cityHotspots.map((h, idx) => {
                const cx = 300 + (idx * 140) % 320;
                const cy = 200 + (idx * 90) % 180;
                return (
                  <g key={`hs-${h.id}`}>
                    <circle cx={cx} cy={cy} r={12} fill="#f43f5e" opacity="0.4" className="animate-ping" />
                    <circle cx={cx} cy={cy} r={6} fill="#f43f5e" />
                  </g>
                );
              })}

            {/* Sensor Pin Icons */}
            {citySensors.map((sensor, idx) => {
              const colors = getAQIColor(sensor.aqi);
              const cx = 250 + (idx * 110) % 380;
              const cy = 150 + (idx * 80) % 220;

              return (
                <g
                  key={`pin-${sensor.id}`}
                  onClick={() => setSelectedStation(sensor)}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={14}
                    fill="#0f172a"
                    stroke={colors.accent}
                    strokeWidth={2}
                  />
                  <text
                    x={cx}
                    y={cy + 4}
                    textAnchor="middle"
                    fill="#ffffff"
                    fontSize="10"
                    fontWeight="bold"
                    fontFamily="monospace"
                  >
                    {sensor.aqi}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Timeline Playback Bar */}
        <div className="absolute bottom-4 left-4 right-4 p-3 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-800 flex items-center gap-4 text-xs font-mono text-white">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="p-2 rounded-xl bg-cyan-500 text-slate-950 font-bold hover:bg-cyan-400"
          >
            {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          </button>
          <span className="font-bold text-cyan-400 text-xs w-20">
            {timelineHour < 10 ? `0${timelineHour}:00` : `${timelineHour}:00`} HRS
          </span>
          <input
            type="range"
            min="0"
            max="23"
            value={timelineHour}
            onChange={(e) => setTimelineHour(Number(e.target.value))}
            className="w-full accent-cyan-500 cursor-pointer"
          />
        </div>
      </div>
    </div>
  );
};
