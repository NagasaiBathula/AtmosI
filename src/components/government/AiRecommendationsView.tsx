import React, { useState } from 'react';
import {
  Sparkles,
  Send,
  CheckCircle2,
  Clock,
  DollarSign,
  Building,
  TrendingDown,
  ShieldCheck,
  AlertCircle,
  FileCheck,
  Zap,
  Check,
  ChevronRight,
  Info,
} from 'lucide-react';
import { MOCK_AI_INTERVENTIONS, CITIES_DATA } from '../../data/mockData';
import { AIIntervention } from '../../types';

interface AiRecommendationsViewProps {
  currentCity: string;
}

export const AiRecommendationsView: React.FC<AiRecommendationsViewProps> = ({ currentCity }) => {
  const [recommendations, setRecommendations] = useState<AIIntervention[]>([
    ...MOCK_AI_INTERVENTIONS,
    {
      id: 'INT-05',
      title: 'Mandatory Halting of Uncontained Construction & Demolition',
      description: 'Issue immediate GRAP-3 shutdown order for 24 high-dust civil engineering sites lacking active misting cannons.',
      impactPercent: 21,
      costLevel: 'Medium',
      timeframe: 'Immediate (2 hrs)',
      category: 'Dust Control',
      priority: 'Immediate',
      status: 'recommended',
      assignedZone: 'Mundka & Dwarka Sector 12',
    },
    {
      id: 'INT-06',
      title: 'Synchronize Traffic Signals on Outer Ring Road Expressway',
      description: 'Deploy AI adaptive signal timing to eliminate idling congestion queues at peak bottlenecks.',
      impactPercent: 12,
      costLevel: 'Low',
      timeframe: '1 hour',
      category: 'Traffic',
      priority: 'High',
      status: 'recommended',
      assignedZone: 'Outer Ring Corridor',
    },
  ]);

  const [filterPriority, setFilterPriority] = useState<'All' | 'Immediate' | 'High' | 'Moderate'>('All');
  const [selectedEvidence, setSelectedEvidence] = useState<string | null>(null);

  const handleAction = (id: string) => {
    setRecommendations((prev) =>
      prev.map((rec) => {
        if (rec.id === id) {
          const nextStatus =
            rec.status === 'recommended'
              ? 'approved'
              : rec.status === 'approved'
              ? 'in_progress'
              : 'completed';
          return { ...rec, status: nextStatus };
        }
        return rec;
      })
    );
  };

  const filtered = recommendations.filter((r) => {
    if (filterPriority === 'All') return true;
    return r.priority === filterPriority;
  });

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold font-mono">
            <Sparkles className="w-3.5 h-3.5" />
            AI DECISION INTELLIGENCE RECOMMENDATION ENGINE
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Targeted Municipal Interventions for AQI Reduction ({currentCity})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Deep reinforcement learning models rank optimal actions by maximum AQI impact, low economic shock, and department feasibility.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          {(['All', 'Immediate', 'High', 'Moderate'] as const).map((p) => (
            <button
              key={p}
              onClick={() => setFilterPriority(p)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                filterPriority === p ? 'bg-blue-600 text-white shadow' : 'text-slate-400 hover:text-white'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>

      {/* Recommendation Cards List */}
      <div className="space-y-4">
        {filtered.map((rec) => (
          <div
            key={rec.id}
            className="p-6 rounded-3xl bg-[#12192b] border border-slate-800/90 hover:border-blue-500/50 transition-all shadow-xl space-y-4 relative overflow-hidden"
          >
            {/* Top Row Badges & Impact */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800/80 pb-3">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className={`px-3 py-1 rounded-xl text-xs font-extrabold font-mono uppercase ${
                    rec.priority === 'Immediate'
                      ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                      : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                  }`}
                >
                  Priority: {rec.priority}
                </span>

                <span className="px-3 py-1 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold font-mono">
                  {rec.category}
                </span>

                <span className="px-3 py-1 rounded-xl bg-slate-800 text-slate-400 text-xs font-mono">
                  Zone: <strong className="text-white">{rec.assignedZone}</strong>
                </span>
              </div>

              {/* Expected AQI Improvement Pill */}
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 px-4 py-1.5 rounded-2xl self-start sm:self-auto">
                <TrendingDown className="w-4 h-4 text-emerald-400" />
                <span className="text-xs text-slate-300 font-mono">Expected AQI Improvement:</span>
                <span className="text-sm font-black text-emerald-400 font-mono">-{rec.impactPercent}%</span>
              </div>
            </div>

            {/* Middle Section: Title, Description, Supporting Evidence */}
            <div className="space-y-2">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                {rec.title}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {rec.description}
              </p>

              {/* Supporting Evidence Drawer Toggle */}
              <div className="pt-2">
                <button
                  onClick={() => setSelectedEvidence(selectedEvidence === rec.id ? null : rec.id)}
                  className="text-xs font-bold text-blue-400 hover:underline flex items-center gap-1 font-mono"
                >
                  <Info className="w-3.5 h-3.5" />
                  {selectedEvidence === rec.id ? 'Hide Supporting Evidence & Model Logic' : 'View Supporting Evidence & AI Model Logic'}
                </button>

                {selectedEvidence === rec.id && (
                  <div className="mt-3 p-4 rounded-2xl bg-slate-900/90 border border-slate-800 text-xs text-slate-300 space-y-2 font-mono animate-fade-in">
                    <p className="font-bold text-white uppercase text-[11px]">
                      🔬 AI Neural Attribution & Evidence Trail:
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-slate-400 text-[11px]">
                      <li>Laser radar sensor #DL-005 detected 42% spike in 2.5µm carbon particles between 07:30–09:00 AM.</li>
                      <li>Cross-checked with regional traffic density cameras confirming 4,200 heavy commercial trucks idling at border checkpoints.</li>
                      <li>Simulated dispersion physics model predicts 18% AQI reduction within 3.5 hours of action execution with 92% confidence score.</li>
                    </ul>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Metadata Bar & Action Dispatch Button */}
            <div className="pt-3 border-t border-slate-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="grid grid-cols-2 sm:flex sm:items-center gap-4 text-xs font-mono text-slate-400">
                <div>
                  <span className="text-slate-500 block text-[10px]">ESTIMATED COST:</span>
                  <span className="font-bold text-white">{rec.costLevel}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">TIMEFRAME:</span>
                  <span className="font-bold text-white">{rec.timeframe}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">RESPONSIBLE DEPT:</span>
                  <span className="font-bold text-cyan-400">Traffic & Environment Board</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px]">AI CONFIDENCE:</span>
                  <span className="font-bold text-emerald-400">92%</span>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => handleAction(rec.id)}
                className={`px-5 py-2.5 rounded-2xl text-xs font-bold transition-all flex items-center justify-center gap-2 shrink-0 ${
                  rec.status === 'recommended'
                    ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-lg shadow-blue-600/30'
                    : rec.status === 'approved'
                    ? 'bg-amber-500 text-white'
                    : 'bg-emerald-600 text-white'
                }`}
              >
                {rec.status === 'recommended' && (
                  <>
                    <Send className="w-3.5 h-3.5" /> Approve & Dispatch Order
                  </>
                )}
                {rec.status === 'approved' && (
                  <>
                    <Clock className="w-3.5 h-3.5" /> Mark Active In Field
                  </>
                )}
                {rec.status === 'in_progress' && (
                  <>
                    <Check className="w-3.5 h-3.5" /> Mark Executed
                  </>
                )}
                {rec.status === 'completed' && (
                  <>
                    <CheckCircle2 className="w-3.5 h-3.5" /> Intervention Complete
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
