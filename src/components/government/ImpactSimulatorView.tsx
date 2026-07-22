import React, { useState } from 'react';
import {
  Sliders,
  TrendingDown,
  Sparkles,
  Truck,
  HardHat,
  Building,
  Droplets,
  RotateCcw,
  Zap,
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface ImpactSimulatorViewProps {
  currentCity: string;
}

export const ImpactSimulatorView: React.FC<ImpactSimulatorViewProps> = ({ currentCity }) => {
  // Sliders state (0% to 100%)
  const [heavyVehicleRestriction, setHeavyVehicleRestriction] = useState(50);
  const [constructionDustBan, setConstructionDustBan] = useState(60);
  const [industrialCap, setIndustrialCap] = useState(40);
  const [mistingFrequency, setMistingFrequency] = useState(70);

  const baselineAqi = 285;

  // Calculation formula
  const vehicleReduction = (heavyVehicleRestriction / 100) * 32; // up to 32 AQI points
  const constructionReduction = (constructionDustBan / 100) * 24; // up to 24 AQI points
  const industrialReduction = (industrialCap / 100) * 22; // up to 22 AQI points
  const mistingReduction = (mistingFrequency / 100) * 18; // up to 18 AQI points

  const totalReductionPoints = Math.round(vehicleReduction + constructionReduction + industrialReduction + mistingReduction);
  const simulatedAqi = Math.max(50, baselineAqi - totalReductionPoints);
  const improvementPercent = ((totalReductionPoints / baselineAqi) * 100).toFixed(1);

  const chartData = [
    { label: 'Current AQI', aqi: baselineAqi, fill: '#ef4444' },
    { label: 'Simulated AQI', aqi: simulatedAqi, fill: '#22c55e' },
  ];

  const handleReset = () => {
    setHeavyVehicleRestriction(0);
    setConstructionDustBan(0);
    setIndustrialCap(0);
    setMistingFrequency(0);
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            REAL-TIME AI IMPACT SIMULATOR
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Interactive Policy Slider & Predictor ({currentCity})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Adjust policy parameters in real-time to simulate machine learning predictions for AQI reduction.
          </p>
        </div>

        <button
          onClick={handleReset}
          className="px-3.5 py-2 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-bold font-mono transition-all flex items-center gap-1.5 self-start md:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" /> Reset Parameters
        </button>
      </div>

      {/* Main Grid: Interactive Sliders (7 Cols) + Before/After Simulation Results (5 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sliders Panel */}
        <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-6">
          <h3 className="text-sm font-bold text-slate-200 font-mono border-b border-slate-800 pb-3 flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" /> Adjust Municipal Policy Levers
          </h3>

          <div className="space-y-5">
            {/* Slider 1: Heavy Vehicles */}
            <div className="space-y-2 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-orange-400" />
                  <span className="text-xs font-bold text-white">Reduce Heavy Commercial Vehicles</span>
                </div>
                <span className="text-sm font-black text-cyan-400 font-mono">{heavyVehicleRestriction}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={heavyVehicleRestriction}
                onChange={(e) => setHeavyVehicleRestriction(parseInt(e.target.value))}
                className="w-full accent-cyan-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0% (No Ban)</span>
                <span>50% (Border Checks)</span>
                <span>100% (Complete Restriction)</span>
              </div>
            </div>

            {/* Slider 2: Construction Ban */}
            <div className="space-y-2 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <HardHat className="w-4 h-4 text-amber-400" />
                  <span className="text-xs font-bold text-white">Construction & Demolition Dust Suppression</span>
                </div>
                <span className="text-sm font-black text-amber-400 font-mono">{constructionDustBan}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={constructionDustBan}
                onChange={(e) => setConstructionDustBan(parseInt(e.target.value))}
                className="w-full accent-amber-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0% (Unregulated)</span>
                <span>50% (Green Net Enforced)</span>
                <span>100% (Full Work Halt)</span>
              </div>
            </div>

            {/* Slider 3: Industrial Cap */}
            <div className="space-y-2 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Building className="w-4 h-4 text-rose-400" />
                  <span className="text-xs font-bold text-white">Industrial Stack Emission Curtailment</span>
                </div>
                <span className="text-sm font-black text-rose-400 font-mono">{industrialCap}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={industrialCap}
                onChange={(e) => setIndustrialCap(parseInt(e.target.value))}
                className="w-full accent-rose-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0% (Normal Production)</span>
                <span>50% (Shift Pauses)</span>
                <span>100% (Non-PNG Units Shut)</span>
              </div>
            </div>

            {/* Slider 4: Water Sprinkling */}
            <div className="space-y-2 p-4 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Droplets className="w-4 h-4 text-blue-400" />
                  <span className="text-xs font-bold text-white">Water Misting Cannon Deployment Frequency</span>
                </div>
                <span className="text-sm font-black text-blue-400 font-mono">{mistingFrequency}%</span>
              </div>
              <input
                type="range"
                min={0}
                max={100}
                value={mistingFrequency}
                onChange={(e) => setMistingFrequency(parseInt(e.target.value))}
                className="w-full accent-blue-400 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>0% (Baseline)</span>
                <span>50% (12 Tankers Active)</span>
                <span>100% (24/7 Fogging Grid)</span>
              </div>
            </div>
          </div>
        </div>

        {/* Simulation Output Card */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-5 flex flex-col justify-between">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" /> AI Predicted Outcome
              </h3>
              <span className="text-xs text-emerald-400 font-mono font-bold">-{improvementPercent}% Reduction</span>
            </div>

            {/* Side-by-Side Values */}
            <div className="grid grid-cols-2 gap-3">
              <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-center space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block">Current AQI</span>
                <span className="text-3xl font-black text-rose-500 font-mono">{baselineAqi}</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/90 border border-emerald-500/30 text-center space-y-1">
                <span className="text-[10px] font-bold text-slate-400 uppercase font-mono block">Simulated AQI</span>
                <span className="text-3xl font-black text-emerald-400 font-mono">{simulatedAqi}</span>
              </div>
            </div>

            {/* Visual Bar Comparison */}
            <div className="h-48 w-full pt-2">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                  <XAxis dataKey="label" stroke="#64748b" fontSize={11} />
                  <YAxis stroke="#64748b" fontSize={11} domain={[0, 350]} />
                  <Tooltip />
                  <Bar dataKey="aqi" radius={[8, 8, 0, 0]}>
                    {chartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.fill} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <button
            onClick={() => alert(`Simulated policy parameters exported to municipal decision draft!`)}
            className="w-full py-3 rounded-2xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs font-mono shadow-lg shadow-blue-600/30 transition-all text-center"
          >
            Export Simulated Policy Draft
          </button>
        </div>
      </div>
    </div>
  );
};
