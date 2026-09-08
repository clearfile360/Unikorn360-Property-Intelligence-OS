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
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 font-bold">
              Field Operations & Verification
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              Mobile GPS Survey Workflow & Ground Truth Certifications
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            Field Verification Tasks
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            Active Assigned Tasks: {tasks.length}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Task List */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Field Task Queue</h3>
          </div>

          <div className="space-y-2.5">
            {tasks.map((task) => (
              <div
                key={task.id}
                onClick={() => setSelectedTask(task)}
                className={`p-3.5 rounded-xl border cursor-pointer transition ${
                  selectedTask?.id === task.id
                    ? 'border-teal-500 bg-teal-50/50 shadow-xs'
                    : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-xs font-bold text-teal-700">{task.task_number}</span>
                  <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded uppercase ${
                    task.status === 'VERIFIED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' :
                    task.status === 'IN_PROGRESS' ? 'bg-blue-50 text-blue-700 border border-blue-200' :
                    task.status === 'REJECTED' ? 'bg-red-50 text-red-700 border border-red-200' :
                    'bg-slate-100 text-slate-600 border border-slate-200'
                  }`}>
                    {task.status}
                  </span>
                </div>

                <div className="text-xs font-medium text-slate-900 mt-1 truncate">{task.property_address}</div>
                <div className="text-[11px] text-slate-500 mt-0.5 flex items-center gap-1">
                  <span>Assigned to:</span>
                  <span className="font-medium text-slate-700">{task.assigned_to_name}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Task Inspector & Mobile Verification Form */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-5">
          {selectedTask ? (
            <div className="space-y-5">
              
              {/* Task Header */}
              <div className="flex items-start justify-between pb-3 border-b border-slate-200">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-base font-bold text-teal-700">{selectedTask.task_number}</span>
                    <span className={`text-xs font-mono font-semibold px-2.5 py-0.5 rounded ${
                      selectedTask.priority === 'URGENT' ? 'bg-red-50 text-red-700 border border-red-200' : 'bg-blue-50 text-blue-700 border border-blue-200'
                    }`}>
                      {selectedTask.priority} PRIORITY
                    </span>
                  </div>
                  <h2 className="text-sm font-semibold text-slate-900 mt-1">{selectedTask.property_address}</h2>
                </div>

                <button
                  onClick={() => {
                    const prop = properties.find(p => p.id === selectedTask.property_id);
                    if (prop) onSelectProperty(prop);
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-medium transition cursor-pointer"
                >
                  View Property Card
                </button>
              </div>

              {/* Instructions / Notes */}
              <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-xs space-y-1">
                <div className="font-semibold text-slate-900">Surveyor Instructions:</div>
                <div className="text-slate-600">{selectedTask.notes}</div>
              </div>

              {/* Physical Observation Recording */}
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Field Survey Observations</h4>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Observed Usage</label>
                    <input
                      type="text"
                      value={observedUsage}
                      onChange={(e) => setObservedUsage(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Physical Floor Count</label>
                    <input
                      type="number"
                      value={observedFloors}
                      onChange={(e) => setObservedFloors(parseInt(e.target.value) || 1)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                    />
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Building Condition</label>
                    <select
                      value={observedCondition}
                      onChange={(e) => setObservedCondition(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-medium text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                    >
                      <option value="EXCELLENT">Excellent</option>
                      <option value="GOOD">Good</option>
                      <option value="FAIR">Fair</option>
                      <option value="POOR">Poor</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1 text-xs">Officer Field Remarks</label>
                  <textarea
                    rows={2}
                    value={officerRemarks}
                    onChange={(e) => setOfficerRemarks(e.target.value)}
                    placeholder="Enter physical building inspection details, floor tenancy, and ground truth notes..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2.5 text-xs text-slate-800 placeholder-slate-400 focus:outline-none focus:border-teal-500 focus:bg-white"
                  />
                </div>

                {/* Submit Actions */}
                <div className="flex items-center gap-3 pt-2">
                  <button
                    onClick={() => handleCompleteVerification('VERIFIED')}
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs transition disabled:opacity-40 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Certify Ground Truth (Verify)</span>
                  </button>

                  <button
                    onClick={() => handleCompleteVerification('REJECTED')}
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-semibold shadow-xs transition disabled:opacity-40 cursor-pointer"
                  >
                    <XCircle className="w-4 h-4" />
                    <span>Flag Non-Compliant / Reject</span>
                  </button>
                </div>

              </div>

            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              Select a verification task from the queue to start mobile survey.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
