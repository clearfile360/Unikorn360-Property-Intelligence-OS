import React, { useState } from 'react';
import { useProperties } from '../context/PropertyContext';
import { VerificationTask } from '../types';
import { 
  UserCheck, 
  MapPin, 
  Camera, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  AlertTriangle,
  Building,
  Upload,
  Send,
  Sparkles
} from 'lucide-react';

interface FieldOperationsPageProps {
  onSelectProperty: (property: any) => void;
}

export const FieldOperationsPage: React.FC<FieldOperationsPageProps> = ({ onSelectProperty }) => {
  const { tasks, updateTaskStatus, properties } = useProperties();
  const [selectedTask, setSelectedTask] = useState<VerificationTask | null>(tasks[0] || null);

  // Field Officer Form inputs
  const [observedUsage, setObservedUsage] = useState('Commercial Retail');
  const [observedFloors, setObservedFloors] = useState<number>(3);
  const [observedCondition, setObservedCondition] = useState<'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' | 'DILAPIDATED'>('GOOD');
  const [officerRemarks, setOfficerRemarks] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleCompleteVerification = (status: 'VERIFIED' | 'REJECTED') => {
    if (!selectedTask) return;
    setIsSubmitting(true);

    setTimeout(() => {
      updateTaskStatus(selectedTask.id, status, {
        actual_usage: observedUsage,
        actual_floors: observedFloors,
        actual_condition: observedCondition,
        gps_latitude: 13.0362,
        gps_longitude: 80.2681,
        gps_accuracy_meters: 2.8,
        officer_remarks: officerRemarks || 'Field inspection conducted with calibrated GPS survey unit.',
        photos: ['https://images.unsplash.com/photo-1577495508048-b635879837f1?w=400&auto=format&fit=crop&q=80'],
        confirmed_anomalies: status === 'VERIFIED' ? ['anom-01'] : [],
      });

      setSelectedTask(prev => prev ? { ...prev, status } : null);
      setIsSubmitting(false);
    }, 800);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#1F1F1F]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#3ECF8E] bg-[#102518] px-2 py-0.5 rounded border border-emerald-900/50">
              Field Operations & Verification
            </span>
            <span className="text-[11px] font-medium text-[#888888]">
              Mobile GPS Survey Workflow & Ground Truth Certifications
            </span>
          </div>
          <h1 className="text-3xl font-serif text-white tracking-tight mt-1" style={{ fontFamily: 'Georgia, serif' }}>
            Field Verification Tasks
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-white bg-[#111111] px-3 py-1.5 rounded-lg border border-[#1F1F1F]">
            Active Assigned Tasks: {tasks.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Task List */}
        <div className="bg-[#0C0C0C] rounded-xl border border-[#1F1F1F] p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-[#1F1F1F]">
            <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Field Task Queue</h3>
          </div>

          <div className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className={`p-3.5 rounded-xl border cursor-pointer transition ${
                  selectedTask?.id === task.id
                    ? 'border-[#3ECF8E] bg-[#161616] shadow-sm'
                    : 'border-[#1F1F1F] hover:border-[#333333] bg-[#111111]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-[#3ECF8E]">{task.task_number}</span>
                  <span className={`text-[10px] font-mono px-2 py-0.5 rounded uppercase ${
                    task.status === 'VERIFIED' ? 'bg-[#102518] text-[#3ECF8E] border border-emerald-900/50' :
                    task.status === 'IN_PROGRESS' ? 'bg-[#101C2B] text-blue-400 border border-blue-900/50' :
                    task.status === 'REJECTED' ? 'bg-[#251010] text-red-400 border border-red-900/50' :
                    'bg-[#161616] text-[#888888] border border-[#222222]'
                  }`}>
                    {task.status}
                  </span>
                </div>

                <div className="text-xs font-medium text-white mt-1 truncate">{task.property_address}</div>
                <div className="text-[11px] text-[#888888] mt-0.5 flex items-center gap-1">
                  <span>Assigned to:</span>
                  <span className="font-medium text-[#D0D0D0]">{task.assigned_to_name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Inspector & Mobile Verification Form */}
        <div className="lg:col-span-2 bg-[#0C0C0C] rounded-xl border border-[#1F1F1F] p-6 shadow-sm space-y-5">
          {selectedTask ? (
            <div className="space-y-5">
              
              {/* Task Header */}
              <div className="flex items-start justify-between pb-3 border-b border-[#1F1F1F]">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-base font-bold text-[#3ECF8E]">{selectedTask.task_number}</span>
                    <span className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded ${
                      selectedTask.priority === 'URGENT' ? 'bg-[#251010] text-red-400 border border-red-900/50' : 'bg-[#101C2B] text-blue-400 border border-blue-900/50'
                    }`}>
                      {selectedTask.priority} PRIORITY
                    </span>
                  </div>
                  <h2 className="text-sm font-semibold text-white mt-1">{selectedTask.property_address}</h2>
                </div>

                <button
                  onClick={() => {
                    const prop = properties.find(p => p.id === selectedTask.property_id);
                    if (prop) onSelectProperty(prop);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-[#111111] hover:bg-[#1A1A1A] border border-[#1F1F1F] text-white text-xs font-medium transition cursor-pointer"
                >
                  View Property Card
                </button>
              </div>

              {/* Instructions / Notes */}
              <div className="p-3.5 bg-[#111111] rounded-xl border border-[#1F1F1F] text-xs space-y-1">
                <div className="font-semibold text-white">Surveyor Instructions:</div>
                <div className="text-[#888888]">{selectedTask.notes}</div>
              </div>

              {/* Physical Observation Recording */}
              <div className="space-y-4">
                <h4 className="text-xs font-semibold text-white uppercase tracking-wider">Field Survey Observations</h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-[#888888] font-medium mb-1">Observed Usage</label>
                    <input
                      type="text"
                      value={observedUsage}
                      onChange={(e) => setObservedUsage(e.target.value)}
                      className="w-full bg-[#111111] border border-[#1F1F1F] rounded-lg p-2 font-medium text-white focus:outline-none focus:border-[#3ECF8E]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#888888] font-medium mb-1">Physical Floor Count</label>
                    <input
                      type="number"
                      value={observedFloors}
                      onChange={(e) => setObservedFloors(parseInt(e.target.value) || 1)}
                      className="w-full bg-[#111111] border border-[#1F1F1F] rounded-lg p-2 font-medium text-white focus:outline-none focus:border-[#3ECF8E]"
                    />
                  </div>

                  <div>
                    <label className="block text-[#888888] font-medium mb-1">Building Condition</label>
                    <select
                      value={observedCondition}
                      onChange={(e) => setObservedCondition(e.target.value as any)}
                      className="w-full bg-[#111111] border border-[#1F1F1F] rounded-lg p-2 font-medium text-white focus:outline-none focus:border-[#3ECF8E]"
                    >
                      <option value="EXCELLENT">Excellent</option>
                      <option value="GOOD">Good</option>
                      <option value="FAIR">Fair</option>
                      <option value="POOR">Poor</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[#888888] font-medium mb-1 text-xs">Officer Field Remarks</label>
                  <textarea
                    rows={2}
                    value={officerRemarks}
                    onChange={(e) => setOfficerRemarks(e.target.value)}
                    placeholder="Enter physical building inspection details, floor tenancy, and ground truth notes..."
                    className="w-full bg-[#111111] border border-[#1F1F1F] rounded-lg p-2.5 text-xs text-white placeholder-[#555555] focus:outline-none focus:border-[#3ECF8E]"
                  />
                </div>

                {/* Submit Actions */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => handleCompleteVerification('VERIFIED')}
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#3ECF8E] hover:bg-[#34b87d] text-black text-xs font-semibold shadow-sm transition disabled:opacity-40 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Certify Ground Truth (Verify)</span>
                  </button>

                  <button
                    onClick={() => handleCompleteVerification('REJECTED')}
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-[#2A1515] hover:bg-[#351A1A] border border-red-900/60 text-red-400 text-xs font-semibold shadow-sm transition disabled:opacity-40 cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Flag Non-Compliant / Reject</span>
                  </button>
                </div>

              </div>

            </div>
          ) : (
            <div className="text-center py-12 text-[#555555] text-xs">
              Select a verification task from the queue to start mobile survey.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
