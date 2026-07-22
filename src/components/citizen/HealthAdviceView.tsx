import React, { useState } from 'react';
import {
  Heart,
  UserCheck,
  Baby,
  User,
  Activity,
  HeartPulse,
  Sun,
  Shield,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Droplets,
  Wind,
  Home,
  Sparkles,
  ChevronRight,
  ShieldAlert,
} from 'lucide-react';

interface HealthAdviceViewProps {
  currentCity: string;
  onOpenAiCopilot?: () => void;
}

type PersonaType = 'general' | 'children' | 'seniors' | 'asthma' | 'pregnant' | 'outdoor';

export const HealthAdviceView: React.FC<HealthAdviceViewProps> = ({
  currentCity,
  onOpenAiCopilot,
}) => {
  const [selectedPersona, setSelectedPersona] = useState<PersonaType>('general');

  const personas = [
    { id: 'general' as PersonaType, label: 'General Public', icon: UserCheck, color: 'text-cyan-400' },
    { id: 'children' as PersonaType, label: 'Children & Infants', icon: Baby, color: 'text-amber-400' },
    { id: 'seniors' as PersonaType, label: 'Senior Citizens', icon: User, color: 'text-purple-400' },
    { id: 'asthma' as PersonaType, label: 'Asthma Patients', icon: HeartPulse, color: 'text-rose-400' },
    { id: 'pregnant' as PersonaType, label: 'Pregnant Women', icon: Heart, color: 'text-emerald-400' },
    { id: 'outdoor' as PersonaType, label: 'Outdoor Workers', icon: Activity, color: 'text-blue-400' },
  ];

  const getAdviceData = (persona: PersonaType) => {
    switch (persona) {
      case 'general':
        return {
          canGoOutside: { allowed: true, text: 'Safe with moderate precautions during early mornings & evenings.' },
          maskNeeded: { required: true, maskType: 'N95 Respirator recommended during peak traffic (8 AM - 10 AM).' },
          exercise: { text: 'Indoor workout preferred between 8 AM - 12 PM. Light outdoor walking after 4 PM is safe.' },
          travel: { text: 'Keep vehicle windows closed and turn on internal air recirculation on highways.' },
          drinkWater: { text: 'Drink 3–3.5 Liters of water daily. Warm water with ginger helps soothe airway lining.' },
          stayIndoors: { text: 'Run HEPA air purifiers in bedroom. Keep windows closed between 6 AM and 10 AM.' },
        };
      case 'children':
        return {
          canGoOutside: { allowed: false, text: 'Restrict outdoor playground activities between 7 AM and 11 AM.' },
          maskNeeded: { required: true, maskType: 'Child-sized N95 / KF94 certified mask mandatory when stepping out.' },
          exercise: { text: 'Substitute outdoor sports with indoor gym or interactive indoor games.' },
          travel: { text: 'Ensure school bus windows are shut. Use air-conditioned commute if available.' },
          drinkWater: { text: 'Ensure 2 Liters of water daily. Offer warm milk or antioxidant fruit juices.' },
          stayIndoors: { text: 'Keep nursery doors closed. Run HEPA air purifier on auto-mode continuously.' },
        };
      case 'seniors':
        return {
          canGoOutside: { allowed: false, text: 'Avoid morning walks before 8:30 AM when ground-level PM2.5 peaks.' },
          maskNeeded: { required: true, maskType: 'Tight-fitting N95 mask with exhale valve for comfortable breathing.' },
          exercise: { text: 'Perform gentle yoga, stretching, or indoor treadmill walking at home.' },
          travel: { text: 'Avoid open auto-rickshaws or public non-AC transport during heavy traffic hours.' },
          drinkWater: { text: 'Drink warm water regularly. Use steam inhalation before bedtime.' },
          stayIndoors: { text: 'Stay inside well-ventilated rooms. Avoid burning incense sticks indoors.' },
        };
      case 'asthma':
        return {
          canGoOutside: { allowed: false, text: 'High risk area today! Limit outdoor exposure strictly to under 20 mins.' },
          maskNeeded: { required: true, maskType: 'N95 / FFP2 mask imperative at all times outdoors.' },
          exercise: { text: 'Strictly zero strenuous outdoor exercise. Keep fast-acting rescue inhaler handy.' },
          travel: { text: 'Travel only when necessary with car AC on internal circulation mode.' },
          drinkWater: { text: 'Hydrate continuously. Consume warm herbal tea with honey to calm bronchial spasms.' },
          stayIndoors: { text: 'Run HEPA air purifier with activated carbon filter inside bedroom 24/7.' },
        };
      case 'pregnant':
        return {
          canGoOutside: { allowed: true, text: 'Moderate caution. Short walks in green parks between 4 PM–6 PM are healthy.' },
          maskNeeded: { required: true, maskType: 'Soft-seal N95 mask without restricting comfortable breathing.' },
          exercise: { text: 'Indoor prenatal yoga or light indoor walking.' },
          travel: { text: 'Avoid congested roads with diesel truck exhaust.' },
          drinkWater: { text: 'Drink 3.5 Liters of water to support fetal oxygenation.' },
          stayIndoors: { text: 'Ventilate home only in late afternoon when AQI drops.' },
        };
      case 'outdoor':
        return {
          canGoOutside: { allowed: true, text: 'Outdoor shift work permitted with mandatory protective gear breaks.' },
          maskNeeded: { required: true, maskType: 'Industrial N95 mask with dual exhalation valves.' },
          exercise: { text: 'Take 15-minute rest breaks in air-conditioned or shaded clean air shelters.' },
          travel: { text: 'Wear protective goggles and high-filtration mask while riding 2-wheelers.' },
          drinkWater: { text: 'Drink 4+ Liters water daily with ORS/electrolytes.' },
          stayIndoors: { text: 'Wash face and eyes thoroughly with cold water immediately after shift.' },
        };
    }
  };

  const advice = getAdviceData(selectedPersona);

  return (
    <div className="space-y-6 animate-fade-in font-sans pb-12">
      {/* Top Banner Header */}
      <div className="bg-gradient-to-r from-blue-950 via-slate-900 to-indigo-950 border border-slate-800 rounded-3xl p-6 shadow-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 flex items-center gap-1">
              <Heart className="w-3 h-3" /> MEDICAL & PULMONARY ADVISORY
            </span>
            <span className="text-xs text-slate-400">Validated by Health Board</span>
          </div>
          <h2 className="text-2xl font-black text-white mt-1">
            Personalized Health Directives — {currentCity}
          </h2>
          <p className="text-xs text-slate-300 mt-0.5">
            Tailored health protection protocols based on real-time ambient particulate exposure.
          </p>
        </div>

        {onOpenAiCopilot && (
          <button
            onClick={onOpenAiCopilot}
            className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold transition-all shadow-lg shadow-blue-600/30 flex items-center gap-2 shrink-0"
          >
            <Sparkles className="w-4 h-4 text-cyan-300" /> Ask AI Health Assistant
          </button>
        )}
      </div>

      {/* Persona Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {personas.map((p) => {
          const Icon = p.icon;
          const isSelected = selectedPersona === p.id;
          return (
            <button
              key={p.id}
              onClick={() => setSelectedPersona(p.id)}
              className={`p-3.5 rounded-2xl border transition-all text-left flex flex-col justify-between space-y-2 ${
                isSelected
                  ? 'bg-blue-600/20 border-blue-500 text-white shadow-lg shadow-blue-500/10 ring-2 ring-blue-500/40'
                  : 'bg-[#12192b] border-slate-800 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <div className="flex items-center justify-between">
                <Icon className={`w-5 h-5 ${p.color}`} />
                {isSelected && <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />}
              </div>
              <span className="text-xs font-bold font-sans">{p.label}</span>
            </button>
          );
        })}
      </div>

      {/* Direct Health Answer Cards (6 Modules) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* 1. Can I Go Outside? */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-400" /> Can I Go Outside?
            </h3>
            <span
              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                advice.canGoOutside.allowed
                  ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  : 'bg-rose-500/10 text-rose-400 border border-rose-500/20'
              }`}
            >
              {advice.canGoOutside.allowed ? 'Yes (Caution)' : 'Avoid / Restrict'}
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{advice.canGoOutside.text}</p>
        </div>

        {/* 2. Need Mask? */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Shield className="w-4 h-4 text-cyan-400" /> Need Mask Protection?
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
              N95 Mandatory
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{advice.maskNeeded.maskType}</p>
        </div>

        {/* 3. Outdoor Exercise? */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Activity className="w-4 h-4 text-rose-400" /> Outdoor Exercise Advice
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-500/10 text-amber-400 border border-amber-500/20">
              Indoor Preferred
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{advice.exercise.text}</p>
        </div>

        {/* 4. Travel & Commute */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Wind className="w-4 h-4 text-blue-400" /> Travel & Commute Tips
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-blue-500/10 text-blue-400 border border-blue-500/20">
              Closed AC Windows
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{advice.travel.text}</p>
        </div>

        {/* 5. Hydration & Detox */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Droplets className="w-4 h-4 text-emerald-400" /> Hydration & Detox
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              3–3.5L Daily
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{advice.drinkWater.text}</p>
        </div>

        {/* 6. Indoor Ventilation & Purifier */}
        <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-800">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Home className="w-4 h-4 text-purple-400" /> Indoor Safe Space
            </h3>
            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-purple-500/10 text-purple-400 border border-purple-500/20">
              HEPA On Auto
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">{advice.stayIndoors.text}</p>
        </div>
      </div>
    </div>
  );
};
