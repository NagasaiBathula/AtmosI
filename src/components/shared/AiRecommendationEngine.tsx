import React, { useState } from 'react';
import {
  Sparkles,
  ShieldAlert,
  Activity,
  HeartPulse,
  Wind,
  CheckCircle2,
  TrendingDown,
  Clock,
  Zap,
  ArrowRight,
  Sliders,
  DollarSign,
  Building,
  Users,
} from 'lucide-react';
import { UserRole } from '../../types';
import { MOCK_AI_INTERVENTIONS } from '../../data/mockData';

interface AiRecommendationEngineProps {
  role: UserRole;
  city: string;
  aqi?: number;
  onApplyIntervention?: (id: string) => void;
}

export const AiRecommendationEngine: React.FC<AiRecommendationEngineProps> = ({
  role,
  city,
  aqi = 215,
  onApplyIntervention,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'health' | 'mask' | 'travel' | 'exercise'>('all');
  const [appliedIds, setAppliedIds] = useState<string[]>([]);

  const isCitizen = role === 'citizen';

  const citizenRecommendations = [
    {
      id: 'c1',
      category: 'health',
      title: 'Respiratory Protection Protocol',
      tag: 'Critical Health Advisory',
      description: `PM2.5 concentration in ${city} is elevated (${Math.round(aqi * 0.55)} µg/m³). Keep indoor HEPA air purifiers active in sleeping areas.`,
      actionText: 'N95 / FFP2 Mask Recommended for outdoor errands.',
      riskLevel: aqi > 200 ? 'High' : 'Moderate',
      icon: HeartPulse,
      badgeColor: 'bg-rose-500/10 text-rose-500 border-rose-500/20',
    },
    {
      id: 'c2',
      category: 'exercise',
      title: 'Outdoor Recreation Advisory',
      tag: 'Fitness Guidance',
      description: 'Stagnant boundary layer conditions trap vehicle emissions until 11:00 AM.',
      actionText: 'Shift morning jog or cycling to indoor gym or post-16:00 window.',
      riskLevel: 'Moderate',
      icon: Activity,
      badgeColor: 'bg-amber-500/10 text-amber-500 border-amber-500/20',
    },
    {
      id: 'c3',
      category: 'travel',
      title: 'Commute & Travel Vector',
      tag: 'Route Optimization',
      description: 'Inner Ring Road is experiencing peak diesel congestion with localized AQI spiking to 280.',
      actionText: 'Use Metro Rail or bypass arterial highways via Cyber Towers route.',
      riskLevel: 'Caution',
      icon: Wind,
      badgeColor: 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20',
    },
  ];

  const handleApply = (id: string) => {
    setAppliedIds((prev) => [...prev, id]);
    if (onApplyIntervention) {
      onApplyIntervention(id);
    }
  };

  return (
    <div className="space-y-4">
      {/* Header Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-2xl bg-gradient-to-r from-cyan-900/30 via-slate-900 to-blue-950/40 border border-cyan-500/30">
        <div className="flex items-center gap-3">
          <div className="p-2.5 rounded-xl bg-cyan-500/20 text-cyan-400 border border-cyan-500/30">
            <Sparkles className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <h3 className="font-bold text-white text-sm font-mono flex items-center gap-2">
              AtmosIQ AI Recommendation Engine
              <span className="px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 text-[10px] uppercase tracking-wider font-bold">
                Real-Time AI
              </span>
            </h3>
            <p className="text-xs text-slate-300">
              Personalized intelligence for <span className="font-bold text-cyan-300">{city}</span> ({role.toUpperCase()} Context)
            </p>
          </div>
        </div>

        {isCitizen && (
          <div className="flex items-center gap-1.5 overflow-x-auto text-xs">
            {['all', 'health', 'exercise', 'travel'].map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat as any)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold capitalize transition-all ${
                  activeFilter === cat
                    ? 'bg-cyan-500 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Recommendations Cards Grid */}
      {isCitizen ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {citizenRecommendations
            .filter((rec) => activeFilter === 'all' || rec.category === activeFilter)
            .map((rec) => {
              const IconComp = rec.icon;
              return (
                <div
                  key={rec.id}
                  className="bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-4 shadow-xl space-y-3 flex flex-col justify-between hover:border-cyan-500/50 transition-colors"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${rec.badgeColor}`}>
                        {rec.tag}
                      </span>
                      <IconComp className="w-4 h-4 text-cyan-500" />
                    </div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{rec.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                      {rec.description}
                    </p>
                  </div>

                  <div className="p-2.5 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/60 dark:border-slate-800 text-xs font-medium text-cyan-600 dark:text-cyan-400 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
                    <span>{rec.actionText}</span>
                  </div>
                </div>
              );
            })}
        </div>
      ) : (
        /* Government & Official Recommendations */
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {MOCK_AI_INTERVENTIONS.map((item) => {
            const isApplied = appliedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800/90 rounded-2xl p-5 shadow-xl space-y-4 hover:border-blue-500/50 transition-colors flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-500 border border-rose-500/20">
                        Priority: {item.priority}
                      </span>
                      <span className="text-[11px] text-slate-400 font-mono">{item.category}</span>
                    </div>
                    <div className="flex items-center gap-1 text-emerald-500 font-bold text-xs bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
                      <TrendingDown className="w-3.5 h-3.5" />
                      <span>-{item.impactPercent}% AQI Impact</span>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white text-sm">{item.title}</h4>
                    <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="grid grid-cols-3 gap-2 pt-2 border-t border-slate-100 dark:border-slate-800/80 text-[11px]">
                    <div className="text-slate-500">
                      Cost: <span className="font-bold text-slate-800 dark:text-slate-200">{item.costLevel}</span>
                    </div>
                    <div className="text-slate-500">
                      Timeframe: <span className="font-bold text-slate-800 dark:text-slate-200">{item.timeframe}</span>
                    </div>
                    <div className="text-slate-500">
                      Zone: <span className="font-bold text-slate-800 dark:text-slate-200">{item.assignedZone}</span>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => handleApply(item.id)}
                    disabled={isApplied}
                    className={`w-full py-2 px-3 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
                      isApplied
                        ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                        : 'bg-cyan-600 hover:bg-cyan-500 text-white shadow-md shadow-cyan-500/20 active:scale-95'
                    }`}
                  >
                    {isApplied ? (
                      <>
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                        <span>Intervention Dispatched</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4" />
                        <span>Approve & Authorize Action</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
