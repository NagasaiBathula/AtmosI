import React, { useState } from 'react';
import {
  Sliders,
  CheckSquare,
  Square,
  TrendingDown,
  DollarSign,
  Clock,
  Sparkles,
  Zap,
  Building,
  Truck,
  HardHat,
  Droplets,
  Trees,
  CheckCircle,
} from 'lucide-react';

interface StrategyOption {
  id: string;
  name: string;
  category: string;
  cost: 'Low' | 'Medium' | 'High';
  impactPercent: number;
  timeframe: string;
  confidence: number;
  icon: any;
  enabled: boolean;
  description: string;
}

interface InterventionPlannerViewProps {
  currentCity: string;
}

export const InterventionPlannerView: React.FC<InterventionPlannerViewProps> = ({ currentCity }) => {
  const [strategies, setStrategies] = useState<StrategyOption[]>([
    {
      id: 'strat-1',
      name: 'Traffic Restriction & Border Commercial Freight Ban',
      category: 'Traffic Management',
      cost: 'Medium',
      impactPercent: 18,
      timeframe: '12 Hours',
      confidence: 94,
      icon: Truck,
      enabled: true,
      description: 'Restrict non-essential heavy diesel trucks entering municipal borders during peak inversion hours.',
    },
    {
      id: 'strat-2',
      name: 'GRAP-3 Construction & Demolition Shutdown Order',
      category: 'Dust Mitigation',
      cost: 'Medium',
      impactPercent: 14,
      timeframe: '2 Hours',
      confidence: 91,
      icon: HardHat,
      enabled: true,
      description: 'Halt all uncontained earthwork, concrete grinding, and open material excavation across major wards.',
    },
    {
      id: 'strat-3',
      name: 'Anti-Smog Fog Cannon & High-Pressure Water Sprinkling',
      category: 'Dust Control',
      cost: 'Low',
      impactPercent: 12,
      timeframe: '30 Minutes',
      confidence: 88,
      icon: Droplets,
      enabled: true,
      description: 'Deploy 24 municipal water misting trucks across high-density transit corridors.',
    },
    {
      id: 'strat-4',
      name: 'Industrial Boiler Shift & OCEMS Compliance Audit',
      category: 'Industrial Regulation',
      cost: 'High',
      impactPercent: 16,
      timeframe: '6 Hours',
      confidence: 95,
      icon: Building,
      enabled: false,
      description: 'Order power curtailment for industrial boilers failing real-time emission stream audits.',
    },
    {
      id: 'strat-5',
      name: 'Green Buffer & Dust Barriers on Unpaved Shoulders',
      category: 'Urban Infrastructure',
      cost: 'Low',
      impactPercent: 8,
      timeframe: '24 Hours',
      confidence: 85,
      icon: Trees,
      enabled: false,
      description: 'Install temporary synthetic wind barriers and green mesh along high-dust arterial roads.',
    },
    {
      id: 'strat-6',
      name: 'Urban Tree Plantation & Micro-Forest Canopy Expansion',
      category: 'Long-term Resilience',
      cost: 'Medium',
      impactPercent: 6,
      timeframe: '7 Days',
      confidence: 82,
      icon: Trees,
      enabled: false,
      description: 'Plant 10,000 indigenous saplings in degraded urban buffers to absorb particulate matter long-term.',
    },
  ]);

  const toggleStrategy = (id: string) => {
    setStrategies((prev) =>
      prev.map((s) => (s.id === id ? { ...s, enabled: !s.enabled } : s))
    );
  };

  const selectedStrategies = strategies.filter((s) => s.enabled);
  const totalCombinedImpact = selectedStrategies.reduce((sum, s) => sum + s.impactPercent, 0);

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs font-bold font-mono">
            <Sliders className="w-3.5 h-3.5" />
            INTERVENTION PLANNER & STRATEGY MATRIX
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Multi-Strategy Scenario Builder & Combined Impact Assessment
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Select and layer municipal enforcement strategies to calculate combined AQI reduction, cost efficiency, and dispatch timeline for {currentCity}.
          </p>
        </div>

        <div className="flex items-center gap-3 bg-purple-500/10 border border-purple-500/20 px-4 py-2 rounded-2xl">
          <TrendingDown className="w-5 h-5 text-purple-400" />
          <div>
            <span className="text-[10px] text-slate-400 block font-mono">Combined Impact</span>
            <span className="text-xl font-black text-emerald-400 font-mono">-{totalCombinedImpact}% AQI Reduction</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Strategy Toggles (7 Cols) + Plan Summary (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Strategy Options List */}
        <div className="lg:col-span-7 space-y-3">
          <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center justify-between">
            <span>Available Strategy Interventions</span>
            <span className="text-xs text-slate-400 font-mono">{selectedStrategies.length} / {strategies.length} Selected</span>
          </h3>

          <div className="space-y-3">
            {strategies.map((strat) => {
              const Icon = strat.icon;
              return (
                <div
                  key={strat.id}
                  onClick={() => toggleStrategy(strat.id)}
                  className={`p-5 rounded-3xl border transition-all cursor-pointer space-y-3 ${
                    strat.enabled
                      ? 'bg-blue-600/10 border-blue-500/60 shadow-lg shadow-blue-500/10'
                      : 'bg-[#12192b] border-slate-800 hover:border-slate-700 opacity-70'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div
                        className={`p-2.5 rounded-2xl ${
                          strat.enabled ? 'bg-blue-600 text-white' : 'bg-slate-800 text-slate-400'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-white">{strat.name}</h4>
                        <p className="text-[11px] text-slate-400 mt-0.5">{strat.description}</p>
                      </div>
                    </div>

                    <div className="shrink-0 text-right font-mono">
                      <span className="text-sm font-black text-emerald-400 block">-{strat.impactPercent}%</span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{strat.cost} Cost</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono text-slate-400">
                    <span>Time to effect: <strong>{strat.timeframe}</strong></span>
                    <span>AI Confidence: <strong className="text-cyan-400">{strat.confidence}%</strong></span>
                    <span className="text-blue-400 font-bold">
                      {strat.enabled ? 'Active in Plan ✓' : '+ Add to Plan'}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Combined Strategy Execution Card */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-purple-400" /> Layered Plan Summary
              </h3>
              <span className="text-xs text-slate-400 font-mono">{currentCity} Municipal Command</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-3 font-mono">
              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Selected Interventions:</span>
                <span className="font-bold text-white">{selectedStrategies.length} Actions</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Combined AQI Impact:</span>
                <span className="text-base font-black text-emerald-400">-{totalCombinedImpact}% Reduction</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Primary Department:</span>
                <span className="font-bold text-cyan-400">Joint Task Force</span>
              </div>

              <div className="flex items-center justify-between text-xs">
                <span className="text-slate-400">Execution Readiness:</span>
                <span className="font-bold text-emerald-400">HIGH (Ready for Dispatch)</span>
              </div>
            </div>

            {/* Selected List Breakdown */}
            <div className="space-y-2">
              <span className="text-xs font-bold text-slate-300 font-mono block">Selected Strategy Layers:</span>
              <div className="space-y-1.5 max-h-48 overflow-y-auto pr-1">
                {selectedStrategies.map((s) => (
                  <div key={s.id} className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between text-xs font-mono">
                    <span className="text-slate-300 truncate max-w-[200px]">{s.name}</span>
                    <span className="text-emerald-400 font-bold shrink-0">-{s.impactPercent}%</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={() => alert(`Municipal Intervention Plan with ${selectedStrategies.length} strategies dispatched successfully!`)}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:brightness-110 text-white font-bold text-xs font-mono shadow-lg shadow-purple-600/30 transition-all flex items-center justify-center gap-2"
          >
            <CheckCircle className="w-4 h-4" /> Dispatch Combined Municipal Plan
          </button>
        </div>
      </div>
    </div>
  );
};
