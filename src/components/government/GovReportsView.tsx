import React, { useState } from 'react';
import {
  FileText,
  Download,
  Printer,
  Share2,
  Calendar,
  CheckCircle,
  Sparkles,
  FileSpreadsheet,
  FileCode,
} from 'lucide-react';
import { CITIES_DATA } from '../../data/mockData';

interface GovReportsViewProps {
  currentCity: string;
}

export const GovReportsView: React.FC<GovReportsViewProps> = ({ currentCity }) => {
  const [reportType, setReportType] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [isGenerated, setIsGenerated] = useState(false);

  const cityData = CITIES_DATA.find((c) => c.name === currentCity) || CITIES_DATA[0];

  const handleGenerate = () => {
    setIsGenerated(true);
  };

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold font-mono">
            <FileText className="w-3.5 h-3.5" />
            REGULATORY COMPLIANCE REPORT GENERATOR
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Automated Environmental Intelligence Reports ({currentCity})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Synthesize daily, weekly, and monthly air quality summaries formatted for CPCB & Municipal Environmental Audits.
          </p>
        </div>

        <div className="flex items-center gap-2 bg-slate-900 p-1.5 rounded-2xl border border-slate-800">
          {(['daily', 'weekly', 'monthly'] as const).map((rt) => (
            <button
              key={rt}
              onClick={() => {
                setReportType(rt);
                setIsGenerated(false);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold font-mono transition-all uppercase ${
                reportType === rt ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              {rt}
            </button>
          ))}
        </div>
      </div>

      {/* Main Report Generation Container */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <h3 className="text-sm font-bold text-white font-mono flex items-center gap-2">
              <Calendar className="w-4 h-4 text-blue-400" />
              {reportType.toUpperCase()} GRAP-3 MUNICIPAL AUDIT SUMMARY
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">
              Region: {currentCity} • Generated: {new Date().toLocaleDateString()}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleGenerate}
              className="px-5 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold text-xs font-mono shadow-md hover:brightness-110 transition-all flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4" /> Synthesize Fresh Report
            </button>
          </div>
        </div>

        {/* Report Preview Document */}
        <div className="p-6 rounded-2xl bg-slate-950/90 border border-slate-800/90 text-xs font-mono text-slate-300 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <FileText className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-white text-sm">ATMOSIQ AI OFFICIAL COMPLIANCE DOCUMENT</h4>
                <p className="text-[10px] text-slate-400">CPCB Directive Standard ISO-14001 Compliant</p>
              </div>
            </div>
            <span className="px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 font-bold text-[10px]">
              VERIFIED AUTHENTIC
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 p-4 rounded-xl bg-slate-900 border border-slate-800">
            <div>
              <span className="text-slate-500 text-[10px] block">AVG AQI ({reportType}):</span>
              <span className="text-lg font-black text-rose-400">{cityData.currentAqi} AQI</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">HOTSPOTS DETECTED:</span>
              <span className="text-lg font-black text-amber-400">3 Critical Wards</span>
            </div>
            <div>
              <span className="text-slate-500 text-[10px] block">INTERVENTIONS DISPATCHED:</span>
              <span className="text-lg font-black text-emerald-400">18 Active Squadrons</span>
            </div>
          </div>

          <div className="space-y-2 text-slate-300 leading-relaxed">
            <h5 className="font-bold text-white uppercase text-[11px]">Executive Summary & Findings:</h5>
            <p>
              During the analyzed {reportType} cycle in {currentCity}, particulate matter loading remained elevated due to thermal surface inversion trapping vehicular exhaust (38%) and uncontained construction dust (20%). Active deployments of high-pressure fog canons reduced micro-zone spikes in Anand Vihar by 18%.
            </p>
          </div>

          {/* Export / Print Buttons */}
          <div className="pt-4 border-t border-slate-800 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => window.print()}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5 text-blue-400" /> Print Document
              </button>
              <button
                onClick={() => alert('Report shared with Central Environmental Pollution Authority via secure API!')}
                className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 hover:bg-slate-800 text-white font-bold text-xs flex items-center gap-1.5"
              >
                <Share2 className="w-3.5 h-3.5 text-cyan-400" /> Share Document
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => alert('Downloading PDF Audit Report...')}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center gap-1.5 shadow"
              >
                <Download className="w-3.5 h-3.5" /> Export PDF
              </button>
              <button
                onClick={() => alert('Exporting CSV Telemetry Logs...')}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-400" /> CSV
              </button>
              <button
                onClick={() => alert('Exporting JSON Data Schema...')}
                className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 font-bold text-xs flex items-center gap-1.5"
              >
                <FileCode className="w-3.5 h-3.5 text-amber-400" /> JSON
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
