import React from 'react';

interface AqiArcGaugeProps {
  aqi: number;
  maxAqi?: number;
  statusLabel?: string;
}

export const AqiArcGauge: React.FC<AqiArcGaugeProps> = ({
  aqi,
  maxAqi = 300,
  statusLabel = 'Moderate',
}) => {
  // Normalize AQI between 0 and 1
  const percentage = Math.min(Math.max(aqi / maxAqi, 0), 1);
  
  // Calculate angle in radians for marker position (180 deg to 0 deg)
  const angleDeg = 180 - percentage * 180;
  const angleRad = (angleDeg * Math.PI) / 180;
  
  const cx = 100;
  const cy = 100;
  const r = 75;
  
  const markerX = cx + r * Math.cos(angleRad);
  const markerY = cy - r * Math.sin(angleRad);

  return (
    <div className="relative flex flex-col items-center justify-center w-full max-w-[280px] mx-auto select-none">
      <svg
        viewBox="0 0 200 120"
        className="w-full h-auto overflow-visible"
      >
        <defs>
          <linearGradient id="aqiRainbow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" />   {/* Green */}
            <stop offset="25%" stopColor="#eab308" />  {/* Yellow */}
            <stop offset="50%" stopColor="#f97316" />  {/* Orange */}
            <stop offset="75%" stopColor="#ef4444" />  {/* Red */}
            <stop offset="100%" stopColor="#a855f7" /> {/* Purple */}
          </linearGradient>

          <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>

        {/* Background track */}
        <path
          d="M 25,100 A 75,75 0 0,1 175,100"
          fill="none"
          stroke="currentColor"
          strokeWidth="14"
          strokeLinecap="round"
          className="text-slate-200 dark:text-slate-800/80"
        />

        {/* Rainbow Arc */}
        <path
          d="M 25,100 A 75,75 0 0,1 175,100"
          fill="none"
          stroke="url(#aqiRainbow)"
          strokeWidth="14"
          strokeLinecap="round"
          filter="url(#glow)"
        />

        {/* Current AQI Indicator Dot */}
        <circle
          cx={markerX}
          cy={markerY}
          r="7"
          fill="#ffffff"
          stroke="#0f172a"
          strokeWidth="3"
          className="shadow-lg transition-all duration-700 ease-out"
        />
        <circle
          cx={markerX}
          cy={markerY}
          r="3"
          fill="#f97316"
          className="animate-ping opacity-75"
        />
      </svg>

      {/* Center Values */}
      <div className="text-center -mt-10 space-y-1">
        <div className="text-5xl font-extrabold tracking-tight text-slate-900 dark:text-white font-mono">
          {aqi}
        </div>
        <div className="flex items-center justify-center gap-1.5 pt-0.5">
          <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-600 dark:text-amber-400 border border-amber-500/20">
            🌱 {statusLabel}
          </span>
        </div>
        <p className="text-[11px] font-semibold text-slate-400 dark:text-slate-500 tracking-wider">
          AQI (US)
        </p>
      </div>
    </div>
  );
};
