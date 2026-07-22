import React, { useState } from 'react';
import {
  Clock,
  Calendar,
  AlertTriangle,
  CheckCircle2,
  FileSpreadsheet,
  Wind,
  MapPin,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

export interface TimelineItem {
  id: string;
  timestamp: string;
  title: string;
  category: 'aqi' | 'forecast' | 'inspection' | 'alert' | 'report';
  status?: 'critical' | 'warning' | 'resolved' | 'pending' | 'info';
  location?: string;
  summary: string;
  aiInsight?: string;
}

interface UniversalTimelineProps {
  items?: TimelineItem[];
  title?: string;
  filterType?: 'all' | 'aqi' | 'forecast' | 'inspection' | 'alert' | 'report';
}

const DEFAULT_TIMELINE_ITEMS: TimelineItem[] = [
  {
    id: 't1',
    timestamp: '08:30 AM Today',
    title: 'Morning Temperature Inversion Traps PM2.5',
    category: 'aqi',
    status: 'critical',
    location: 'Cyberabad, Hyderabad',
    summary: 'Boundary layer compression reduced vertical ventilation by 40%, causing AQI spike to 245.',
    aiInsight: 'Expected dispersion by 14:00 as solar radiation breaks inversion thermal layer.',
  },
  {
    id: 't2',
    timestamp: '09:15 AM Today',
    title: 'Anand Vihar Anti-Smog Gun Authorization',
    category: 'inspection',
    status: 'resolved',
    location: 'Anand Vihar Industrial Zone',
    summary: 'Officer R. Sharma deployed 4 water cannon units to suppress construction dust.',
    aiInsight: 'Local particulate concentration reduced by 14% within 45 minutes.',
  },
  {
    id: 't3',
    timestamp: '11:00 AM Forecast',
    title: 'Wind Shift Dispersion Vector',
    category: 'forecast',
    status: 'info',
    location: 'Metropolitan Area',
    summary: 'Westerly winds increasing to 12 km/h will improve overall air dispersion.',
    aiInsight: 'AQI forecast to improve from 245 to 160 by late evening.',
  },
  {
    id: 't4',
    timestamp: '01:00 PM Today',
    title: 'Citizen Community Pollution Report Verified',
    category: 'report',
    status: 'warning',
    location: 'Begumpet Sector 4',
    summary: 'Illegal waste burning incident reported by resident verified via satellite hotspot imagery.',
    aiInsight: 'Field enforcement team dispatched with estimated arrival time in 20 mins.',
  },
];

export const UniversalTimeline: React.FC<UniversalTimelineProps> = ({
  items = DEFAULT_TIMELINE_ITEMS,
  title = 'AtmosIQ Universal Timeline Feed',
  filterType = 'all',
}) => {
  const [selectedFilter, setSelectedFilter] = useState<string>(filterType);

  const filteredItems = items.filter(
    (item) => selectedFilter === 'all' || item.category === selectedFilter
  );

  const getStatusBadge = (status?: string) => {
    switch (status) {
      case 'critical':
        return 'bg-rose-500/10 text-rose-500 border-rose-500/20';
      case 'warning':
        return 'bg-amber-500/10 text-amber-500 border-amber-500/20';
      case 'resolved':
        return 'bg-emerald-500/10 text-emerald-500 border-emerald-500/20';
      default:
        return 'bg-cyan-500/10 text-cyan-500 border-cyan-500/20';
    }
  };

  return (
    <div className="p-5 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="font-bold text-slate-900 dark:text-white text-sm flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-500" />
            {title}
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Chronological log of air quality events, tasks, warnings, and AI forecasts
          </p>
        </div>

        {/* Filter Badges */}
        <div className="flex items-center gap-1 overflow-x-auto text-xs no-scrollbar">
          {['all', 'aqi', 'forecast', 'inspection', 'alert', 'report'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              className={`px-2.5 py-1 rounded-lg text-[10px] font-bold uppercase transition-all ${
                selectedFilter === cat
                  ? 'bg-cyan-500 text-slate-950 font-bold'
                  : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 hover:text-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Timeline Stream */}
      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200 dark:before:bg-slate-800">
        {filteredItems.map((item) => (
          <div key={item.id} className="relative group">
            {/* Dot Indicator */}
            <div className="absolute -left-6 top-1 w-3 h-3 rounded-full bg-cyan-500 ring-4 ring-white dark:ring-[#12192b] group-hover:scale-125 transition-transform" />

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800/80 space-y-2 hover:border-cyan-500/40 transition-colors">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 font-bold">
                    {item.timestamp}
                  </span>
                  {item.location && (
                    <span className="text-[11px] text-slate-400 flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-slate-500" />
                      {item.location}
                    </span>
                  )}
                </div>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${getStatusBadge(item.status)}`}>
                  {item.category.toUpperCase()} • {item.status || 'LOGGED'}
                </span>
              </div>

              <h4 className="font-bold text-slate-900 dark:text-white text-xs sm:text-sm">
                {item.title}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                {item.summary}
              </p>

              {item.aiInsight && (
                <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-700 dark:text-cyan-300 flex items-start gap-2">
                  <Sparkles className="w-4 h-4 text-cyan-500 flex-shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-[10px] uppercase block tracking-wider text-cyan-500">
                      AI Synthesis:
                    </span>
                    {item.aiInsight}
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
