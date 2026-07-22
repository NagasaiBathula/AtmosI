import React from 'react';
import {
  X,
  UserCheck,
  Building2,
  Server,
  Sparkles,
  Check,
} from 'lucide-react';
import { UserRole } from '../types';

interface RoleSelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentRole: UserRole;
  onSelectRole: (role: UserRole) => void;
}

export const RoleSelectorModal: React.FC<RoleSelectorModalProps> = ({
  isOpen,
  onClose,
  currentRole,
  onSelectRole,
}) => {
  if (!isOpen) return null;

  const roles: {
    id: UserRole;
    title: string;
    description: string;
    icon: React.ReactNode;
    color: string;
    features: string[];
  }[] = [
    {
      id: 'citizen',
      title: 'Citizen',
      description: 'General public users focused on personal air quality exposure, personalized health advisories, and family alerts.',
      icon: <UserCheck className="w-6 h-6 text-emerald-500" />,
      color: 'border-emerald-500/30 bg-emerald-500/5 hover:border-emerald-500',
      features: ['Real-time AQI arc gauge', 'Personalized N95 mask & exercise tips', '7-Day forecast & clean air safe places'],
    },
    {
      id: 'authority',
      title: 'Authority',
      description: 'Unified operational dashboard for Municipal Corporations, Pollution Control Boards, Environmental Officers, and Smart City Teams.',
      icon: <Building2 className="w-6 h-6 text-blue-500" />,
      color: 'border-blue-500/30 bg-blue-500/5 hover:border-blue-500',
      features: ['Live telemetry & micro-hotspots', 'AI Intervention planner & impact simulator', 'Incident management & compliance exports'],
    },
    {
      id: 'admin',
      title: 'Admin',
      description: 'Platform administration, user management, city spatial configs, API health, audit logs, and AI usage monitoring.',
      icon: <Server className="w-6 h-6 text-purple-500" />,
      color: 'border-purple-500/30 bg-purple-500/5 hover:border-purple-500',
      features: ['User & Authority management', 'City & sensor fleet configuration', 'System health & AI token telemetry'],
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-md animate-fade-in font-sans">
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 shadow-2xl relative overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-cyan-500/10 text-cyan-600 dark:text-cyan-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-900 dark:text-white font-mono">
                AtmosIQ AI Role Selection
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Experience role-tailored workspaces for Citizens, Authorities, and Administrators.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Role Options */}
        <div className="mt-4 space-y-3 max-h-[65vh] overflow-y-auto pr-1">
          {roles.map((r) => {
            const isSelected = currentRole === r.id;
            return (
              <div
                key={r.id}
                onClick={() => {
                  onSelectRole(r.id);
                  onClose();
                }}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer relative ${r.color} ${
                  isSelected ? 'ring-2 ring-cyan-500 border-cyan-500 bg-cyan-500/10' : ''
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-white dark:bg-slate-800 shadow-sm">{r.icon}</div>
                    <div>
                      <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        {r.title}
                        {isSelected && (
                          <span className="px-2 py-0.5 rounded-full bg-cyan-500 text-white text-[10px] font-bold flex items-center gap-1">
                            <Check className="w-3 h-3" /> Active
                          </span>
                        )}
                      </h3>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 leading-relaxed">
                        {r.description}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-800/80 flex flex-wrap gap-2">
                  {r.features.map((feat, idx) => (
                    <span
                      key={idx}
                      className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-white/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700"
                    >
                      • {feat}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Footer info */}
        <div className="mt-5 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-500">
          <span>Three-Role Simplified Architecture</span>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 font-semibold text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};
