import React, { useState } from 'react';
import {
  Truck,
  UserCheck,
  CheckCircle2,
  Clock,
  AlertTriangle,
  Plus,
  Search,
  Filter,
  FileText,
  MapPin,
  Camera,
  X,
  Send,
} from 'lucide-react';
import { MOCK_FIELD_TASKS } from '../../data/mockData';
import { FieldTask } from '../../types';

interface InspectionManagementViewProps {
  currentCity: string;
}

export const InspectionManagementView: React.FC<InspectionManagementViewProps> = ({ currentCity }) => {
  const [tasks, setTasks] = useState<FieldTask[]>(MOCK_FIELD_TASKS);
  const [filterStatus, setFilterStatus] = useState<string>('All');
  const [isCreatingModal, setIsCreatingModal] = useState(false);

  // New task form state
  const [newTitle, setNewTitle] = useState('');
  const [newOfficer, setNewOfficer] = useState('');
  const [newLocation, setNewLocation] = useState('');
  const [newPriority, setNewPriority] = useState<'Urgent' | 'High' | 'Medium' | 'Routine'>('High');
  const [newDescription, setNewDescription] = useState('');

  const handleCreateTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newOfficer || !newLocation) return;

    const newTask: FieldTask = {
      id: `TSK-${Date.now().toString().slice(-3)}`,
      title: newTitle,
      officerName: newOfficer,
      officerRole: 'Field Enforcement Officer',
      location: newLocation,
      priority: newPriority,
      status: 'Pending',
      dueDate: 'Today, 18:00',
      description: newDescription || 'Standard environmental compliance inspection task.',
    };

    setTasks([newTask, ...tasks]);
    setIsCreatingModal(false);
    setNewTitle('');
    setNewOfficer('');
    setNewLocation('');
    setNewDescription('');
  };

  const handleStatusChange = (id: string, newStatus: 'Pending' | 'In Inspection' | 'Resolved') => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, status: newStatus } : t))
    );
  };

  const filteredTasks = tasks.filter((t) => {
    if (filterStatus === 'All') return true;
    return t.status === filterStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in font-sans">
      {/* Header Banner */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 text-xs font-bold font-mono">
            <Truck className="w-3.5 h-3.5" />
            FIELD ENFORCEMENT & INSPECTION QUEUE
          </div>
          <h2 className="text-xl font-extrabold text-white font-mono mt-2">
            Inspection Management & GPS Officer Dispatch ({currentCity})
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Assign environmental inspectors to hotspot zones, verify photographic evidence, and track compliance resolution.
          </p>
        </div>

        <button
          onClick={() => setIsCreatingModal(true)}
          className="px-4 py-2.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:brightness-110 text-white font-bold text-xs font-mono shadow-lg shadow-blue-600/30 transition-all flex items-center gap-1.5 self-start md:self-auto"
        >
          <Plus className="w-4 h-4" /> Create New Field Task
        </button>
      </div>

      {/* Task Queue Filters & List */}
      <div className="bg-[#12192b] border border-slate-800/90 rounded-3xl p-6 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <FileText className="w-4 h-4 text-blue-400" />
            <h3 className="text-sm font-bold text-white font-mono">Active Inspections Queue</h3>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            {['All', 'Pending', 'In Inspection', 'Resolved'].map((st) => (
              <button
                key={st}
                onClick={() => setFilterStatus(st)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all ${
                  filterStatus === st
                    ? 'bg-blue-600 text-white'
                    : 'bg-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                {st}
              </button>
            ))}
          </div>
        </div>

        {/* Tasks List */}
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-slate-700 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-mono text-xs font-bold text-blue-400">{task.id}</span>
                  <span className="text-sm font-bold text-white">{task.title}</span>
                  <span
                    className={`px-2.5 py-0.5 rounded text-[10px] font-bold font-mono uppercase ${
                      task.priority === 'Urgent'
                        ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                        : 'bg-amber-500/20 text-amber-400 border border-amber-500/30'
                    }`}
                  >
                    {task.priority}
                  </span>
                </div>

                <p className="text-xs text-slate-400">{task.description}</p>

                <div className="flex items-center gap-4 text-[11px] text-slate-400 font-mono pt-1">
                  <span className="flex items-center gap-1">
                    <UserCheck className="w-3.5 h-3.5 text-cyan-400" /> {task.officerName}
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-rose-400" /> {task.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" /> {task.dueDate}
                  </span>
                </div>
              </div>

              {/* Status Selector Button Group */}
              <div className="flex items-center gap-2 shrink-0 border-t md:border-t-0 pt-3 md:pt-0 border-slate-800">
                {(['Pending', 'In Inspection', 'Resolved'] as const).map((s) => (
                  <button
                    key={s}
                    onClick={() => handleStatusChange(task.id, s)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold font-mono transition-all ${
                      task.status === s
                        ? s === 'Resolved'
                          ? 'bg-emerald-600 text-white'
                          : s === 'In Inspection'
                          ? 'bg-amber-500 text-white'
                          : 'bg-blue-600 text-white'
                        : 'bg-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Task Modal */}
      {isCreatingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div className="bg-[#12192b] border border-slate-800 rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="font-bold text-white font-mono text-sm flex items-center gap-2">
                <Truck className="w-4 h-4 text-blue-400" /> Assign New Field Inspection Task
              </h3>
              <button onClick={() => setIsCreatingModal(false)} className="text-slate-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateTask} className="space-y-4 text-xs font-sans">
              <div className="space-y-1">
                <label className="text-slate-300 font-bold font-mono">Task Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Audit Stack Emissions at Wazirpur Unit 14"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-slate-300 font-bold font-mono">Assigned Inspector *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Inspector Rajesh Verma"
                    value={newOfficer}
                    onChange={(e) => setNewOfficer(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-slate-300 font-bold font-mono">Priority Level</label>
                  <select
                    value={newPriority}
                    onChange={(e) => setNewPriority(e.target.value as any)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                  >
                    <option value="Urgent">Urgent</option>
                    <option value="High">High</option>
                    <option value="Medium">Medium</option>
                    <option value="Routine">Routine</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold font-mono">Location / Zone *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Anand Vihar ISBT Gate 2"
                  value={newLocation}
                  onChange={(e) => setNewLocation(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="space-y-1">
                <label className="text-slate-300 font-bold font-mono">Inspection Scope / Instructions</label>
                <textarea
                  rows={3}
                  placeholder="Describe required compliance checks and required evidence photos..."
                  value={newDescription}
                  onChange={(e) => setNewDescription(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCreatingModal(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 font-bold"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 text-white font-bold flex items-center gap-1.5 shadow-md"
                >
                  <Send className="w-3.5 h-3.5" /> Dispatch Inspector
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
