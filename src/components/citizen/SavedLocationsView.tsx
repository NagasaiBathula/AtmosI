import React, { useState } from 'react';
import {
  Bookmark,
  Home,
  Briefcase,
  GraduationCap,
  Heart,
  Plus,
  MapPin,
  CheckCircle2,
  Trash2,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

interface SavedLocationsViewProps {
  currentCity: string;
  onSelectCity?: (city: string) => void;
}

export const SavedLocationsView: React.FC<SavedLocationsViewProps> = ({
  currentCity,
  onSelectCity,
}) => {
  const [savedPlaces, setSavedPlaces] = useState([
    { id: '1', title: 'Home Residence', type: 'Home', icon: Home, city: 'Hyderabad', area: 'Banjara Hills, Road No. 12', aqi: 158, color: 'text-cyan-400' },
    { id: '2', title: 'Corporate Office', type: 'Work', icon: Briefcase, city: 'Hyderabad', area: 'Hitec City Phase II', aqi: 172, color: 'text-blue-400' },
    { id: '3', title: 'University Campus', type: 'College', icon: GraduationCap, city: 'Hyderabad', area: 'Gachibowli Knowledge City', aqi: 162, color: 'text-amber-400' },
    { id: '4', title: 'Weekend Villa', type: 'Favorite', icon: Heart, city: 'Bengaluru', area: 'Indiranagar 100ft Road', aqi: 82, color: 'text-emerald-400' },
  ]);

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newArea, setNewArea] = useState('');
  const [newCity, setNewCity] = useState('Hyderabad');

  const handleAddLocation = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newArea) return;

    const newItem = {
      id: Date.now().toString(),
      title: newTitle,
      type: 'Favorite',
      icon: Heart,
      city: newCity,
      area: newArea,
      aqi: Math.floor(Math.random() * 80) + 90,
      color: 'text-purple-400',
    };

    setSavedPlaces([...savedPlaces, newItem]);
    setNewTitle('');
    setNewArea('');
    setShowAddModal(false);
  };

  const handleDelete = (id: string) => {
    setSavedPlaces(savedPlaces.filter((p) => p.id !== id));
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
              <Bookmark className="w-3 h-3" /> PERSONAL LOCATION HUB
            </span>
            <span className="text-xs text-slate-400">Quick Monitoring Shortcuts</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Saved Micro-Locations — {currentCity}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Switch your primary monitoring anchor between Home, Workplace, and College in one click.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 text-xs font-bold transition-all shadow-lg shadow-cyan-500/20 flex items-center gap-2 shrink-0"
        >
          <Plus className="w-4 h-4" /> Add Saved Location
        </button>
      </div>

      {/* Locations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {savedPlaces.map((place) => {
          const Icon = place.icon;
          const isCurrentActive = place.city === currentCity;
          return (
            <div
              key={place.id}
              className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4 hover:border-slate-700 transition-all group flex flex-col justify-between"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="p-3 rounded-2xl bg-slate-900 border border-slate-800">
                    <Icon className={`w-5 h-5 ${place.color}`} />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base flex items-center gap-2">
                      {place.title}
                      {isCurrentActive && (
                        <span className="text-[10px] bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 px-2 py-0.5 rounded font-mono font-bold">
                          ACTIVE
                        </span>
                      )}
                    </h3>
                    <p className="text-xs text-slate-400">{place.area}, {place.city}</p>
                  </div>
                </div>

                <div className="text-right space-y-1">
                  <div className="text-xl font-mono font-black text-white">{place.aqi} AQI</div>
                  <button
                    onClick={() => handleDelete(place.id)}
                    className="text-slate-500 hover:text-rose-400 transition-colors p-1"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
                <span className="text-xs text-slate-400 font-mono">IoT Node: Live Sensor</span>
                <button
                  onClick={() => onSelectCity && onSelectCity(place.city)}
                  className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-cyan-400 text-xs font-bold transition-all border border-slate-800 flex items-center gap-1.5"
                >
                  <span>Set Active Dashboard</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-fade-in">
          <div className="bg-[#0f172a] border border-slate-800 rounded-3xl max-w-md w-full p-6 space-y-4">
            <h3 className="text-lg font-bold text-white">Add New Location</h3>
            <form onSubmit={handleAddLocation} className="space-y-3 text-xs">
              <div>
                <label className="text-slate-300 font-semibold">Location Label</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grandma's House, Gym"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold">Area / Neighborhood</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Jubliee Hills, Road 36"
                  value={newArea}
                  onChange={(e) => setNewArea(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white"
                />
              </div>

              <div>
                <label className="text-slate-300 font-semibold">City</label>
                <select
                  value={newCity}
                  onChange={(e) => setNewCity(e.target.value)}
                  className="w-full mt-1 px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-white"
                >
                  <option value="Hyderabad">Hyderabad</option>
                  <option value="Bengaluru">Bengaluru</option>
                  <option value="New Delhi">New Delhi</option>
                  <option value="Mumbai">Mumbai</option>
                  <option value="Chennai">Chennai</option>
                </select>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-900 text-slate-400"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold"
                >
                  Save Location
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
