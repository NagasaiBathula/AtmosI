import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  Sparkles,
  Command,
  MapPin,
  Building,
  AlertTriangle,
  FileText,
  Hospital,
  School,
  Trees,
  Sun,
  Moon,
  Globe,
  ArrowRight,
  Clock,
  X,
  Zap,
  CheckCircle2,
  SlidersHorizontal,
  Flame,
} from 'lucide-react';
import { UserRole } from '../../types';
import { CITIES_DATA, MOCK_HOTSPOTS } from '../../data/mockData';
import { usePersonalization, Language } from '../../context/PersonalizationContext';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateTab: (tab: string) => void;
  onSelectRole: (role: UserRole) => void;
  onSelectCity: (city: string) => void;
  onOpenAiCopilotWithQuery?: (query: string) => void;
  onToggleDarkMode: () => void;
  darkMode: boolean;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  isOpen,
  onClose,
  onNavigateTab,
  onSelectRole,
  onSelectCity,
  onOpenAiCopilotWithQuery,
  onToggleDarkMode,
  darkMode,
}) => {
  const { personalization, addRecentSearch, setLanguage } = usePersonalization();
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<'all' | 'ai' | 'navigation' | 'locations' | 'actions'>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50);
    } else {
      setQuery('');
    }
  }, [isOpen]);

  // Global hotkey Ctrl+K / Cmd+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Trigger open via parent or custom event
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleExecuteAiCommand = (aiPrompt: string) => {
    addRecentSearch(aiPrompt);
    onClose();
    if (onOpenAiCopilotWithQuery) {
      onOpenAiCopilotWithQuery(aiPrompt);
    }
  };

  const handleCitySelect = (city: string) => {
    addRecentSearch(`City: ${city}`);
    onSelectCity(city);
    onClose();
  };

  const handleNav = (tab: string) => {
    addRecentSearch(`Nav: ${tab}`);
    onNavigateTab(tab);
    onClose();
  };

  const aiPrompts = [
    { title: 'Why is AQI increasing today in ' + personalization.favoriteCity + '?', type: 'ai' },
    { title: 'Is it safe for children to play outside right now?', type: 'ai' },
    { title: 'Show tomorrow\'s air quality hotspots forecast.', type: 'ai' },
    { title: 'Generate today\'s executive air summary.', type: 'ai' },
    { title: 'What intervention has the highest AQI reduction impact?', type: 'ai' },
  ];

  const languages: { code: Language; name: string }[] = [
    { code: 'en', name: 'English' },
    { code: 'hi', name: 'हिन्दी (Hindi)' },
    { code: 'te', name: 'తెలుగు (Telugu)' },
    { code: 'ta', name: 'தமிழ் (Tamil)' },
    { code: 'mr', name: 'मराठी (Marathi)' },
    { code: 'bn', name: 'বাংলা (Bengali)' },
    { code: 'es', name: 'Español' },
    { code: 'fr', name: 'Français' },
  ];

  const filteredCities = CITIES_DATA.filter((c) =>
    c.name.toLowerCase().includes(query.toLowerCase()) || c.state.toLowerCase().includes(query.toLowerCase())
  );

  const filteredHotspots = MOCK_HOTSPOTS.filter((h) =>
    h.zoneName.toLowerCase().includes(query.toLowerCase()) || h.city.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        
        {/* Search Header */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center gap-3 bg-slate-50/50 dark:bg-slate-900/50">
          <Search className="w-5 h-5 text-cyan-500 flex-shrink-0" />
          <input
            ref={inputRef}
            type="text"
            placeholder="Search cities, hotspots, commands, reports, or ask AI... (Press Ctrl+K)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-transparent text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none font-sans"
          />
          {query ? (
            <button
              onClick={() => setQuery('')}
              className="p-1 rounded-full text-slate-400 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          ) : (
            <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono text-slate-400 px-2 py-1 rounded bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <Command className="w-3 h-3" />
              <span>K</span>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="px-4 py-2 border-b border-slate-100 dark:border-slate-800/80 flex items-center gap-2 overflow-x-auto no-scrollbar text-xs">
          {[
            { id: 'all', label: 'All Results' },
            { id: 'ai', label: '✨ AI Commands' },
            { id: 'navigation', label: '🚀 Navigation' },
            { id: 'locations', label: '📍 Cities & Hotspots' },
            { id: 'actions', label: '⚙️ Quick Actions' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveCategory(tab.id as any)}
              className={`px-3 py-1 rounded-full text-[11px] font-semibold transition-colors ${
                activeCategory === tab.id
                  ? 'bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 border border-cyan-500/30'
                  : 'text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Command Body List */}
        <div className="p-4 overflow-y-auto space-y-5 flex-1 divide-y divide-slate-100 dark:divide-slate-800/60">
          
          {/* Recent Searches */}
          {!query && personalization.recentSearches.length > 0 && activeCategory === 'all' && (
            <div className="pb-3">
              <div className="flex items-center gap-2 text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                <Clock className="w-3 h-3" />
                <span>Recent Searches</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {personalization.recentSearches.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => {
                      if (s.startsWith('City: ')) {
                        handleCitySelect(s.replace('City: ', ''));
                      } else {
                        handleExecuteAiCommand(s);
                      }
                    }}
                    className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 text-[11px] text-slate-600 dark:text-slate-300 hover:border-cyan-500 border border-slate-200 dark:border-slate-700/60 flex items-center gap-1.5 transition-colors"
                  >
                    <span>{s}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* AI Prompts Section */}
          {(activeCategory === 'all' || activeCategory === 'ai') && (
            <div className="pt-3 first:pt-0">
              <div className="flex items-center justify-between text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                <div className="flex items-center gap-1.5 text-cyan-500">
                  <Sparkles className="w-3 h-3" />
                  <span>AI Copilot Commands</span>
                </div>
                <span className="text-[9px]">Google Gemini 2.5</span>
              </div>
              <div className="space-y-1">
                {aiPrompts
                  .filter((p) => p.title.toLowerCase().includes(query.toLowerCase()))
                  .map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleExecuteAiCommand(item.title)}
                      className="w-full flex items-center justify-between p-2.5 rounded-xl hover:bg-cyan-500/10 dark:hover:bg-slate-800 text-left text-xs transition-all group"
                    >
                      <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200 group-hover:text-cyan-500">
                        <Zap className="w-3.5 h-3.5 text-cyan-500" />
                        <span>"{item.title}"</span>
                      </div>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </button>
                  ))}
              </div>
            </div>
          )}

          {/* Navigation Section */}
          {(activeCategory === 'all' || activeCategory === 'navigation') && (
            <div className="pt-3">
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Portal Navigation
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                {[
                  { id: 'portal', label: 'Citizen Air Portal', desc: 'Personal health & local forecasts' },
                  { id: 'map', label: 'Live GIS Pollution Map', desc: 'Heatmap & real-time sensors' },
                  { id: 'landing', label: 'Public Landing Hub', desc: 'Overview & city stats' },
                ].map((item) => (
                  <button
                    key={item.id}
                    onClick={() => handleNav(item.id)}
                    className="flex items-start gap-2.5 p-2.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-left transition-colors border border-transparent hover:border-slate-200 dark:hover:border-slate-700"
                  >
                    <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500 font-bold text-xs mt-0.5">
                      <ArrowRight className="w-3.5 h-3.5" />
                    </div>
                    <div>
                      <div className="font-semibold text-xs text-slate-900 dark:text-white">{item.label}</div>
                      <div className="text-[10px] text-slate-400">{item.desc}</div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Cities & Hotspots Section */}
          {(activeCategory === 'all' || activeCategory === 'locations') && (
            <div className="pt-3">
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Monitored Cities & Critical Hotspots
              </div>
              <div className="space-y-1">
                {filteredCities.map((city) => (
                  <button
                    key={city.name}
                    onClick={() => handleCitySelect(city.name)}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-cyan-500" />
                      <span className="font-bold text-slate-800 dark:text-slate-200">{city.name}</span>
                      <span className="text-[10px] text-slate-400">({city.state})</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-500">
                      AQI {city.currentAqi}
                    </span>
                  </button>
                ))}

                {filteredHotspots.map((hotspot) => (
                  <button
                    key={hotspot.id}
                    onClick={() => {
                      handleCitySelect(hotspot.city);
                      handleNav('map');
                    }}
                    className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-rose-500/10 text-xs transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <Flame className="w-3.5 h-3.5 text-rose-500" />
                      <span className="font-semibold text-slate-800 dark:text-slate-200">{hotspot.zoneName}</span>
                      <span className="text-[10px] text-slate-400">• {hotspot.city}</span>
                    </div>
                    <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-rose-500/10 text-rose-500">
                      {hotspot.riskLevel} Risk (AQI {hotspot.currentAqi})
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Quick Actions & Role Switches */}
          {(activeCategory === 'all' || activeCategory === 'actions') && (
            <div className="pt-3">
              <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider mb-2">
                Quick Preferences & Actions
              </div>
              <div className="space-y-1">
                <button
                  onClick={onToggleDarkMode}
                  className="w-full flex items-center justify-between p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-xs transition-colors"
                >
                  <div className="flex items-center gap-2 text-slate-800 dark:text-slate-200">
                    {darkMode ? <Sun className="w-3.5 h-3.5 text-amber-400" /> : <Moon className="w-3.5 h-3.5 text-slate-600" />}
                    <span>Toggle Visual Theme ({darkMode ? 'Light Mode' : 'Dark Mode'})</span>
                  </div>
                  <span className="text-[10px] text-slate-400">Appearance</span>
                </button>

                <div className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800/40 space-y-1">
                  <div className="text-[10px] font-semibold text-slate-400 flex items-center gap-1 mb-1">
                    <Globe className="w-3 h-3 text-cyan-500" />
                    <span>Language Selection</span>
                  </div>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-1">
                    {languages.map((l) => (
                      <button
                        key={l.code}
                        onClick={() => {
                          setLanguage(l.code);
                          onClose();
                        }}
                        className={`px-2 py-1 rounded text-[10px] font-medium transition-colors ${
                          personalization.language === l.code
                            ? 'bg-cyan-500 text-slate-950 font-bold'
                            : 'hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {l.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Footer Shortcut Helper */}
        <div className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center justify-between text-[10px] text-slate-400 font-mono">
          <div className="flex items-center gap-3">
            <span>↑↓ Navigate</span>
            <span>↵ Select</span>
            <span>ESC Close</span>
          </div>
          <div className="flex items-center gap-1 text-cyan-500">
            <Sparkles className="w-3 h-3" />
            <span>AtmosIQ Shared AI Intelligence Layer</span>
          </div>
        </div>

      </div>
    </div>
  );
};
