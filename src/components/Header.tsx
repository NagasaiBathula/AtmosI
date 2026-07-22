import React, { useState, useEffect } from 'react';
import {
  Wind,
  Shield,
  Bell,
  Sparkles,
  MapPin,
  ChevronDown,
  User,
  Sun,
  Moon,
  Search,
  LogOut,
  Settings,
  Lock,
  ArrowRight,
} from 'lucide-react';
import { UserRole } from '../types';
import { getAQIColor } from '../lib/utils';
import { api } from '../services/apiClient';

interface HeaderProps {
  isAuthenticated: boolean;
  currentRole: UserRole;
  currentCity: string;
  onCityChange: (city: string) => void;
  onOpenRoleModal: () => void;
  onOpenAiCopilot: () => void;
  onOpenAlerts: () => void;
  onOpenAuthModal: (mode?: 'login' | 'register') => void;
  onOpenCommandPalette?: () => void;
  onOpenSettings?: () => void;
  unreadAlertsCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  activeTab: string;
  onTabChange: (tab: string) => void;
  onPublicNavSelect?: (section: string) => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  isAuthenticated,
  currentRole,
  currentCity,
  onCityChange,
  onOpenRoleModal,
  onOpenAiCopilot,
  onOpenAlerts,
  onOpenAuthModal,
  onOpenCommandPalette,
  onOpenSettings,
  unreadAlertsCount,
  darkMode,
  onToggleDarkMode,
  activeTab,
  onTabChange,
  onPublicNavSelect,
  onLogout,
}) => {
  const [cityDropdownOpen, setCityDropdownOpen] = useState(false);
  const [userDropdownOpen, setUserDropdownOpen] = useState(false);
  const [citiesData, setCitiesData] = useState<any[]>([
    { name: 'Hyderabad', currentAqi: 112, state: 'Telangana', stationsCount: 18 },
    { name: 'Delhi NCR', currentAqi: 285, state: 'Delhi', stationsCount: 42 },
    { name: 'Mumbai', currentAqi: 142, state: 'Maharashtra', stationsCount: 26 },
    { name: 'Bengaluru', currentAqi: 68, state: 'Karnataka', stationsCount: 22 },
    { name: 'Kolkata', currentAqi: 198, state: 'West Bengal', stationsCount: 20 },
    { name: 'Chennai', currentAqi: 54, state: 'Tamil Nadu', stationsCount: 16 },
    { name: 'Ahmedabad', currentAqi: 224, state: 'Gujarat', stationsCount: 14 },
  ]);

  // Fetch real-time live city air quality telemetry from API
  useEffect(() => {
    let isMounted = true;
    api.getCities()
      .then((data) => {
        if (isMounted && Array.isArray(data) && data.length > 0) {
          setCitiesData(data);
        }
      })
      .catch(() => {});
    return () => {
      isMounted = false;
    };
  }, []);

  const selectedCityObj = citiesData.find((c) => c.name.toLowerCase() === currentCity.toLowerCase()) || citiesData[0];
  const aqiColors = getAQIColor(selectedCityObj.currentAqi || 120);

  const getRoleBadgeLabel = (role: UserRole) => {
    switch (role) {
      case 'citizen':
        return { label: 'Citizen', badge: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30' };
      case 'authority':
        return { label: 'Authority', badge: 'bg-blue-500/10 text-blue-400 border-blue-500/30' };
      case 'admin':
        return { label: 'Admin', badge: 'bg-purple-500/10 text-purple-400 border-purple-500/30' };
    }
  };

  const roleInfo = getRoleBadgeLabel(currentRole);

  // PUBLIC UNAUTHENTICATED HEADER (Single Unified Header)
  if (!isAuthenticated) {
    return (
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#090d18]/90 border-b border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          
          {/* Brand Logo */}
          <button
            onClick={() => {
              onTabChange('landing');
              if (onPublicNavSelect) onPublicNavSelect('home');
            }}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-emerald-500 p-0.5 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-cyan-400">
                <Wind className="w-5 h-5 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-white font-mono">
                  Atmos<span className="text-cyan-400">IQ</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold tracking-wider rounded bg-gradient-to-r from-cyan-500 to-blue-600 text-white uppercase">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
                Urban Air Quality Intelligence
              </p>
            </div>
          </button>

          {/* Public Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-slate-300">
            {[
              { id: 'home', label: 'Home' },
              { id: 'features', label: 'Features' },
              { id: 'about', label: 'About' },
              { id: 'contact', label: 'Contact' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onTabChange('landing');
                  if (onPublicNavSelect) onPublicNavSelect(item.id);
                }}
                className="hover:text-cyan-400 transition-colors"
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Public Action CTAs */}
          <div className="flex items-center gap-3">
            <button
              onClick={onToggleDarkMode}
              className="p-2 rounded-xl bg-slate-800/80 text-slate-300 hover:bg-slate-700 transition-colors"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
            </button>

            <button
              onClick={() => onOpenAuthModal('login')}
              className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-700 hover:border-cyan-500 text-white text-xs font-bold transition-all flex items-center gap-1.5"
            >
              <Lock className="w-3.5 h-3.5 text-cyan-400" />
              <span>Login</span>
            </button>

            <button
              onClick={() => onOpenAuthModal('register')}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold shadow-lg shadow-blue-600/30 transition-all flex items-center gap-1.5"
            >
              <span>Get Started</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </header>
    );
  }

  // AUTHENTICATED INTERNAL APPLICATION HEADER
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#090d18]/90 border-b border-slate-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4">
        
        {/* Left: Brand Logo & Role Indicator */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => onTabChange('portal')}
            className="flex items-center gap-2.5 group text-left focus:outline-none"
          >
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 via-blue-600 to-emerald-500 p-0.5 shadow-md shadow-blue-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center text-cyan-400">
                <Wind className="w-5 h-5 animate-pulse" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-bold text-lg tracking-tight text-white font-mono">
                  Atmos<span className="text-cyan-400">IQ</span>
                </span>
                <span className="px-1.5 py-0.5 text-[10px] font-semibold tracking-wider rounded bg-gradient-to-r from-cyan-500 to-blue-600 text-white uppercase">
                  AI
                </span>
              </div>
              <p className="text-[10px] text-slate-400 font-medium hidden sm:block">
                Authenticated Enterprise Workspace
              </p>
            </div>
          </button>
        </div>

        {/* Center: City Selector & Realtime AQI Badge */}
        <div className="relative hidden lg:block">
          <button
            onClick={() => setCityDropdownOpen(!cityDropdownOpen)}
            className="flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700/80 hover:bg-slate-800 transition-all text-xs"
          >
            <MapPin className="w-3.5 h-3.5 text-cyan-400" />
            <span className="font-semibold text-slate-200">{currentCity}</span>
            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold ${aqiColors.badgeBg}`}>
              AQI {selectedCityObj.currentAqi || 120}
            </span>
            <ChevronDown className="w-3 h-3 text-slate-400" />
          </button>

          {cityDropdownOpen && (
            <div className="absolute top-full mt-2 left-0 w-64 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 z-50">
              <div className="px-3 py-1.5 text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                Real-Time Monitored Region
              </div>
              <div className="space-y-1 max-h-60 overflow-y-auto">
                {citiesData.map((city) => {
                  const colors = getAQIColor(city.currentAqi);
                  return (
                    <button
                      key={city.name}
                      onClick={() => {
                        onCityChange(city.name);
                        setCityDropdownOpen(false);
                      }}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-colors ${
                        city.name.toLowerCase() === currentCity.toLowerCase()
                          ? 'bg-cyan-500/10 text-cyan-400 font-semibold'
                          : 'hover:bg-slate-800 text-slate-300'
                      }`}
                    >
                      <div className="flex items-center gap-2">
                        <span>{city.name}</span>
                        <span className="text-[10px] text-slate-400">({city.state})</span>
                      </div>
                      <span className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${colors.badgeBg}`}>
                        {city.currentAqi}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          
          {/* Global Search & Command Palette */}
          {onOpenCommandPalette && (
            <button
              onClick={onOpenCommandPalette}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors text-xs font-mono"
              title="Global Search & Command Palette (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden xl:inline">Search...</span>
              <kbd className="hidden sm:inline-block px-1.5 py-0.5 text-[9px] font-mono text-slate-400 bg-slate-700 rounded">
                Ctrl+K
              </kbd>
            </button>
          )}

          {/* Role Persona Badge */}
          <div
            className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-semibold ${roleInfo.badge}`}
          >
            <Shield className="w-3.5 h-3.5" />
            <span>{roleInfo.label}</span>
          </div>

          {/* AI Copilot Button */}
          <button
            onClick={onOpenAiCopilot}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white text-xs font-semibold shadow-md shadow-cyan-500/20 hover:brightness-110 active:scale-95 transition-all"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="hidden md:inline">AI Copilot</span>
          </button>

          {/* Alerts Bell */}
          <button
            onClick={onOpenAlerts}
            className="relative p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            title="View Active Alerts"
          >
            <Bell className="w-4 h-4" />
            {unreadAlertsCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                {unreadAlertsCount}
              </span>
            )}
          </button>

          {/* Dark/Light Theme Toggle */}
          <button
            onClick={onToggleDarkMode}
            className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:bg-slate-700 transition-colors"
            title="Toggle Dark/Light Theme"
          >
            {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-300" />}
          </button>

          {/* User Account Dropdown */}
          <div className="relative">
            <button
              onClick={() => setUserDropdownOpen(!userDropdownOpen)}
              className="flex items-center gap-1.5 p-1.5 rounded-xl border border-slate-800 hover:bg-slate-800 transition-colors"
            >
              <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center text-slate-950 font-bold text-xs">
                <User className="w-4 h-4 text-white" />
              </div>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {userDropdownOpen && (
              <div className="absolute right-0 top-full mt-2 w-56 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl p-2 z-50 space-y-1 text-xs">
                <div className="px-3 py-2 border-b border-slate-800">
                  <p className="font-bold text-white">Authenticated Session</p>
                  <p className="text-[11px] text-slate-400 capitalize">{currentRole.replace('_', ' ')}</p>
                </div>
                
                {onOpenSettings && (
                  <button
                    onClick={() => {
                      onOpenSettings();
                      setUserDropdownOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-slate-300 hover:bg-slate-800 transition-colors text-left"
                  >
                    <Settings className="w-3.5 h-3.5 text-cyan-400" /> Preferences & Settings
                  </button>
                )}

                <button
                  onClick={() => {
                    setUserDropdownOpen(false);
                    onLogout();
                  }}
                  className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-rose-400 hover:bg-rose-500/10 transition-colors text-left font-semibold"
                >
                  <LogOut className="w-3.5 h-3.5" /> Sign Out
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};
