import React, { useState } from 'react';
import {
  Home,
  Sun,
  MapPin,
  Cloud,
  Heart,
  AlertTriangle,
  User,
  Settings,
  Globe,
  ChevronDown,
  X,
  Users,
  Activity,
  Flame,
  Sliders,
  Sparkles,
  FileSpreadsheet,
  BarChart3,
  ShieldCheck,
  Building2,
  Server,
  LogOut,
  Bell,
  FileText,
} from 'lucide-react';
import { UserRole } from '../types';

interface SidebarProps {
  currentRole: UserRole;
  activeNav: string;
  onSelectNav: (navId: string) => void;
  isOpenMobile?: boolean;
  onCloseMobile?: () => void;
  onOpenAddFamily?: () => void;
  onLogout?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentRole,
  activeNav,
  onSelectNav,
  isOpenMobile = false,
  onCloseMobile,
  onOpenAddFamily,
  onLogout,
}) => {
  const [selectedLanguage, setSelectedLanguage] = useState('English');
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  // Role-specific Navigation Items
  const getNavItemsForRole = (role: UserRole) => {
    if (role === 'citizen') {
      return [
        { id: 'overview', label: 'Overview', icon: Sun },
        { id: 'map', label: 'Map', icon: MapPin },
        { id: 'forecast', label: 'Forecast', icon: Cloud },
        { id: 'report', label: 'Report', icon: FileText },
        { id: 'profile', label: 'Profile', icon: User },
      ];
    }

    if (role === 'authority') {
      return [
        { id: 'overview', label: 'Overview', icon: Building2 },
        { id: 'monitoring', label: 'Monitoring', icon: Activity },
        { id: 'operations', label: 'Operations', icon: Sliders },
        { id: 'analytics', label: 'Analytics', icon: BarChart3 },
        { id: 'ai_assistant', label: 'AI Assistant', icon: Sparkles },
      ];
    }

    // System Admin Role
    return [
      { id: 'overview', label: 'Overview', icon: Server },
      { id: 'users', label: 'Users', icon: Users },
      { id: 'cities', label: 'Cities', icon: MapPin },
      { id: 'system', label: 'System', icon: Activity },
      { id: 'audit_logs', label: 'Audit Logs', icon: FileText },
    ];
  };

  const navItems = getNavItemsForRole(currentRole);
  const languages = ['English', 'Hindi', 'Telugu', 'Tamil', 'Bengali', 'Marathi'];

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpenMobile && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 w-64 bg-[#090d18] text-slate-200 border-r border-slate-800/80 flex flex-col justify-between p-4 transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpenMobile ? 'translate-x-0' : '-translate-x-full'
        } lg:static lg:z-auto lg:h-auto lg:min-h-screen`}
      >
        {/* Top Header Logo & Navigation Menu */}
        <div className="space-y-6">
          <div className="flex items-center justify-between px-2 pt-2">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-blue-600 via-cyan-500 to-indigo-600 p-0.5 shadow-lg shadow-blue-500/20">
                <div className="w-full h-full bg-[#0b101e] rounded-[14px] flex items-center justify-center text-cyan-400">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="w-5 h-5 text-blue-400"
                  >
                    <polygon points="12 2 2 7 12 12 22 7 12 2" />
                    <polyline points="2 17 12 22 22 17" />
                    <polyline points="2 12 12 17 22 12" />
                  </svg>
                </div>
              </div>
              <div>
                <h1 className="text-base font-bold tracking-tight text-white font-sans flex items-center gap-1">
                  AtmosIQ <span className="text-cyan-400 font-mono text-xs">AI</span>
                </h1>
                <p className="text-[10px] text-slate-400 font-medium capitalize">
                  {currentRole.replace('_', ' ')} Workspace
                </p>
              </div>
            </div>

            {/* Close button for mobile drawer */}
            {onCloseMobile && (
              <button
                onClick={onCloseMobile}
                className="p-1 rounded-lg text-slate-400 hover:text-white lg:hidden"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Role-Gated Navigation Menu */}
          <nav className="space-y-1 pt-2 max-h-[60vh] overflow-y-auto pr-1 no-scrollbar">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onSelectNav(item.id);
                    if (onCloseMobile) onCloseMobile();
                  }}
                  className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/30 font-bold'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  <span className="truncate">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section: Role-Specific Action Card & Language & Logout */}
        <div className="space-y-3 pt-4 mt-auto border-t border-slate-800/80">
          {/* Citizen Protect Family Card */}
          {currentRole === 'citizen' && onOpenAddFamily && (
            <div className="rounded-2xl p-3 bg-gradient-to-b from-blue-950/60 to-slate-900/90 border border-blue-800/30 text-left space-y-2 relative overflow-hidden group">
              <div className="space-y-0.5 z-10 relative">
                <h3 className="text-xs font-bold text-white">Protect your family</h3>
                <p className="text-[10px] text-slate-300 leading-snug">Get custom respiratory alerts.</p>
              </div>

              <button
                onClick={onOpenAddFamily}
                className="z-10 relative px-3 py-1 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-bold shadow-md shadow-blue-600/30 transition-all active:scale-95 flex items-center gap-1"
              >
                <Users className="w-3 h-3" /> Add Family Member
              </button>
            </div>
          )}

          {/* Language Picker Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="w-full flex items-center justify-between px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-300 hover:bg-slate-800 transition-colors"
            >
              <div className="flex items-center gap-2">
                <Globe className="w-3.5 h-3.5 text-cyan-400" />
                <span>{selectedLanguage}</span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
            </button>

            {langDropdownOpen && (
              <div className="absolute bottom-full mb-2 left-0 w-full bg-slate-900 border border-slate-800 rounded-xl shadow-xl p-1 z-50 space-y-0.5">
                {languages.map((lang) => (
                  <button
                    key={lang}
                    onClick={() => {
                      setSelectedLanguage(lang);
                      setLangDropdownOpen(false);
                    }}
                    className={`w-full text-left px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                      selectedLanguage === lang
                        ? 'bg-blue-600/20 text-cyan-400 font-bold'
                        : 'text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {lang}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Sidebar Sign Out Button */}
          {onLogout && (
            <button
              onClick={onLogout}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-slate-900/80 border border-slate-800/80 text-rose-400 hover:bg-rose-500/10 text-xs font-semibold transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" /> Sign Out
            </button>
          )}
        </div>
      </aside>
    </>
  );
};
