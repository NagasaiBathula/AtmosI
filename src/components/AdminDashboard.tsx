import React, { useState } from 'react';
import {
  Server,
  Activity,
  Users,
  Shield,
  SlidersHorizontal,
  Wifi,
  AlertTriangle,
  CheckCircle2,
  Lock,
  Cpu,
  RefreshCw,
  Search,
} from 'lucide-react';
import { MOCK_SENSOR_STATIONS, MOCK_USERS } from '../data/mockData';
import { UserRole } from '../types';

export const AdminDashboard: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'overview' | 'sensors' | 'users' | 'ai_telemetry' | 'audit'>('overview');
  const [userList, setUserList] = useState(MOCK_USERS);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <div className="space-y-8 pb-16 animate-fade-in">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-purple-500/10 text-purple-600 dark:text-purple-400 text-xs font-bold font-mono">
            System Administration & Platform Architecture
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white font-mono mt-1">
            AtmosIQ AI System Core
          </h1>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            IoT sensor station diagnostics, user matrix, server health, and Gemini model telemetry.
          </p>
        </div>

        {/* Subtab Selector */}
        <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl text-xs font-semibold overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveSubTab('overview')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'overview'
                ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-sm font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveSubTab('users')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'users'
                ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-sm font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Users
          </button>
          <button
            onClick={() => setActiveSubTab('sensors')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'sensors'
                ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-sm font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Cities
          </button>
          <button
            onClick={() => setActiveSubTab('ai_telemetry')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'ai_telemetry'
                ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-sm font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            System
          </button>
          <button
            onClick={() => setActiveSubTab('audit')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeSubTab === 'audit'
                ? 'bg-white dark:bg-slate-900 text-purple-600 dark:text-purple-400 shadow-sm font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            Audit Logs
          </button>
        </div>
      </div>

      {/* System Health Overview Tab */}
      {activeSubTab === 'overview' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="p-5 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Cloud Container CPU</span>
                <Server className="w-4 h-4 text-emerald-500" />
              </div>
              <p className="text-2xl font-bold font-mono text-slate-900 dark:text-white">18.4% Load</p>
              <span className="text-[10px] text-emerald-500 font-semibold">● Cloud Run Engine Stable</span>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Primary Database</span>
                <Lock className="w-4 h-4 text-cyan-500" />
              </div>
              <p className="text-2xl font-bold font-mono text-slate-900 dark:text-white">Cloud SQL / Firestore</p>
              <span className="text-[10px] text-emerald-500 font-semibold">● 99.99% Uptime Sync</span>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Connected APIs</span>
                <Wifi className="w-4 h-4 text-purple-500" />
              </div>
              <p className="text-2xl font-bold font-mono text-slate-900 dark:text-white">8 External Feeds</p>
              <span className="text-[10px] text-cyan-500 font-semibold">CPCB, NASA, OpenWeather</span>
            </div>

            <div className="p-5 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-md space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono text-slate-400 uppercase">Active Users Online</span>
                <Users className="w-4 h-4 text-amber-500" />
              </div>
              <p className="text-2xl font-bold font-mono text-slate-900 dark:text-white">1,482 Active</p>
              <span className="text-[10px] text-slate-400">Citizen + Official Portals</span>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-[#12192b] border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm font-mono flex items-center gap-2">
              <Activity className="w-4 h-4 text-cyan-500" /> Microservices Operational Health Matrix
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {[
                { name: 'Gemini 2.5 Air AI Inference API', status: 'Operational', latency: '420ms', uptime: '100%' },
                { name: 'GIS Vector Map Layer Renderer', status: 'Operational', latency: '88ms', uptime: '99.98%' },
                { name: 'CPCB & Ground Sensor Telemetry Ingestion', status: 'Operational', latency: '120ms', uptime: '99.95%' },
                { name: 'Push Emergency Alert Gateway', status: 'Operational', latency: '45ms', uptime: '100%' },
              ].map((svc, idx) => (
                <div key={idx} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-900/60 border border-slate-200/60 dark:border-slate-800 flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold text-slate-900 dark:text-white">{svc.name}</div>
                    <div className="text-[10px] text-slate-400 font-mono">Latency: {svc.latency} • Uptime: {svc.uptime}</div>
                  </div>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-500 border border-emerald-500/20">
                    ● {svc.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* IoT Sensor Network Grid Tab */}
      {activeSubTab === 'sensors' && (
        <div className="space-y-6">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Total Stations</span>
              <p className="text-2xl font-bold font-mono text-slate-900 dark:text-white">38 Nodes</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Active Streams</span>
              <p className="text-2xl font-bold font-mono text-emerald-500">36 Online</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Calibration Warning</span>
              <p className="text-2xl font-bold font-mono text-amber-500">2 Pending</p>
            </div>
            <div className="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-sm space-y-1">
              <span className="text-[10px] font-mono text-slate-400 uppercase">Average Latency</span>
              <p className="text-2xl font-bold font-mono text-cyan-500">142 ms</p>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm font-mono flex items-center gap-2">
              <Wifi className="w-4 h-4 text-cyan-500" /> Sensor Station Diagnostic Status
            </h3>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
                <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-400 uppercase font-mono text-[10px]">
                  <tr>
                    <th className="p-3 rounded-l-xl">Station ID & Name</th>
                    <th className="p-3">District</th>
                    <th className="p-3">AQI Reading</th>
                    <th className="p-3">Status</th>
                    <th className="p-3">Drift / Calibration</th>
                    <th className="p-3 rounded-r-xl text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                  {MOCK_SENSOR_STATIONS.map((station) => (
                    <tr key={station.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="p-3 font-semibold text-slate-900 dark:text-white font-mono">
                        {station.id} — {station.name}
                      </td>
                      <td className="p-3">{station.district}</td>
                      <td className="p-3 font-bold font-mono text-slate-900 dark:text-white">
                        {station.aqi}
                      </td>
                      <td className="p-3">
                        <span
                          className={`px-2 py-0.5 rounded-full font-bold text-[10px] ${
                            station.status === 'active'
                              ? 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                              : 'bg-amber-500/10 text-amber-600'
                          }`}
                        >
                          {station.status === 'active' ? 'Online' : 'Calibration Due'}
                        </span>
                      </td>
                      <td className="p-3 font-mono text-[11px] text-slate-500">
                        {station.status === 'active' ? 'Zero drift (<0.2%)' : 'Recalibration required (+4.1%)'}
                      </td>
                      <td className="p-3 text-right">
                        <button className="px-2.5 py-1 rounded-lg bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 text-slate-700 dark:text-slate-300 font-semibold text-[11px]">
                          Ping Sensor
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* User Access Matrix Tab */}
      {activeSubTab === 'users' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <h3 className="font-bold text-slate-900 dark:text-white text-sm font-mono flex items-center gap-2">
              <Users className="w-4 h-4 text-purple-500" /> Platform User Access & Role Permissions
            </h3>
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              <input
                type="text"
                placeholder="Search user..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-xs text-slate-800 dark:text-slate-200 focus:outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-400 uppercase font-mono text-[10px]">
                <tr>
                  <th className="p-3 rounded-l-xl">User Profile</th>
                  <th className="p-3">Role</th>
                  <th className="p-3">Department</th>
                  <th className="p-3">Location</th>
                  <th className="p-3 rounded-r-xl text-right">Permissions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {userList
                  .filter((u) => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase()))
                  .map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                      <td className="p-3 flex items-center gap-2.5">
                        <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                        <div>
                          <p className="font-bold text-slate-900 dark:text-white">{user.name}</p>
                          <p className="text-[10px] text-slate-400">{user.email}</p>
                        </div>
                      </td>
                      <td className="p-3">
                        <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 font-bold uppercase text-[10px] font-mono">
                          {user.role}
                        </span>
                      </td>
                      <td className="p-3 text-slate-500">{user.department || 'Public'}</td>
                      <td className="p-3 text-slate-500">{user.location}</td>
                      <td className="p-3 text-right">
                        <span className="text-[11px] font-mono text-cyan-600 dark:text-cyan-400 font-semibold">
                          Read / Write / Dispatch
                        </span>
                      </td>
                    </tr>
                  ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AI Model Telemetry Tab */}
      {activeSubTab === 'ai_telemetry' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm font-mono flex items-center gap-2">
            <Cpu className="w-4 h-4 text-cyan-500" /> Google Gemini 2.5 Air Model Telemetry
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono">Server-Side API Endpoint</span>
              <p className="font-bold text-xs font-mono text-slate-900 dark:text-white">/api/ai/analyze</p>
              <span className="text-[10px] text-emerald-500 font-semibold">● 200 OK Active</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono">Average Model Response Latency</span>
              <p className="font-bold text-lg font-mono text-cyan-500">482 ms</p>
              <span className="text-[10px] text-slate-400">Gemini 2.5 Flash</span>
            </div>

            <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/60 dark:border-slate-800 space-y-1">
              <span className="text-[10px] text-slate-400 font-mono">Intervention Prompts Generated</span>
              <p className="font-bold text-lg font-mono text-slate-900 dark:text-white">1,420</p>
              <span className="text-[10px] text-emerald-500 font-semibold">99.8% Success Rate</span>
            </div>
          </div>
        </div>
      )}

      {/* Audit & Security Logs Tab */}
      {activeSubTab === 'audit' && (
        <div className="p-6 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md space-y-4">
          <h3 className="font-bold text-slate-900 dark:text-white text-sm font-mono flex items-center gap-2">
            <Shield className="w-4 h-4 text-purple-500" /> System Audit & Security Trail
          </h3>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-600 dark:text-slate-300">
              <thead className="bg-slate-50 dark:bg-slate-800/80 text-slate-400 uppercase font-mono text-[10px]">
                <tr>
                  <th className="p-3 rounded-l-xl">Timestamp</th>
                  <th className="p-3">Actor / Principal</th>
                  <th className="p-3">Event Type</th>
                  <th className="p-3">Resource / Endpoint</th>
                  <th className="p-3 rounded-r-xl text-right">Security Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800 font-mono text-[11px]">
                {[
                  { time: '2026-07-22 03:12:04', actor: 'admin.tech@gov.in', event: 'ROLE_UPDATE', target: 'User #USR-8812 (Promoted to Officer)', status: 'Success' },
                  { time: '2026-07-22 02:45:18', actor: 'system-cron-service', event: 'SENSOR_CALIBRATION_CHECK', target: 'Station #HYD-SEN-04', status: 'Success' },
                  { time: '2026-07-22 01:30:22', actor: 'cpcb_sync_agent', event: 'API_DATA_INGESTION', target: 'CPCB Feeds (120 stations)', status: 'Success' },
                  { time: '2026-07-21 23:15:00', actor: 'officer.hyderabad@gov.in', event: 'DISPATCH_INTERVENTION', target: 'Intervention #INT-402 (Anti-Smog Guns)', status: 'Success' },
                  { time: '2026-07-21 21:04:11', actor: 'sec-firewall-bot', event: 'RATE_LIMIT_ENFORCED', target: 'IP 182.74.22.10 (300 req/min)', status: 'Blocked' },
                ].map((log, idx) => (
                  <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-slate-800/40">
                    <td className="p-3 text-slate-400">{log.time}</td>
                    <td className="p-3 font-bold text-slate-800 dark:text-slate-200">{log.actor}</td>
                    <td className="p-3">
                      <span className="px-2 py-0.5 rounded bg-purple-500/10 text-purple-600 dark:text-purple-400 text-[10px] font-bold">
                        {log.event}
                      </span>
                    </td>
                    <td className="p-3 text-slate-500">{log.target}</td>
                    <td className="p-3 text-right font-bold">
                      <span className={log.status === 'Success' ? 'text-emerald-500' : 'text-rose-500'}>
                        {log.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};
