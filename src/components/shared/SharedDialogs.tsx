import React from 'react';
import {
  X,
  AlertTriangle,
  MapPin,
  HelpCircle,
  Sparkles,
  FileText,
  Calendar,
  CheckCircle2,
  Trash2,
  Globe,
  Sun,
  Moon,
} from 'lucide-react';
import { CITIES_DATA } from '../../data/mockData';

// 1. Confirmation Modal
export const ConfirmationModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
  confirmText?: string;
  isDanger?: boolean;
}> = ({
  isOpen,
  onClose,
  onConfirm,
  title,
  message,
  confirmText = 'Confirm Action',
  isDanger = false,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center gap-3">
          <div className={`p-3 rounded-2xl ${isDanger ? 'bg-rose-500/10 text-rose-500' : 'bg-cyan-500/10 text-cyan-500'}`}>
            {isDanger ? <AlertTriangle className="w-6 h-6" /> : <CheckCircle2 className="w-6 h-6" />}
          </div>
          <div>
            <h3 className="font-bold text-slate-900 dark:text-white text-base">{title}</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400">{message}</p>
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={() => {
              onConfirm();
              onClose();
            }}
            className={`px-4 py-2 rounded-xl text-xs font-bold text-white transition-all shadow-md ${
              isDanger
                ? 'bg-rose-600 hover:bg-rose-500 shadow-rose-500/20'
                : 'bg-cyan-600 hover:bg-cyan-500 shadow-cyan-500/20'
            }`}
          >
            {confirmText}
          </button>
        </div>
      </div>
    </div>
  );
};

// 2. Location Picker Modal
export const LocationPickerModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  currentCity: string;
  onSelectCity: (city: string) => void;
}> = ({ isOpen, onClose, currentCity, onSelectCity }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <MapPin className="w-5 h-5 text-cyan-500" />
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">Select Active Monitored Region</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 max-h-64 overflow-y-auto">
          {CITIES_DATA.map((city) => (
            <button
              key={city.name}
              onClick={() => {
                onSelectCity(city.name);
                onClose();
              }}
              className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs transition-colors ${
                city.name === currentCity
                  ? 'bg-cyan-500/10 border border-cyan-500/30 text-cyan-500 font-bold'
                  : 'bg-slate-50 dark:bg-slate-800/50 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
            >
              <div>
                <div className="font-bold">{city.name}</div>
                <div className="text-[10px] text-slate-400">{city.state}</div>
              </div>
              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-500">
                AQI {city.currentAqi}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// 3. AI Explanation Modal Detail
export const AiExplanationModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  explanationText?: string;
}> = ({
  isOpen,
  onClose,
  title = 'AI Atmospheric Physics Explanation',
  explanationText = 'Thermal inversion during nighttime locks boundary layer mixing height at <150m, preventing convective dispersal of fine particulate matter until ground temperature rises.',
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-500" />
            <h3 className="font-bold text-slate-900 dark:text-white text-sm">{title}</h3>
          </div>
          <button onClick={onClose} className="p-1 text-slate-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-xs text-cyan-700 dark:text-cyan-300 leading-relaxed space-y-2">
          <p className="font-semibold">{explanationText}</p>
        </div>

        <div className="flex justify-end pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-cyan-600 text-white font-bold text-xs"
          >
            Understood
          </button>
        </div>
      </div>
    </div>
  );
};
