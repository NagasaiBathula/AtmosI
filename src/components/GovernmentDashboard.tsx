import React, { useState, useEffect } from 'react';
import {
  Building2,
  Sparkles,
  ShieldAlert,
  Flame,
  AlertTriangle,
  CheckCircle,
  Truck,
  Layers,
  TrendingDown,
  Clock,
  Send,
  FileText,
  Download,
  Filter,
  Check,
  RefreshCw,
  Plus,
  Radio,
  Sliders,
  Zap,
  BarChart2,
  MapPin,
  Bell,
  User,
  Settings,
  HelpCircle,
  Activity,
  Trees,
  Compass,
} from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import {
  MOCK_HOTSPOTS,
  MOCK_POLLUTION_SOURCES,
  MOCK_AI_INTERVENTIONS,
  MOCK_FIELD_TASKS,
  CITIES_DATA,
} from '../data/mockData';
import { getAQIColor } from '../lib/utils';
import { AIIntervention, FieldTask, HotspotZone } from '../types';

// Government Portal Sub-Views
import { LiveMonitoringView } from './government/LiveMonitoringView';
import { CityOverviewView } from './government/CityOverviewView';
import { HotspotsView } from './government/HotspotsView';
import { PollutionSourcesView } from './government/PollutionSourcesView';
import { GovForecastView } from './government/GovForecastView';
import { AiRecommendationsView } from './government/AiRecommendationsView';
import { InterventionPlannerView } from './government/InterventionPlannerView';
import { ImpactSimulatorView } from './government/ImpactSimulatorView';
import { InspectionManagementView } from './government/InspectionManagementView';
import { GovReportsView } from './government/GovReportsView';
import { GovAnalyticsView } from './government/GovAnalyticsView';
import { GovAlertsView } from './government/GovAlertsView';
import { GovMapExperienceView } from './government/GovMapExperienceView';
import { GovProfileView } from './government/GovProfileView';
import { GovSettingsView } from './government/GovSettingsView';

interface GovernmentDashboardProps {
  currentCity: string;
  onOpenAiCopilot: () => void;
  activeNav?: string;
  darkMode?: boolean;
  onToggleDarkMode?: () => void;
}

