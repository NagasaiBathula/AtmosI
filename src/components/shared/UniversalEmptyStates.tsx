import React from 'react';
import {
  Wind,
  CheckCircle2,
  AlertTriangle,
  WifiOff,
  MapPinOff,
  Wrench,
  FileQuestion,
  RefreshCw,
  Sparkles,
} from 'lucide-react';

export type EmptyStatePreset =
  | 'no_aqi'
  | 'no_reports'
  | 'no_alerts'
  | 'no_forecast'
  | 'offline'
  | 'permission_denied'
  | 'maintenance';

interface UniversalEmptyStateProps {
  preset?: EmptyStatePreset;
  title?: string;
  description?: string;
  onRetry?: () => void;
  actionText?: string;
}

export const UniversalEmptyState: React.FC<UniversalEmptyStateProps> = ({
  preset = 'no_alerts',
  title,
  description,
  onRetry,
  actionText,
}) => {
  const getPresetConfig = () => {
    switch (preset) {
      case 'no_aqi':
        return {
          icon: Wind,
          iconColor: 'text-cyan-500',
          title: title || 'No Sensor Telemetry Available',
          desc: description || 'Ground monitoring station is currently undergoing routine zero-point calibration.',
          btnText: actionText || 'Refresh Sensor Stream',
        };
      case 'no_reports':
        return {
          icon: FileQuestion,
          iconColor: 'text-blue-500',
          title: title || 'No Active Pollution Incident Reports',
          desc: description || 'No community pollution violations or smoke incidents have been flagged in this sector.',
          btnText: actionText || 'Submit First Report',
        };
      case 'no_alerts':
        return {
          icon: CheckCircle2,
          iconColor: 'text-emerald-500',
          title: title || 'All Clear — Normal Air Quality Vectors',
          desc: description || 'No active severe or emergency air warnings in your monitored district.',
          btnText: actionText || 'Check 24-Hour Forecast',
        };
      case 'no_forecast':
        return {
          icon: Sparkles,
          iconColor: 'text-purple-500',
          title: title || 'Neural Forecast Recalibrating',
          desc: description || 'AtmosIQ AI is assimilating satellite wind shear updates for next hour projection.',
          btnText: actionText || 'Run AI Simulation',
        };
      case 'offline':
        return {
          icon: WifiOff,
          iconColor: 'text-rose-500',
          title: title || 'Network Disconnected',
          desc: description || 'Unable to establish live connection with AtmosIQ AI cloud edge server.',
          btnText: actionText || 'Retry Connection',
        };
      case 'permission_denied':
        return {
          icon: MapPinOff,
          iconColor: 'text-amber-500',
          title: title || 'Geolocation Access Required',
          desc: description || 'Please enable browser location permissions to auto-detect nearest air monitor station.',
          btnText: actionText || 'Select City Manually',
        };
      case 'maintenance':
        return {
          icon: Wrench,
          iconColor: 'text-indigo-500',
          title: title || 'Scheduled Platform Maintenance',
          desc: description || 'CPCB data sync pipelines are being upgraded for higher accuracy.',
          btnText: actionText || 'System Health Status',
        };
    }
  };

  const config = getPresetConfig();
  const IconComp = config.icon;

  return (
    <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-xl flex flex-col items-center justify-center text-center space-y-4 max-w-lg mx-auto my-6">
      <div className={`p-4 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 ${config.iconColor}`}>
        <IconComp className="w-8 h-8" />
      </div>

      <div className="space-y-1">
        <h3 className="font-bold text-slate-900 dark:text-white text-base">
          {config.title}
        </h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed max-w-xs mx-auto">
          {config.desc}
        </p>
      </div>

      {onRetry && (
        <button
          onClick={onRetry}
          className="px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs shadow-md shadow-cyan-500/20 active:scale-95 transition-all flex items-center gap-2"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>{config.btnText}</span>
        </button>
      )}
    </div>
  );
};
