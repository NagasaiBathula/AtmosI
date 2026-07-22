import React, { useState } from 'react';
import {
  MapPin,
  Wind,
  Droplets,
  Sun,
  Shield,
  Heart,
  Trees,
  Building2,
  Hospital,
  School,
  AlertTriangle,
  Share2,
  Bookmark,
  BookmarkCheck,
  Compass,
  Navigation,
  Sparkles,
  Check,
} from 'lucide-react';
import { CITIES_DATA } from '../../data/mockData';
import { getAQIColor, getAQILevel } from '../../lib/utils';

interface MyAreaViewProps {
  currentCity: string;
  onOpenReportModal?: () => void;
}

export const MyAreaView: React.FC<MyAreaViewProps> = ({
  currentCity,
  onOpenReportModal,
}) => {
  const cityData = CITIES_DATA.find((c) => c.name === currentCity) || CITIES_DATA[3];
  const aqi = cityData.name === 'Hyderabad' ? 162 : cityData.currentAqi;
  const level = getAQILevel(aqi);
  const aqiColor = getAQIColor(aqi);

  const [isSaved, setIsSaved] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const handleShare = () => {
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2500);
  };

  const pollutionSources = [
    { name: 'Outer Ring Road Construction Phase II', distance: '1.2 km', type: 'Construction Dust', severity: 'High' },
    { name: 'Cyber Towers Traffic Junction', distance: '800 m', type: 'Vehicular Exhaust', severity: 'High' },
    { name: 'Industrial Batching Plant Stack', distance: '3.4 km', type: 'PM10 / Particulates', severity: 'Medium' },
  ];

  const greenZones = [
    { name: 'Kotla Vijayabhaskara Reddy Botanical Garden', distance: '1.5 km', aqi: 88, status: 'Satisfactory' },
    { name: 'KBR National Park Green Belt', distance: '3.2 km', aqi: 92, status: 'Satisfactory' },
    { name: 'Bio-Diversity Park Gachibowli', distance: '2.1 km', aqi: 95, status: 'Satisfactory' },
  ];

  const hospitals = [
    { name: 'Continental Hospitals Gachibowli', distance: '1.1 km', beds: 24, oxygenReady: true },
    { name: 'CARE Hospitals Hitec City', distance: '2.8 km', beds: 18, oxygenReady: true },
    { name: 'AIG Hospitals Gachibowli', distance: '3.5 km', beds: 42, oxygenReady: true },
  ];

  const schools = [
    { name: 'Oakridge International School', distance: '900 m', outdoorActivityAllowed: false },
    { name: 'The Gaudium School Campus', distance: '1.8 km', outdoorActivityAllowed: false },
    { name: 'Meridian School Madhapur', distance: '2.4 km', outdoorActivityAllowed: false },
  ];

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Header Banner */}
      <div className="bg-gradient-to-r from-blue-900/60 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
              <Navigation className="w-3 h-3 animate-pulse" /> GPS DETECTED LOCATION
            </span>
            <span className="text-xs text-slate-400">Micro-District Monitoring</span>
          </div>
          <h2 className="text-2xl font-black text-white flex items-center gap-2">
            <MapPin className="w-6 h-6 text-cyan-400" />
            Gachibowli Financial District, {currentCity}
          </h2>
          <p className="text-xs text-slate-300">
            Nearest Municipal IoT Sensor: <strong className="text-white font-mono">NODE-HYD-842</strong> (220 meters away)
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsSaved(!isSaved)}
            className={`px-4 py-2.5 rounded-xl border text-xs font-bold transition-all flex items-center gap-2 ${
              isSaved
                ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/40'
                : 'bg-slate-900 text-slate-300 border-slate-800 hover:bg-slate-800'
            }`}
          >
            {isSaved ? <BookmarkCheck className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
            {isSaved ? 'Saved Location' : 'Save Location'}
          </button>

          <button
            onClick={handleShare}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2"
          >
            {shareCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4" />}
            {shareCopied ? 'Link Copied!' : 'Share Status'}
          </button>
        </div>
      </div>

      {/* Main Environmental Status Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left AQI Card (5 Cols) */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">Current Localized AQI</h3>
            <span className={`px-2.5 py-1 rounded-full text-xs font-bold ${aqiColor.badgeBg}`}>
              {level}
            </span>
          </div>

          <div className="text-center space-y-2 py-2">
            <div className="text-6xl font-black text-white font-mono tracking-tight">
              {aqi}
            </div>
            <p className="text-xs text-slate-400">
              Primary Pollutant: <strong className="text-amber-400 font-mono">PM2.5 (82.4 µg/m³)</strong>
            </p>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 space-y-2 text-xs">
            <div className="flex justify-between text-slate-400">
              <span>PM10: <strong className="text-white font-mono">134 µg/m³</strong></span>
              <span>NO2: <strong className="text-white font-mono">38 ppb</strong></span>
            </div>
            <div className="flex justify-between text-slate-400">
              <span>CO: <strong className="text-white font-mono">0.8 ppm</strong></span>
              <span>SO2: <strong className="text-white font-mono">12 ppb</strong></span>
            </div>
          </div>
        </div>

        {/* Right Atmospheric Parameters (7 Cols) */}
        <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-5 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200">Micro-Climate Parameters</h3>
            <span className="text-xs text-slate-400 font-mono">Live Doppler Radar</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1">
              <Sun className="w-5 h-5 text-amber-400 mx-auto" />
              <div className="text-lg font-bold text-white font-mono">32°C</div>
              <div className="text-[11px] text-slate-400">Temperature</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1">
              <Droplets className="w-5 h-5 text-blue-400 mx-auto" />
              <div className="text-lg font-bold text-white font-mono">42%</div>
              <div className="text-[11px] text-slate-400">Humidity</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1">
              <Wind className="w-5 h-5 text-cyan-400 mx-auto" />
              <div className="text-lg font-bold text-white font-mono">12 km/h</div>
              <div className="text-[11px] text-slate-400">Wind Direction NE</div>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-center space-y-1">
              <Compass className="w-5 h-5 text-purple-400 mx-auto" />
              <div className="text-lg font-bold text-white font-mono">UV 5</div>
              <div className="text-[11px] text-slate-400">Moderate Index</div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-300 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 shrink-0" />
              <span>AI Atmospheric Advisory: Air flow dispersion improves after 4:00 PM.</span>
            </div>
            <button
              onClick={onOpenReportModal}
              className="text-xs font-bold underline hover:text-white shrink-0 ml-2"
            >
              Report Local Issue
            </button>
          </div>
        </div>
      </div>

      {/* Grid Row: Pollution Sources & Green Zones */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Pollution Sources */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-rose-400" /> Nearest Emission Hotspots
            </h3>
            <span className="text-xs text-slate-400">Within 5 km Radius</span>
          </div>

          <div className="space-y-3">
            {pollutionSources.map((src, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{src.name}</h4>
                  <p className="text-[11px] text-slate-400">{src.type} • {src.distance}</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-rose-500/10 text-rose-400 border border-rose-500/20">
                  {src.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Green Zones */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Trees className="w-4 h-4 text-emerald-400" /> Clean Air Green Zones
            </h3>
            <span className="text-xs text-slate-400">Lower PM Concentrations</span>
          </div>

          <div className="space-y-3">
            {greenZones.map((gz, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{gz.name}</h4>
                  <p className="text-[11px] text-slate-400">{gz.distance} away</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  {gz.aqi} AQI
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Grid Row: Hospitals & Schools Safety */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Nearby Hospitals */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Hospital className="w-4 h-4 text-blue-400" /> Emergency Oxygen & Hospitals
            </h3>
            <span className="text-xs text-slate-400">24/7 Preparedness</span>
          </div>

          <div className="space-y-3">
            {hospitals.map((h, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{h.name}</h4>
                  <p className="text-[11px] text-slate-400">{h.distance} • {h.beds} ICU beds available</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
                  Oxygen Ready
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Nearby Schools */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <School className="w-4 h-4 text-amber-400" /> Schools & Children Care Safety
            </h3>
            <span className="text-xs text-slate-400">Outdoor Protocol</span>
          </div>

          <div className="space-y-3">
            {schools.map((s, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-900/90 border border-slate-800 flex items-center justify-between">
                <div>
                  <h4 className="text-xs font-bold text-white">{s.name}</h4>
                  <p className="text-[11px] text-slate-400">{s.distance} away</p>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-mono font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
                  Indoor Play Advised
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
