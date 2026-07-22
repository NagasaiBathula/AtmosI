import React from 'react';
import { Sparkles, RefreshCw, Wind, MapPin, BarChart3, WifiOff } from 'lucide-react';

// 1. Generic Skeleton Card
export const SkeletonCard: React.FC<{ rows?: number }> = ({ rows = 3 }) => (
  <div className="p-5 rounded-3xl bg-slate-100 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-800 space-y-3 animate-pulse">
    <div className="h-4 bg-slate-300 dark:bg-slate-700/60 rounded-lg w-1/3" />
    {Array.from({ length: rows }).map((_, i) => (
      <div key={i} className="h-3 bg-slate-200 dark:bg-slate-700/40 rounded-md w-full" />
    ))}
  </div>
);

// 2. Animated AQI Gauge Loader
export const AnimatedAqiLoader: React.FC = () => (
  <div className="flex flex-col items-center justify-center p-8 space-y-4 rounded-3xl bg-slate-900/60 border border-slate-800">
    <div className="relative w-24 h-24 flex items-center justify-center">
      <div className="absolute inset-0 rounded-full border-4 border-cyan-500/20 border-t-cyan-500 animate-spin" />
      <Wind className="w-8 h-8 text-cyan-400 animate-pulse" />
    </div>
    <div className="text-center space-y-1">
      <div className="font-mono text-xs font-bold text-cyan-400 uppercase tracking-widest">
        Calibrating Optical AQI Gauges...
      </div>
      <p className="text-[11px] text-slate-400">Aggregating ground sensor telemetry & satellite radiometers</p>
    </div>
  </div>
);

// 3. Map Loader Shimmer
export const MapLoader: React.FC = () => (
  <div className="relative h-96 w-full rounded-3xl bg-slate-900 border border-slate-800 overflow-hidden flex flex-col items-center justify-center space-y-3 p-6">
    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/10 to-transparent animate-shimmer" />
    <MapPin className="w-10 h-10 text-cyan-500 animate-bounce" />
    <div className="font-mono text-xs text-slate-300 font-bold">Rendering GIS Heatmap Vector Layers...</div>
    <div className="w-48 h-1.5 rounded-full bg-slate-800 overflow-hidden">
      <div className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 animate-pulse w-3/4" />
    </div>
  </div>
);

// 4. Chart Loader Shimmer
export const ChartLoader: React.FC = () => (
  <div className="h-64 w-full rounded-3xl bg-slate-900 border border-slate-800 p-6 flex flex-col justify-between animate-pulse">
    <div className="flex items-center justify-between">
      <div className="h-4 bg-slate-800 rounded w-1/4" />
      <BarChart3 className="w-5 h-5 text-slate-700" />
    </div>
    <div className="flex items-end justify-between gap-3 h-36">
      {[40, 65, 30, 85, 55, 90, 70].map((h, i) => (
        <div key={i} style={{ height: `${h}%` }} className="w-full bg-slate-800 rounded-t-lg" />
      ))}
    </div>
  </div>
);

// 5. AI Thinking Animation Widget
export const AiThinkingPulse: React.FC<{ text?: string }> = ({
  text = 'Synthesizing atmospheric parameters with Gemini 2.5...',
}) => (
  <div className="flex items-center gap-3 p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-400 font-mono">
    <Sparkles className="w-4 h-4 text-cyan-400 animate-spin-slow" />
    <span className="animate-pulse">{text}</span>
  </div>
);
