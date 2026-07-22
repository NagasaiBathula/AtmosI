import React, { useState } from 'react';
import {
  Activity,
  Layers,
  Radio,
  Eye,
  Wind,
  Zap,
  MapPin,
  Play,
  Pause,
  RotateCcw,
  Sliders,
  Filter,
  CheckCircle,
  AlertTriangle,
  Flame,
  CloudRain,
  Building,
} from 'lucide-react';
import { MOCK_SENSOR_STATIONS, CITIES_DATA } from '../../data/mockData';
import { getAQIColor, getAQILevel } from '../../lib/utils';

interface LiveMonitoringViewProps {
  currentCity: string;
}

export const LiveMonitoringView: React.FC<LiveMonitoringViewProps> = ({ currentCity }) => {
  const [selectedOverlay, setSelectedOverlay] = useState<'aqi' | 'heatmap' | 'satellite' | 'weather' | 'traffic'>('aqi');
  const [isPlayingTimeline, setIsPlayingTimeline] = useState(false);
  const [timelineHour, setTimelineHour] = useState(14); // 2 PM current
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'calibration_needed'>('all');

  const cityStations = MOCK_SENSOR_STATIONS.filter(
    (s) => s.city.toLowerCase() === currentCity.toLowerCase() || currentCity === 'Delhi NCR'
  );

  const displayStations = cityStations.length > 0 ? cityStations : MOCK_SENSOR_STATIONS;

  const filteredStations = displayStations.filter((s) => {
    if (filterStatus === 'all') return true;
    return s.status === filterStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold font-mono">
            <Radio className="w-3.5 h-3.5 animate-pulse text-cyan-400" />
            LIVE TELEMETRY STREAM
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Real-Time Station Monitoring & Spatial Overlays
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Monitoring 38 IoT continuous sensors, satellite aerosol optical depth (AOD), and traffic dispersion in {currentCity}.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="flex items-center gap-2 text-xs font-mono text-emerald-400 bg-emerald-500/10 px-3 py-1.5 rounded-xl border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            38/38 Sensors Connected
          </span>
        </div>
      </div>

      {/* Main Map & Station Controls Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Interactive Spatial Canvas (8 Cols) */}
        <div className="lg:col-span-8 bg-[#12192b] border border-slate-800/90 rounded-3xl p-5 shadow-xl flex flex-col justify-between space-y-4 min-h-[480px] relative overflow-hidden">
          
          {/* Top Layer Control Toggles */}
          <div className="flex items-center justify-between gap-2 overflow-x-auto pb-2 scrollbar-none z-10 bg-slate-900/80 p-2 rounded-2xl border border-slate-800 backdrop-blur-md">
            <span className="text-[11px] font-bold text-slate-400 px-2 font-mono uppercase">Map Layer:</span>
            <div className="flex items-center gap-1.5">
              {[
                { id: 'aqi', label: 'AQI Pins', icon: MapPin },
                { id: 'heatmap', label: 'PM2.5 Heatmap', icon: Flame },
                { id: 'satellite', label: 'Satellite AOD', icon: Eye },
                { id: 'weather', label: 'Wind Vector', icon: Wind },
                { id: 'traffic', label: 'Traffic Density', icon: Zap },
              ].map((layer) => {
                const Icon = layer.icon;
                const isActive = selectedOverlay === layer.id;
                return (
                  <button
                    key={layer.id}
                    onClick={() => setSelectedOverlay(layer.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 shrink-0 ${
                      isActive
                        ? 'bg-blue-600 text-white shadow-md shadow-blue-600/30'
                        : 'bg-slate-800/80 text-slate-400 hover:text-white'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    <span>{layer.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Simulated Map Canvas Area */}
          <div className="relative flex-1 rounded-2xl bg-slate-950/90 border border-slate-800/80 overflow-hidden min-h-[320px] flex items-center justify-center group">
            {/* Grid Pattern */}
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

            {/* Satellite Overlay Simulation */}
            {selectedOverlay === 'satellite' && (
              <div className="absolute inset-0 bg-indigo-950/40 mix-blend-screen pointer-events-none animate-pulse" />
            )}

            {/* Heatmap Simulation Radial Blurs */}
            {selectedOverlay === 'heatmap' && (
              <>
                <div className="absolute top-1/4 left-1/3 w-48 h-48 rounded-full bg-rose-600/30 blur-2xl animate-pulse" />
                <div className="absolute bottom-1/3 right-1/4 w-40 h-40 rounded-full bg-amber-500/30 blur-2xl" />
                <div className="absolute top-1/2 right-1/3 w-36 h-36 rounded-full bg-emerald-500/20 blur-xl" />
              </>
            )}

            {/* Traffic Overlay */}
            {selectedOverlay === 'traffic' && (
              <svg className="absolute inset-0 w-full h-full opacity-60">
                <path d="M 50 100 Q 200 150 400 120 T 700 300" fill="none" stroke="#ef4444" strokeWidth="4" strokeDasharray="8 4" className="animate-pulse" />
                <path d="M 120 300 Q 300 200 600 220" fill="none" stroke="#eab308" strokeWidth="3" />
              </svg>
            )}

            {/* Map Station Nodes */}
            <div className="relative z-10 w-full h-full p-8 flex flex-wrap items-center justify-around gap-6">
              {filteredStations.map((st, idx) => {
                const colors = getAQIColor(st.aqi);
                return (
                  <div
                    key={st.id}
                    className="p-3 rounded-2xl bg-slate-900/90 border border-slate-700/80 shadow-2xl backdrop-blur-md flex items-center gap-3 hover:scale-105 transition-transform cursor-pointer"
                  >
                    <div className={`w-10 h-10 rounded-xl ${colors.badgeBg} flex flex-col items-center justify-center text-xs font-mono font-extrabold shadow-inner`}>
                      <span>{st.aqi}</span>
                      <span className="text-[8px] uppercase">AQI</span>
                    </div>

                    <div>
                      <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
                        {st.name}
                        {st.isHotspot && (
                          <span className="px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-400 text-[9px] font-bold">
                            HOTSPOT
                          </span>
                        )}
                      </h4>
                      <div className="text-[10px] text-slate-400 flex items-center gap-2 font-mono mt-0.5">
                        <span>PM2.5: {st.pollutants.pm25} µg/m³</span>
                        <span>•</span>
                        <span className="text-emerald-400">{st.status}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Map Watermark Label */}
            <div className="absolute bottom-3 left-3 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl text-[10px] font-mono text-slate-400 z-10">
              Coordinates: 28.6139° N, 77.2090° E • Zoom Level: 12x
            </div>
          </div>

          {/* Bottom Timeline Animation Control */}
          <div className="bg-slate-900/90 border border-slate-800 p-3.5 rounded-2xl space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-300 font-mono">
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setIsPlayingTimeline(!isPlayingTimeline)}
                  className="p-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white transition-all"
                >
                  {isPlayingTimeline ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setTimelineHour(6)}
                  className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <span className="font-bold text-white">
                  Diurnal Dispersion Loop: {timelineHour}:00 HRS
                </span>
              </div>
              <span className="text-[11px] text-slate-400">Peak inversion at 08:00 AM</span>
            </div>

            <input
              type="range"
              min={0}
              max={23}
              value={timelineHour}
              onChange={(e) => setTimelineHour(parseInt(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
            />
          </div>
        </div>

        {/* Right Station Details Telemetry Feed (4 Cols) */}
        <div className="lg:col-span-4 bg-[#12192b] border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-3">
            <div className="flex items-center justify-between border-b border-slate-800 pb-2">
              <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
                <Activity className="w-4 h-4 text-blue-400" /> Active Station Stream
              </h3>

              <div className="flex items-center gap-1">
                {(['all', 'active', 'calibration_needed'] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => setFilterStatus(st)}
                    className={`px-2 py-1 rounded-lg text-[10px] font-bold font-mono uppercase ${
                      filterStatus === st
                        ? 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {st === 'calibration_needed' ? 'Calib' : st}
                  </button>
                ))}
              </div>
            </div>

            {/* List of Stations */}
            <div className="space-y-2.5 max-h-[380px] overflow-y-auto pr-1">
              {filteredStations.map((st) => {
                const colors = getAQIColor(st.aqi);
                return (
                  <div
                    key={st.id}
                    className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/40 transition-all space-y-2"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="text-xs font-bold text-white">{st.name}</h4>
                        <p className="text-[10px] text-slate-400">{st.district}</p>
                      </div>

                      <span className={`px-2 py-0.5 rounded-lg text-xs font-extrabold font-mono ${colors.badgeBg}`}>
                        AQI {st.aqi}
                      </span>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-1 border-t border-slate-800/80 text-[10px] font-mono text-slate-300">
                      <div>
                        <span className="text-slate-500 block text-[9px]">PM2.5</span>
                        <span className="font-bold text-white">{st.pollutants.pm25}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px]">NO2</span>
                        <span className="font-bold text-white">{st.pollutants.no2}</span>
                      </div>
                      <div>
                        <span className="text-slate-500 block text-[9px]">SO2</span>
                        <span className="font-bold text-white">{st.pollutants.so2}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 text-[11px] text-slate-400 font-mono text-center">
            Automatic zero-point sensor recalibration scheduled at 02:00 AM UTC
          </div>
        </div>
      </div>
    </div>
  );
};
