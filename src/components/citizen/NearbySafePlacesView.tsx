import React, { useState } from 'react';
import {
  Trees,
  Hospital,
  School,
  Building2,
  MapPin,
  Compass,
  Navigation,
  Bookmark,
  BookmarkCheck,
  Filter,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';

interface NearbySafePlacesViewProps {
  currentCity: string;
}

export const NearbySafePlacesView: React.FC<NearbySafePlacesViewProps> = ({ currentCity }) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [aqiFilter, setAqiFilter] = useState<'all' | 'good' | 'moderate'>('all');
  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>(['1', '3']);

  const places = [
    {
      id: '1',
      name: 'Kotla Vijayabhaskara Reddy Botanical Garden',
      category: 'parks',
      categoryLabel: 'Park & Green Belt',
      icon: Trees,
      distance: '1.2 km',
      aqi: 88,
      status: 'Good Air Zone',
      features: ['HEPA Oxygen Trees', 'Filtered Jogging Track', 'Children Playground'],
    },
    {
      id: '2',
      name: 'Central Mall Clean Air Indoor Courtyard',
      category: 'indoor',
      categoryLabel: 'Indoor Safe Public Space',
      icon: Building2,
      distance: '2.1 km',
      aqi: 65,
      status: 'HEPA Air Conditioned',
      features: ['HVAC Medical Grade Filters', 'Free Seating', 'Wi-Fi Hub'],
    },
    {
      id: '3',
      name: 'Continental Hospitals Emergency Care',
      category: 'hospitals',
      categoryLabel: 'Hospital & Emergency Oxygen',
      icon: Hospital,
      distance: '1.5 km',
      aqi: 72,
      status: 'Oxygen Ready',
      features: ['24/7 Pulmonary ICU', 'Clean Air Waiting Rooms'],
    },
    {
      id: '4',
      name: 'Oakridge International Clean Air Campus',
      category: 'schools',
      categoryLabel: 'School Zone',
      icon: School,
      distance: '900 m',
      aqi: 94,
      status: 'Filtered Indoor Play Area',
      features: ['Real-time Node Monitors', 'Controlled Ventilation'],
    },
    {
      id: '5',
      name: 'KBR National Park Bio-Reserve',
      category: 'parks',
      categoryLabel: 'National Park',
      icon: Trees,
      distance: '3.4 km',
      aqi: 92,
      status: 'Natural Clean Air Buffer',
      features: ['500+ Acres Forest Canopy', 'Walking Trail'],
    },
  ];

  const toggleBookmark = (id: string) => {
    if (bookmarkedIds.includes(id)) {
      setBookmarkedIds(bookmarkedIds.filter((b) => b !== id));
    } else {
      setBookmarkedIds([...bookmarkedIds, id]);
    }
  };

  const filteredPlaces = places.filter((p) => {
    if (selectedCategory !== 'all' && p.category !== selectedCategory) return false;
    if (aqiFilter === 'good' && p.aqi >= 100) return false;
    if (aqiFilter === 'moderate' && p.aqi > 150) return false;
    return true;
  });

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
              <Trees className="w-3 h-3" /> CLEAN AIR REFUGE LOCATOR
            </span>
            <span className="text-xs text-slate-400">Micro-climate filter active</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Nearby Clean Air Safe Spaces — {currentCity}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Discover oxygen-rich botanical parks, HEPA-filtered indoor public shelters, and hospitals near you.
          </p>
        </div>

        {/* Filter Controls */}
        <div className="flex items-center gap-2 bg-slate-900/90 border border-slate-800 rounded-2xl p-1.5 shrink-0">
          <Filter className="w-4 h-4 text-slate-400 ml-2" />
          <button
            onClick={() => setAqiFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              aqiFilter === 'all' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            All AQI
          </button>
          <button
            onClick={() => setAqiFilter('good')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              aqiFilter === 'good' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            AQI &lt; 100
          </button>
        </div>
      </div>

      {/* Category Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {[
          { id: 'all', label: 'All Safe Places' },
          { id: 'parks', label: 'Parks & Green Belts' },
          { id: 'indoor', label: 'Indoor Safe Malls & Libraries' },
          { id: 'hospitals', label: 'Hospitals & Oxygen Hubs' },
          { id: 'schools', label: 'Schools & Daycares' },
        ].map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat.id)}
            className={`px-4 py-2 rounded-2xl border text-xs font-bold shrink-0 transition-all ${
              selectedCategory === cat.id
                ? 'bg-blue-600 text-white border-blue-500 shadow-lg shadow-blue-600/30'
                : 'bg-[#12192b] border-slate-800 text-slate-400 hover:text-white'
            }`}
          >
            {cat.label}
          </button>
        ))}
      </div>

      {/* Dual Layout: Cards List + Interactive Map Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* List of Cards (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          {filteredPlaces.map((place) => {
            const Icon = place.icon;
            const isBookmarked = bookmarkedIds.includes(place.id);
            return (
              <div
                key={place.id}
                className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-5 shadow-xl space-y-3 hover:border-slate-700 transition-all group"
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800 text-cyan-400 group-hover:scale-105 transition-transform">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm">{place.name}</h3>
                      <p className="text-[11px] text-slate-400 font-medium">
                        {place.categoryLabel} • <span className="text-cyan-400 font-bold">{place.distance} away</span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                      {place.aqi} AQI
                    </span>
                    <button
                      onClick={() => toggleBookmark(place.id)}
                      className="p-2 rounded-xl bg-slate-900 text-slate-400 hover:text-white transition-colors"
                    >
                      {isBookmarked ? (
                        <BookmarkCheck className="w-4 h-4 text-cyan-400" />
                      ) : (
                        <Bookmark className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Features Badges */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {place.features.map((feat, fidx) => (
                    <span
                      key={fidx}
                      className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 text-[10px] text-slate-300 font-medium flex items-center gap-1"
                    >
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                      {feat}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Map Preview Graphic (5 Cols) */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col justify-between space-y-4 min-h-[400px] relative overflow-hidden">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">Refuge Spatial Map</h3>
            <span className="text-xs text-slate-400 font-mono">GPS Radar Active</span>
          </div>

          <div className="flex-1 rounded-2xl bg-slate-950/90 border border-slate-800/80 relative overflow-hidden flex items-center justify-center p-4">
            <div className="absolute inset-0 bg-[radial-gradient(#1e293b_1px,transparent_1px)] [background-size:16px_16px] opacity-40" />

            {/* Simulated Safe Place Pins */}
            <div className="absolute top-12 left-16 flex items-center gap-1">
              <span className="w-4 h-4 rounded-full bg-emerald-500 animate-ping absolute" />
              <span className="w-4 h-4 rounded-full bg-emerald-500 relative flex items-center justify-center text-[9px] text-slate-950 font-black">
                88
              </span>
            </div>

            <div className="absolute top-28 right-20 flex items-center gap-1">
              <span className="w-4 h-4 rounded-full bg-emerald-500 animate-ping absolute" />
              <span className="w-4 h-4 rounded-full bg-emerald-500 relative flex items-center justify-center text-[9px] text-slate-950 font-black">
                65
              </span>
            </div>

            <div className="absolute bottom-16 left-24 flex items-center gap-1">
              <span className="w-4 h-4 rounded-full bg-emerald-500 animate-ping absolute" />
              <span className="w-4 h-4 rounded-full bg-emerald-500 relative flex items-center justify-center text-[9px] text-slate-950 font-black">
                72
              </span>
            </div>

            <div className="z-10 bg-slate-900/90 border border-slate-800 px-3 py-1.5 rounded-xl text-center">
              <p className="text-xs text-slate-300 font-bold">5 Safe Refuges Near You</p>
              <p className="text-[10px] text-slate-500 font-mono">Average AQI: 78 (Satisfactory)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
