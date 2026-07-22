import React, { useState } from 'react';
import {
  Layers,
  Truck,
  Building,
  HardHat,
  Flame,
  Wind,
  Sparkles,
  PieChart as PieIcon,
  BarChart2,
  TrendingDown,
  Info,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, BarChart, Bar, XAxis, YAxis } from 'recharts';
import { MOCK_POLLUTION_SOURCES } from '../../data/mockData';

interface PollutionSourcesViewProps {
  currentCity: string;
}

export const PollutionSourcesView: React.FC<PollutionSourcesViewProps> = ({ currentCity }) => {
  const [chartType, setChartType] = useState<'pie' | 'bar'>('pie');

  const detailedSources = [
    {
      category: 'Vehicular Exhaust & Freight',
      percentage: 38,
      color: '#f97316',
      icon: Truck,
      details: 'Heavy commercial diesel trucks (over 10 tonnes), idling at interstate borders, and 2-stroke two-wheelers in high-density corridors.',
      primaryContributors: ['Interstate Freight Idling', 'Urban Bottlenecks', 'Older Commercial Vehicles'],
      aiMitigation: 'Enforce GRAP-3 commercial diesel truck restrictions at state entry gates and optimize signal timing on major arterial routes.',
    },
    {
      category: 'Industrial Stack Emissions',
      percentage: 26,
      color: '#ef4444',
      icon: Building,
      details: 'Unregistered fuel boilers, metal pickling facilities, brick kilns, and non-compliant manufacturing units operating without OCEMS monitoring.',
      primaryContributors: ['Industrial Boilers', 'Brick Kilns', 'Unregulated Power Generators'],
      aiMitigation: 'Order temporary 8-hour shift pauses for non-compliant Category-B factories and mandate shift to PNG clean fuel.',
    },
    {
      category: 'Dust & Civil Construction',
      percentage: 20,
      color: '#eab308',
      icon: HardHat,
      details: 'Unpaved road shoulders, uncontained excavation earthwork, demolished concrete stockpiles, and wind resuspension.',
      primaryContributors: ['Road Shoulder Dust', 'Building Construction', 'Uncovered Debris Transit'],
      aiMitigation: 'Deploy anti-smog fog cannons at construction yards and mandate green mesh covering for all open earthwork.',
    },
    {
      category: 'Agricultural Crop Stubble',
      percentage: 11,
      color: '#84cc16',
      icon: Flame,
      details: 'Seasonal paddy residue burning in surrounding agricultural belts combined with low wind dispersion speed.',
      primaryContributors: ['Paddy Field Stubble', 'Biomass Residue Burning'],
      aiMitigation: 'Dispatch mobile bio-decomposer sprayer units and subsidize Happy Seeder farm machinery.',
    },
    {
      category: 'Waste Burning & Domestic Biomass',
      percentage: 5,
      color: '#a855f7',
      icon: Wind,
      details: 'Open municipal solid waste incineration, roadside leaf burning, and domestic cookstoves.',
      primaryContributors: ['Open Waste Burning', 'Biomass Cookstoves'],
      aiMitigation: 'Empower municipal flying squads to impose instant fines on open refuse burning.',
    },
  ];

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Top Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-400 text-xs font-bold font-mono">
            <Layers className="w-3.5 h-3.5" />
            POLLUTION SOURCE ATTRIBUTION ENGINE
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Chemical Fingerprinting & Sectoral Contribution
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            AI receptor modeling analyzing real-time PM2.5 speciation data to pinpoint exact pollution origins in {currentCity}.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          <button
            onClick={() => setChartType('pie')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              chartType === 'pie' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <PieIcon className="w-3.5 h-3.5" /> Pie Chart
          </button>
          <button
            onClick={() => setChartType('bar')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
              chartType === 'bar' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            <BarChart2 className="w-3.5 h-3.5" /> Bar Chart
          </button>
        </div>
      </div>

      {/* Main Grid: Visual Chart (6 Cols) + AI Source Breakdown Cards (6 Cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Visual Chart Card */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-slate-200 font-mono flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cyan-400" /> Sector Percentage Share
              </h3>
              <span className="text-xs text-slate-400 font-mono">Receptor Analysis</span>
            </div>

            <div className="h-64 w-full my-4">
              <ResponsiveContainer width="100%" height="100%">
                {chartType === 'pie' ? (
                  <PieChart>
                    <Pie
                      data={detailedSources}
                      dataKey="percentage"
                      nameKey="category"
                      cx="50%"
                      cy="50%"
                      innerRadius={55}
                      outerRadius={95}
                      paddingAngle={4}
                    >
                      {detailedSources.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          const data = payload[0].payload;
                          return (
                            <div className="bg-slate-900 border border-slate-700 text-white p-3 rounded-xl text-xs space-y-1 font-mono shadow-xl">
                              <p className="font-bold" style={{ color: data.color }}>
                                {data.category}: {data.percentage}%
                              </p>
                              <p className="text-[10px] text-slate-300">{data.details}</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                  </PieChart>
                ) : (
                  <BarChart data={detailedSources} layout="vertical" margin={{ top: 10, right: 20, left: 20, bottom: 0 }}>
                    <XAxis type="number" stroke="#64748b" fontSize={11} domain={[0, 45]} />
                    <YAxis dataKey="category" type="category" stroke="#64748b" fontSize={10} width={100} />
                    <Tooltip />
                    <Bar dataKey="percentage" radius={[0, 8, 8, 0]}>
                      {detailedSources.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                )}
              </ResponsiveContainer>
            </div>
          </div>

          {/* AI Explanation Callout */}
          <div className="p-4 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-cyan-400 font-mono">
              <Sparkles className="w-4 h-4" /> AI Source Explanation
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Vehicular emissions contribute <strong>38%</strong> of PM2.5 loading during morning rush hours (08:00–11:00), followed by industrial boilers (<strong>26%</strong>) in northern manufacturing clusters.
            </p>
          </div>
        </div>

        {/* Detailed Sector Breakdown Cards */}
        <div className="lg:col-span-7 space-y-3">
          {detailedSources.map((src, idx) => {
            const Icon = src.icon;
            return (
              <div
                key={idx}
                className="p-5 rounded-3xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-3 hover:border-slate-700 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div
                      className="p-2.5 rounded-2xl text-white flex items-center justify-center shadow-md"
                      style={{ backgroundColor: src.color }}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs sm:text-sm font-bold text-white">{src.category}</h4>
                      <p className="text-[11px] text-slate-400">{src.details}</p>
                    </div>
                  </div>

                  <span className="text-lg font-black font-mono text-white shrink-0 ml-2">
                    {src.percentage}%
                  </span>
                </div>

                <div className="pt-2 border-t border-slate-800/80 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-slate-400 uppercase font-mono">Key Factors</span>
                    <div className="flex flex-wrap gap-1">
                      {src.primaryContributors.map((factor, i) => (
                        <span key={i} className="px-2 py-0.5 rounded-md bg-slate-900 border border-slate-800 text-slate-300 text-[10px]">
                          {factor}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-bold text-blue-400 uppercase font-mono">Targeted AI Mitigation</span>
                    <p className="text-[11px] text-slate-300 leading-tight">{src.aiMitigation}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
