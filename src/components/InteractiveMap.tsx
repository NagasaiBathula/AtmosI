import React, { useState } from 'react';
import {
  MapPin,
  Layers,
  Wind,
  ZoomIn,
  ZoomOut,
  RefreshCw,
  Info,
  X,
  Compass,
} from 'lucide-react';
import { MOCK_SENSOR_STATIONS, CITIES_DATA } from '../data/mockData';
import { getAQIColor, getAQILevel } from '../lib/utils';
import { SensorStation } from '../types';

interface InteractiveMapProps {
  currentCity: string;
  onCityChange: (city: string) => void;
}

export const InteractiveMap: React.FC<InteractiveMapProps> = ({
  currentCity,
  onCityChange,
}) => {
  const [showHeatmap, setShowHeatmap] = useState(true);
  const [showWindVectors, setShowWindVectors] = useState(true);
  const [selectedStation, setSelectedStation] = useState<SensorStation | null>(null);
  const [zoomLevel, setZoomLevel] = useState(1);

  const citySensors = MOCK_SENSOR_STATIONS.filter((s) => s.city === currentCity);
  const cityObj = CITIES_DATA.find((c) => c.name === currentCity) || CITIES_DATA[0];

  return (
    <div className="space-y-6 pb-16 animate-fade-in">
      
      {/* Map Header Controls */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-bold font-mono">
            Geospatial Atmospheric Visualizer
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
            Live Geo-Map: {currentCity}
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time station telemetry, wind vector dispersion, and heatmaps.
          </p>
        </div>

        {/* Map Toggles */}
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setShowHeatmap(!showHeatmap)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
              showHeatmap
                ? 'bg-rose-500/10 text-rose-500 border-rose-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
            }`}
          >
            <Layers className="w-3.5 h-3.5" /> Heatmap Layer {showHeatmap ? 'ON' : 'OFF'}
          </button>

          <button
            onClick={() => setShowWindVectors(!showWindVectors)}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all flex items-center gap-1.5 ${
              showWindVectors
                ? 'bg-cyan-500/10 text-cyan-500 border-cyan-500/30'
                : 'bg-slate-100 dark:bg-slate-800 text-slate-500 border-slate-200 dark:border-slate-700'
            }`}
          >
            <Wind className="w-3.5 h-3.5" /> Wind Vector Layer {showWindVectors ? 'ON' : 'OFF'}
          </button>

          <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-xl p-1 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setZoomLevel(Math.min(zoomLevel + 0.2, 1.8))}
              className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-slate-700 dark:text-slate-200"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
            <span className="px-2 text-[10px] font-mono text-slate-400">{Math.round(zoomLevel * 100)}%</span>
            <button
              onClick={() => setZoomLevel(Math.max(zoomLevel - 0.2, 0.8))}
              className="p-1.5 hover:bg-white dark:hover:bg-slate-700 rounded-lg text-slate-700 dark:text-slate-200"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>

      {/* Map Canvas Frame */}
      <div className="relative rounded-3xl overflow-hidden bg-slate-950 border border-slate-800 h-[520px] shadow-2xl flex items-center justify-center">
        
        {/* Vector Grid Background */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px)`,
            backgroundSize: '24px 24px',
          }}
        />

        {/* Scalable Vector Map Content */}
        <div
          className="relative w-full h-full flex items-center justify-center transition-transform duration-300"
          style={{ transform: `scale(${zoomLevel})` }}
        >
          {/* Simulated Stylized Urban Map Base */}
          <svg className="w-full h-full max-w-4xl" viewBox="0 0 800 500" fill="none">
            {/* Base land contours */}
            <path
              d="M100 120 Q 250 80 400 140 T 700 180 T 750 380 Q 500 450 300 400 Z"
              fill="#0f172a"
              stroke="#1e293b"
              strokeWidth="2"
            />
            {/* River corridor */}
            <path
              d="M200 50 Q 300 180 350 280 T 420 480"
              stroke="#0284c7"
              strokeWidth="12"
              strokeLinecap="round"
              opacity="0.4"
            />

            {/* Heatmap Layer Gradient Circles */}
            {showHeatmap &&
              citySensors.map((sensor, idx) => {
                const colors = getAQIColor(sensor.aqi);
                const cx = 250 + (idx * 110) % 380;
                const cy = 150 + (idx * 80) % 220;
                return (
                  <g key={`heat-${sensor.id}`}>
                    <circle cx={cx} cy={cy} r={sensor.aqi / 3} fill={colors.accent} opacity="0.25" />
                    <circle cx={cx} cy={cy} r={sensor.aqi / 6} fill={colors.accent} opacity="0.4" />
                  </g>
                );
              })}

            {/* Wind Vector Direction Arrows */}
            {showWindVectors && (
              <g stroke="#06b6d4" strokeWidth="1.5" opacity="0.6">
                <line x1="180" y1="200" x2="220" y2="180" strokeDasharray="3 3" />
                <polygon points="220,180 210,182 215,190" fill="#06b6d4" />

                <line x1="380" y1="120" x2="420" y2="100" strokeDasharray="3 3" />
                <polygon points="420,100 410,102 415,110" fill="#06b6d4" />

                <line x1="520" y1="300" x2="560" y2="280" strokeDasharray="3 3" />
                <polygon points="560,280 550,282 555,290" fill="#06b6d4" />
              </g>
            )}

            {/* Station Pins */}
            {citySensors.map((sensor, idx) => {
              const colors = getAQIColor(sensor.aqi);
              const cx = 250 + (idx * 110) % 380;
              const cy = 150 + (idx * 80) % 220;
              const isSelected = selectedStation?.id === sensor.id;

              return (
                <g
                  key={`pin-${sensor.id}`}
                  onClick={() => setSelectedStation(sensor)}
                  className="cursor-pointer group"
                >
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isSelected ? 18 : 14}
                    fill="#0f172a"
                    stroke={colors.accent}
                    strokeWidth={isSelected ? 4 : 2}
                    className="transition-all"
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
                  {/* Station Label */}
                  <text
                    x={cx}
                    y={cy + 26}
                    textAnchor="middle"
                    fill="#94a3b8"
                    fontSize="9"
                    fontFamily="sans-serif"
                  >
                    {sensor.name}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Floating Legend */}
        <div className="absolute bottom-4 left-4 p-3 rounded-2xl bg-slate-900/90 backdrop-blur-md border border-slate-800 text-[10px] text-slate-300 font-mono space-y-1.5 z-20">
          <span className="text-slate-400 font-bold block uppercase">AQI Scale</span>
          <div className="flex items-center gap-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> Good (0-50)
            <span className="w-2.5 h-2.5 rounded-full bg-lime-500 ml-1" /> Sat (51-100)
            <span className="w-2.5 h-2.5 rounded-full bg-amber-500 ml-1" /> Mod (101-200)
            <span className="w-2.5 h-2.5 rounded-full bg-orange-500 ml-1" /> Poor (201-300)
            <span className="w-2.5 h-2.5 rounded-full bg-rose-600 ml-1" /> Severe (301+)
          </div>
        </div>

        {/* Selected Station Popup Drawer */}
        {selectedStation && (
          <div className="absolute top-4 right-4 max-w-xs w-full bg-slate-900/95 backdrop-blur-md border border-slate-700 rounded-2xl p-4 text-white shadow-2xl z-30 space-y-3 font-mono animate-fade-in">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <div>
                <h4 className="font-bold text-xs">{selectedStation.name}</h4>
                <p className="text-[10px] text-slate-400">{selectedStation.district}</p>
              </div>
              <button
                onClick={() => setSelectedStation(null)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex items-baseline justify-between">
              <span className="text-2xl font-extrabold text-cyan-400">AQI {selectedStation.aqi}</span>
              <span className="text-[10px] px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300">
                {getAQILevel(selectedStation.aqi)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-300 pt-1 border-t border-slate-800">
              <div>PM2.5: <strong>{selectedStation.pollutants.pm25} µg/m³</strong></div>
              <div>PM10: <strong>{selectedStation.pollutants.pm10} µg/m³</strong></div>
              <div>NO2: <strong>{selectedStation.pollutants.no2} ppb</strong></div>
              <div>SO2: <strong>{selectedStation.pollutants.so2} ppb</strong></div>
            </div>

            <button
              onClick={() => setSelectedStation(null)}
              className="w-full py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs"
            >
              Close Diagnostic
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
