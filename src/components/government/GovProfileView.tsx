import React from 'react';
import { User, ShieldCheck, Mail, Building, MapPin, Bell, Key } from 'lucide-react';
import { MOCK_USERS } from '../../data/mockData';

interface GovProfileViewProps {
  currentCity: string;
}

export const GovProfileView: React.FC<GovProfileViewProps> = ({ currentCity }) => {
  const officer = MOCK_USERS.find((u) => u.role === 'authority') || MOCK_USERS[1];

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center gap-5 border-b border-slate-800 pb-6">
          <img
            src={officer.avatar}
            alt={officer.name}
            className="w-20 h-20 rounded-2xl object-cover border-2 border-blue-500/40 shadow-lg"
          />
          <div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold font-mono">
              <ShieldCheck className="w-3.5 h-3.5" /> OFFICIAL GOVT COMMAND ACCOUNT
            </div>
            <h2 className="text-xl font-extrabold text-white mt-1">{officer.name}</h2>
            <p className="text-xs text-slate-400 font-mono mt-0.5">{officer.department} • {currentCity}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs font-mono">
          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-slate-500 block text-[10px]">OFFICIAL EMAIL</span>
            <span className="font-bold text-white">{officer.email}</span>
          </div>

          <div className="p-4 rounded-2xl bg-slate-900 border border-slate-800 space-y-1">
            <span className="text-slate-500 block text-[10px]">SECURITY CLEARANCE LEVEL</span>
            <span className="font-bold text-emerald-400">Level 4 (Executive GRAP Controller)</span>
          </div>
        </div>
      </div>
    </div>
  );
};
