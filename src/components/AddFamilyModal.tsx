import React, { useState } from 'react';
import { Users, X, Heart, ShieldAlert, Check } from 'lucide-react';

interface AddFamilyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AddFamilyModal: React.FC<AddFamilyModalProps> = ({ isOpen, onClose }) => {
  const [name, setName] = useState('');
  const [relation, setRelation] = useState('Child');
  const [hasAsthma, setHasAsthma] = useState(false);
  const [saved, setSaved] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => {
      setSaved(false);
      setName('');
      onClose();
    }, 1200);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-[#12192b] dark:bg-[#12192b] light:bg-white text-white dark:text-white light:text-slate-900 border border-slate-800 dark:border-slate-800 light:border-slate-200 rounded-3xl max-w-md w-full p-6 shadow-2xl relative space-y-5">
        <div className="flex items-center justify-between pb-2 border-b border-slate-800 dark:border-slate-800 light:border-slate-200">
          <div className="flex items-center gap-2.5">
            <div className="p-2.5 rounded-2xl bg-blue-600/20 text-blue-400">
              <Users className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-base font-sans">Protect Your Family</h3>
              <p className="text-xs text-slate-400">Set up custom AQI alerts for loved ones</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1.5 rounded-xl text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        {saved ? (
          <div className="py-8 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
              <Check className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-base text-emerald-400">Family Protection Activated!</h4>
            <p className="text-xs text-slate-300">
              Personalized health alerts will now be dispatched when local AQI exceeds safety thresholds.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div>
              <label className="block text-slate-300 dark:text-slate-300 light:text-slate-700 font-semibold mb-1">
                Family Member Name
              </label>
              <input
                type="text"
                required
                placeholder="e.g. Maya, Grandpa Rakesh"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-white dark:text-white light:text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-slate-300 dark:text-slate-300 light:text-slate-700 font-semibold mb-1">
                  Relationship
                </label>
                <select
                  value={relation}
                  onChange={(e) => setRelation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-white dark:text-white light:text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none"
                >
                  <option value="Child">Child (0-12 yrs)</option>
                  <option value="Parent">Parent / Senior (60+ yrs)</option>
                  <option value="Spouse">Spouse / Partner</option>
                  <option value="Sibling">Sibling / Other</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 dark:text-slate-300 light:text-slate-700 font-semibold mb-1">
                  Alert Trigger AQI
                </label>
                <select className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 dark:bg-slate-900 light:bg-slate-100 border border-slate-800 dark:border-slate-800 light:border-slate-300 text-white dark:text-white light:text-slate-900 focus:ring-2 focus:ring-blue-500 outline-none">
                  <option value="100">AQI &gt; 100 (Sensitive)</option>
                  <option value="150" selected>
                    AQI &gt; 150 (Moderate)
                  </option>
                  <option value="200">AQI &gt; 200 (Poor)</option>
                </select>
              </div>
            </div>

            <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-900/60 border border-slate-800">
              <input
                type="checkbox"
                id="asthmaCheck"
                checked={hasAsthma}
                onChange={(e) => setHasAsthma(e.target.checked)}
                className="w-4 h-4 rounded text-blue-600 bg-slate-800 border-slate-700 focus:ring-blue-500"
              />
              <label htmlFor="asthmaCheck" className="text-slate-300 cursor-pointer">
                Has respiratory sensitivity / asthma (triggers immediate N95 advisories)
              </label>
            </div>

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all shadow-lg shadow-blue-600/30"
            >
              Add Family Member
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