export const GovernmentDashboard: React.FC<GovernmentDashboardProps> = ({
  currentCity,
  onOpenAiCopilot,
  activeNav = 'home',
  darkMode = true,
  onToggleDarkMode,
}) => {
  const [internalTab, setInternalTab] = useState<string>('dashboard');

  // Sync internalTab when activeNav changes from Sidebar
  useEffect(() => {
    if (activeNav) {
      if (activeNav === 'home') setInternalTab('dashboard');
      else if (activeNav === 'my_area') setInternalTab('map_experience');
      else if (activeNav === 'forecast') setInternalTab('forecast');
      else if (activeNav === 'alerts') setInternalTab('alerts');
      else if (activeNav === 'profile') setInternalTab('profile');
      else if (activeNav === 'settings') setInternalTab('settings');
    }
  }, [activeNav]);

  const [interventions, setInterventions] = useState<AIIntervention[]>(MOCK_AI_INTERVENTIONS);
  const [fieldTasks, setFieldTasks] = useState<FieldTask[]>(MOCK_FIELD_TASKS);
  const [generatingAi, setGeneratingAi] = useState(false);
  const [selectedHotspot, setSelectedHotspot] = useState<HotspotZone | null>(null);
  const [reportGenerated, setReportGenerated] = useState(false);

  const cityData = CITIES_DATA.find((c) => c.name === currentCity) || CITIES_DATA[0];

  const handleApproveIntervention = (id: string) => {
    setInterventions((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: item.status === 'recommended' ? 'approved' : 'in_progress',
            }
          : item
      )
    );
  };

  const handleGenerateFreshInterventions = async () => {
    setGeneratingAi(true);
    try {
      const res = await fetch('/api/ai/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          role: 'government',
          location: currentCity,
          aqi: cityData.currentAqi,
          promptType: 'gov_decision',
        }),
      });
      const data = await res.json();
      if (data?.data?.text) {
        const newInt: AIIntervention = {
          id: `INT-${Date.now().toString().slice(-3)}`,
          title: `AI Emergency Action Plan: ${currentCity}`,
          description: data.data.text.slice(0, 140) + '...',
          impactPercent: 22,
          costLevel: 'Medium',
          timeframe: 'Immediate',
          category: 'Traffic',
          priority: 'Immediate',
          status: 'recommended',
          assignedZone: currentCity,
        };
        setInterventions([newInt, ...interventions]);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setGeneratingAi(false);
    }
  };

  const govTabs = [
    { id: 'overview', label: 'Overview', icon: Building2 },
    { id: 'monitoring', label: 'Monitoring', icon: Radio },
    { id: 'operations', label: 'Operations', icon: Sliders },
    { id: 'analytics', label: 'Analytics', icon: BarChart2 },
    { id: 'ai_assistant', label: 'AI Assistant', icon: Sparkles, highlight: true },
  ];

  return (
    <div className="space-y-6 pb-16 animate-fade-in font-sans">
      
      {/* Navigation Sub-Tabs Bar */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-slate-800/80">
        {govTabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = internalTab === tab.id || (internalTab === 'dashboard' && tab.id === 'overview') || (internalTab === 'live_monitoring' && tab.id === 'monitoring') || (internalTab === 'interventions' && tab.id === 'operations') || (internalTab === 'gov_analytics' && tab.id === 'analytics') || (internalTab === 'ai_recommendations' && tab.id === 'ai_assistant');
          return (
            <button
              key={tab.id}
              onClick={() => setInternalTab(tab.id)}
              className={`px-4 py-2 rounded-2xl text-xs font-bold transition-all shrink-0 flex items-center gap-2 font-mono ${
                isActive
                  ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30'
                  : tab.highlight
                  ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/20 text-cyan-300 border border-cyan-500/30 hover:bg-cyan-500/30'
                  : 'bg-[#12192b]/60 text-slate-400 hover:text-white hover:bg-[#12192b]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* Sub-View Render Conditionals */}
      {(internalTab === 'monitoring' || internalTab === 'live_monitoring') && <LiveMonitoringView currentCity={currentCity} />}
      {(internalTab === 'operations' || internalTab === 'interventions' || internalTab === 'inspections') && <InterventionPlannerView currentCity={currentCity} />}
      {(internalTab === 'analytics' || internalTab === 'gov_reports' || internalTab === 'gov_analytics') && <GovAnalyticsView currentCity={currentCity} />}
      {(internalTab === 'ai_assistant' || internalTab === 'ai_recommendations') && <AiRecommendationsView currentCity={currentCity} />}

      {/* Default Dashboard Home Overview */}
      {(internalTab === 'dashboard' || !govTabs.some((t) => t.id === internalTab)) && (
        <div className="space-y-8">
          
          {/* Top Officer Header */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold font-mono">
                Government AI Command Center
              </div>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-mono mt-1">
                Decision Support Matrix: {currentCity}
              </h1>
              <p className="text-xs text-slate-400">
                AI-modeled hotspot mitigation, source attribution, and emergency dispatch.
              </p>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => setInternalTab('reports')}
                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-slate-800 border border-slate-700 text-xs font-semibold text-slate-300 hover:bg-slate-700 transition-colors"
              >
                <FileText className="w-3.5 h-3.5 text-blue-400" /> Export GRAP Report
              </button>
              <button
                onClick={handleGenerateFreshInterventions}
                disabled={generatingAi}
                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold shadow-md shadow-blue-500/20 hover:brightness-110 transition-all font-mono"
              >
                <Sparkles className={`w-3.5 h-3.5 ${generatingAi ? 'animate-spin' : ''}`} />
                Synthesize AI Actions
              </button>
            </div>
          </div>

          {/* Top Metrics Cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-sm space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">
                Region Avg AQI
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-white font-mono">
                  {cityData.currentAqi}
                </span>
                <span className="text-xs font-bold text-rose-500 flex items-center">
                  ▲ +14 GRAP-3
                </span>
              </div>
              <p className="text-[10px] text-slate-500">Stagnant wind inversion layer</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-sm space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">
                Critical Hotspots
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-rose-500 font-mono">
                  {MOCK_HOTSPOTS.length}
                </span>
                <span className="text-xs font-semibold text-slate-400">Zones</span>
              </div>
              <p className="text-[10px] text-slate-500">Anand Vihar, Wazirpur, Mundka</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-sm space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">
                Active Deployments
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-blue-400 font-mono">18</span>
                <span className="text-xs font-semibold text-slate-400">Units</span>
              </div>
              <p className="text-[10px] text-slate-500">12 Anti-smog guns • 6 Water misting tankers</p>
            </div>

            <div className="p-5 rounded-2xl bg-[#12192b] border border-slate-800/90 shadow-sm space-y-2">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider font-mono">
                Industrial Compliance Rate
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-3xl font-extrabold text-emerald-400 font-mono">88%</span>
                <span className="text-xs font-semibold text-slate-400">Target 95%</span>
              </div>
              <p className="text-[10px] text-slate-500">4 non-compliant units penalised</p>
            </div>
          </div>

          {/* Quick Action Decision Banners */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <button
              onClick={() => setInternalTab('ai_recommendations')}
              className="p-4 rounded-2xl bg-[#12192b] border border-slate-800/90 hover:border-blue-500/50 transition-all text-left space-y-1 shadow-md group"
            >
              <Sparkles className="w-5 h-5 text-cyan-400 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white">AI Recommendations</div>
              <div className="text-[10px] text-slate-400">View prioritized actions</div>
            </button>

            <button
              onClick={() => setInternalTab('intervention_planner')}
              className="p-4 rounded-2xl bg-[#12192b] border border-slate-800/90 hover:border-purple-500/50 transition-all text-left space-y-1 shadow-md group"
            >
              <Sliders className="w-5 h-5 text-purple-400 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white">Intervention Planner</div>
              <div className="text-[10px] text-slate-400">Layer multi-sector plans</div>
            </button>

            <button
              onClick={() => setInternalTab('impact_simulator')}
              className="p-4 rounded-2xl bg-[#12192b] border border-slate-800/90 hover:border-emerald-500/50 transition-all text-left space-y-1 shadow-md group"
            >
              <Zap className="w-5 h-5 text-emerald-400 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white">Impact Simulator</div>
              <div className="text-[10px] text-slate-400">Simulate AQI slider reduction</div>
            </button>

            <button
              onClick={() => setInternalTab('inspection_management')}
              className="p-4 rounded-2xl bg-[#12192b] border border-slate-800/90 hover:border-amber-500/50 transition-all text-left space-y-1 shadow-md group"
            >
              <Truck className="w-5 h-5 text-amber-400 group-hover:scale-110 transition-transform" />
              <div className="text-xs font-bold text-white">Dispatch Field Inspectors</div>
              <div className="text-[10px] text-slate-400">Assign task force units</div>
            </button>
          </div>

          {/* Main Command Grid: Hotspots Matrix + Source Attribution */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Hotspots Matrix Table (7 Cols) */}
            <div className="lg:col-span-7 p-6 rounded-3xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-bold text-white text-sm font-mono flex items-center gap-2">
                  <ShieldAlert className="w-4 h-4 text-rose-500" /> Critical Pollution Hotspots Matrix
                </h3>
                <button
                  onClick={() => setInternalTab('hotspots')}
                  className="text-[11px] px-2.5 py-1 rounded-xl bg-rose-500/10 text-rose-400 font-bold font-mono hover:bg-rose-500/20"
                >
                  View All Hotspots →
                </button>
              </div>

              <div className="space-y-3 overflow-x-auto">
                {MOCK_HOTSPOTS.map((hotspot) => {
                  const colors = getAQIColor(hotspot.currentAqi);
                  return (
                    <div
                      key={hotspot.id}
                      onClick={() => setInternalTab('hotspots')}
                      className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-blue-500/50 transition-all cursor-pointer space-y-2"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="font-bold text-xs text-white flex items-center gap-2">
                            {hotspot.zoneName}
                            <span className="text-[10px] font-semibold text-slate-400">({hotspot.city})</span>
                          </h4>
                          <p className="text-[11px] text-slate-400 mt-0.5">
                            Primary Source: <strong className="text-slate-200">{hotspot.primarySource}</strong>
                          </p>
                        </div>
                        <span className={`px-2.5 py-1 rounded-full text-xs font-extrabold ${colors.badgeBg}`}>
                          AQI {hotspot.currentAqi}
                        </span>
                      </div>

                      <p className="text-[11px] text-blue-400 bg-blue-500/10 p-2 rounded-xl border border-blue-500/20 font-sans">
                        💡 <strong>AI Recommendation:</strong> {hotspot.recommendedAction}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Source Attribution Chart (5 Cols) */}
            <div className="lg:col-span-5 p-6 rounded-3xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-4 flex flex-col justify-between">
              <div>
                <div className="flex items-center justify-between">
                  <h3 className="font-bold text-white text-sm font-mono flex items-center gap-2">
                    <Layers className="w-4 h-4 text-cyan-400" /> Pollution Source Attribution
                  </h3>
                  <button
                    onClick={() => setInternalTab('pollution_sources')}
                    className="text-xs text-slate-400 hover:text-white"
                  >
                    Deep Breakdown →
                  </button>
                </div>

                <div className="h-48 w-full my-2">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={MOCK_POLLUTION_SOURCES}
                        dataKey="percentage"
                        nameKey="category"
                        cx="50%"
                        cy="50%"
                        innerRadius={45}
                        outerRadius={75}
                        paddingAngle={4}
                      >
                        {MOCK_POLLUTION_SOURCES.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        content={({ active, payload }) => {
                          if (active && payload && payload.length) {
                            const data = payload[0].payload as (typeof MOCK_POLLUTION_SOURCES)[0];
                            return (
                              <div className="bg-slate-900 border border-slate-700 text-white p-2.5 rounded-xl text-xs space-y-0.5 font-mono shadow-xl">
                                <p className="font-bold" style={{ color: data.color }}>
                                  {data.category}: {data.percentage}%
                                </p>
                                <p className="text-[10px] text-slate-400 leading-snug">{data.details}</p>
                              </div>
                            );
                          }
                          return null;
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>

                <div className="space-y-1.5 pt-2 border-t border-slate-800">
                  {MOCK_POLLUTION_SOURCES.map((src) => (
                    <div key={src.category} className="flex items-center justify-between text-xs">
                      <div className="flex items-center gap-2">
                        <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: src.color }} />
                        <span className="text-slate-300">{src.category}</span>
                      </div>
                      <span className="font-bold font-mono text-white">{src.percentage}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI Interventions Dispatch Section */}
          <div className="p-6 sm:p-8 rounded-3xl bg-[#12192b] border border-slate-800/90 shadow-md space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-lg font-bold text-white font-mono flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-blue-400" /> AI Interventions Simulator & Decision Dispatch
                </h3>
                <p className="text-xs text-slate-400">
                  High-impact municipal actions modeled for maximum AQI reduction with minimum disruption.
                </p>
              </div>

              <button
                onClick={() => setInternalTab('ai_recommendations')}
                className="text-xs font-bold text-blue-400 hover:underline font-mono"
              >
                View Full Recommendation Engine →
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {interventions.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4 relative flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-md bg-blue-500/10 text-blue-400 text-[10px] font-bold uppercase font-mono">
                        {item.category} • Priority: {item.priority}
                      </span>
                      <span className="text-xs font-extrabold text-emerald-400 font-mono">
                        Predicted Impact: -{item.impactPercent}% AQI
                      </span>
                    </div>

                    <h4 className="font-bold text-sm text-white">{item.title}</h4>
                    <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                    <div className="text-[11px] text-slate-400 font-mono">
                      Cost: <strong>{item.costLevel}</strong> • Timeframe: <strong>{item.timeframe}</strong>
                    </div>

                    <button
                      onClick={() => handleApproveIntervention(item.id)}
                      className={`px-4 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                        item.status === 'recommended'
                          ? 'bg-blue-600 hover:bg-blue-500 text-white shadow-md'
                          : item.status === 'approved'
                          ? 'bg-amber-500 text-white'
                          : 'bg-emerald-600 text-white'
                      }`}
                    >
                      {item.status === 'recommended' && (
                        <>
                          <Send className="w-3 h-3" /> Approve & Dispatch
                        </>
                      )}
                      {item.status === 'approved' && (
                        <>
                          <Clock className="w-3 h-3" /> Dispatched
                        </>
                      )}
                      {item.status === 'in_progress' && (
                        <>
                          <Check className="w-3 h-3" /> Active In Field
                        </>
                      )}
                      {item.status === 'completed' && (
                        <>
                          <CheckCircle className="w-3 h-3" /> Complete
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
