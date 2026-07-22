import React, { useState } from 'react';
import {
  User,
  ShieldCheck,
  Mail,
  Phone,
  MapPin,
  Heart,
  Globe,
  Sliders,
  CheckCircle2,
  Lock,
  Bookmark,
  Sparkles,
  Save,
} from 'lucide-react';

interface ProfileViewProps {
  currentCity: string;
  onCityChange?: (city: string) => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ currentCity, onCityChange }) => {
  const [fullName, setFullName] = useState('Dr. Sunita Rao');
  const [email, setEmail] = useState('sunita.rao@citizen.gov.in');
  const [phone, setPhone] = useState('+91 98765 43210');
  const [selectedCity, setSelectedCity] = useState(currentCity);
  const [language, setLanguage] = useState('English');
  const [healthFlags, setHealthFlags] = useState<string[]>([
    'Asthma / Respiratory Sensitivity',
    'Senior Citizen in Household',
  ]);
  const [savedSuccess, setSavedSuccess] = useState(false);

  const toggleHealthFlag = (flag: string) => {
    if (healthFlags.includes(flag)) {
      setHealthFlags(healthFlags.filter((f) => f !== flag));
    } else {
      setHealthFlags([...healthFlags, flag]);
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    if (onCityChange) onCityChange(selectedCity);
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-cyan-500 via-blue-600 to-indigo-600 flex items-center justify-center text-white font-black text-xl shadow-xl shadow-cyan-500/20 shrink-0">
            SR
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center gap-1">
                <ShieldCheck className="w-3 h-3" /> VERIFIED CITIZEN RESIDENT
              </span>
            </div>
            <h2 className="text-2xl font-black text-white mt-1">{fullName}</h2>
            <p className="text-xs text-slate-300">
              Primary Residence: <strong className="text-cyan-400">{selectedCity}</strong>
            </p>
          </div>
        </div>

        {savedSuccess && (
          <div className="px-4 py-2 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 text-xs font-bold flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4" /> Profile Updated!
          </div>
        )}
      </div>

      {/* Main Profile Settings Form */}
      <form onSubmit={handleSaveProfile} className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Personal Info Details (7 Cols) */}
        <div className="lg:col-span-7 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
          <h3 className="text-sm font-bold text-slate-200 pb-2 border-b border-slate-800">
            Personal Contact & Location Credentials
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 font-semibold block mb-1">Full Legal Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>
            </div>

            <div>
              <label className="text-slate-400 font-semibold block mb-1">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-slate-400 font-semibold block mb-1">Mobile Phone</label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <input
                    type="text"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-slate-400 font-semibold block mb-1">Primary Home City</label>
                <div className="relative">
                  <MapPin className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                  <select
                    value={selectedCity}
                    onChange={(e) => setSelectedCity(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                  >
                    <option value="Hyderabad">Hyderabad</option>
                    <option value="Bengaluru">Bengaluru</option>
                    <option value="New Delhi">New Delhi</option>
                    <option value="Mumbai">Mumbai</option>
                    <option value="Chennai">Chennai</option>
                  </select>
                </div>
              </div>
            </div>

            <div>
              <label className="text-slate-400 font-semibold block mb-1">Preferred Portal Language</label>
              <div className="relative">
                <Globe className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value)}
                  className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:ring-2 focus:ring-cyan-500 outline-none"
                >
                  <option value="English">English</option>
                  <option value="Hindi">Hindi (हिंदी)</option>
                  <option value="Telugu">Telugu (తెలుగు)</option>
                  <option value="Tamil">Tamil (தமிழ்)</option>
                  <option value="Bengali">Bengali (বাংলা)</option>
                </select>
              </div>
            </div>
          </div>
        </div>

        {/* Health Sensitivity Preferences (5 Cols) */}
        <div className="lg:col-span-5 bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-slate-200 pb-2 border-b border-slate-800 flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-400" /> Respiratory Health Flags
            </h3>
            <p className="text-xs text-slate-400 mt-2">
              Select flags to customize AI mask and travel recommendations for your household.
            </p>

            <div className="space-y-2 pt-3 text-xs">
              {[
                'Asthma / Respiratory Sensitivity',
                'Senior Citizen in Household',
                'Infant / Young Children',
                'Outdoor Athlete / Cyclist',
                'Highway Commuter',
              ].map((flag) => {
                const isChecked = healthFlags.includes(flag);
                return (
                  <div
                    key={flag}
                    onClick={() => toggleHealthFlag(flag)}
                    className={`p-3 rounded-2xl border flex items-center justify-between cursor-pointer transition-all ${
                      isChecked
                        ? 'bg-blue-600/20 border-blue-500 text-white font-bold'
                        : 'bg-slate-900 border-slate-800 text-slate-400'
                    }`}
                  >
                    <span>{flag}</span>
                    {isChecked && <CheckCircle2 className="w-4 h-4 text-cyan-400" />}
                  </div>
                );
              })}
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-2 mt-4"
          >
            <Save className="w-4 h-4" /> Save Profile Preferences
          </button>
        </div>
      </form>
    </div>
  );
};
