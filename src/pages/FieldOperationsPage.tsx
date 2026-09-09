import React, { useState, useEffect } from 'react';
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
  Sparkles,
  Loader2,
  Navigation,
  Image as ImageIcon
} from 'lucide-react';

interface FieldOperationsPageProps {
  onSelectProperty: (property: any) => void;
}

export const FieldOperationsPage: React.FC<FieldOperationsPageProps> = ({ onSelectProperty }) => {
  const { tasks, updateTaskStatus, properties, error: contextError } = useProperties();
  const [selectedTask, setSelectedTask] = useState<VerificationTask | null>(tasks[0] || null);

  // Sync selected task if tasks array updates
  useEffect(() => {
    if (selectedTask) {
      const refreshed = tasks.find(t => t.id === selectedTask.id);
      if (refreshed) setSelectedTask(refreshed);
    } else if (tasks.length > 0) {
      setSelectedTask(tasks[0]);
    }
  }, [tasks]);

  // Field Officer Form inputs
  const [observedUsage, setObservedUsage] = useState('Commercial Retail');
  const [observedFloors, setObservedFloors] = useState<number>(3);
  const [observedCondition, setObservedCondition] = useState<'EXCELLENT' | 'GOOD' | 'FAIR' | 'POOR' | 'DILAPIDATED'>('GOOD');
  const [officerRemarks, setOfficerRemarks] = useState('');
  const [gpsCoordinates, setGpsCoordinates] = useState<{ lat: number | null; lon: number | null; accuracy: number | null }>({
    lat: null,
    lon: null,
    accuracy: null,
  });
  const [gpsLoading, setGpsLoading] = useState(false);
  const [gpsError, setGpsError] = useState<string | null>(null);
  const [capturedPhotos, setCapturedPhotos] = useState<string[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);

  const captureGPS = () => {
    if (!navigator.geolocation) {
      setGpsError('Geolocation is not supported by your browser.');
      return;
    }
    setGpsLoading(true);
    setGpsError(null);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setGpsCoordinates({
          lat: Number(pos.coords.latitude.toFixed(6)),
          lon: Number(pos.coords.longitude.toFixed(6)),
          accuracy: Math.round(pos.coords.accuracy),
        });
        setGpsLoading(false);
      },
      (err) => {
        console.warn('GPS capture notice:', err.message);
        setGpsError(`Could not obtain GPS lock (${err.message}). Defaulting to parcel centroid.`);
        setGpsLoading(false);
      },
      { enableHighAccuracy: true, timeout: 10000, maximumAge: 0 }
    );
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const file = files[0];
    const reader = new FileReader();
    reader.onload = (event) => {
      if (typeof event.target?.result === 'string') {
        setCapturedPhotos(prev => [...prev, event.target!.result as string]);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleStartInspection = async () => {
    if (!selectedTask) return;
    setIsSubmitting(true);
    setFormError(null);
    try {
      await updateTaskStatus(selectedTask.id, 'IN_PROGRESS');
    } catch (e: any) {
      setFormError(`Failed to transition task: ${e.message}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCompleteVerification = async (status: 'VERIFIED' | 'REJECTED') => {
    if (!selectedTask) return;
    setIsSubmitting(true);
    setFormError(null);

    const prop = properties.find(p => p.id === selectedTask.property_id);
    const finalLat = gpsCoordinates.lat || prop?.latitude || null;
    const finalLon = gpsCoordinates.lon || prop?.longitude || null;

    try {
      await updateTaskStatus(selectedTask.id, status, {
        actual_usage: observedUsage,
        actual_floors: observedFloors,
        actual_condition: observedCondition,
        gps_latitude: finalLat || undefined,
        gps_longitude: finalLon || undefined,
        gps_accuracy_meters: gpsCoordinates.accuracy || undefined,
        officer_remarks: officerRemarks || (status === 'VERIFIED' ? 'Field inspection completed and confirmed.' : 'Field inspection flagged discrepancies.'),
        photos: capturedPhotos,
        confirmed_anomalies: status === 'VERIFIED' ? [] : ['FIELD_DISCREPANCY_FLAGGED'],
      });
    } catch (e: any) {
      setFormError(`Failed to save verification: ${e.message}`);
    } finally {
      setIsSubmitting(false);
    }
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
              Mobile GPS Survey Workflow & Ground Truth Inspections
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            Field Verification Tasks
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-700 bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            Active Tasks: {tasks.length}
          </span>
        </div>
      </div>

      {formError && (
        <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 shrink-0 text-red-600" />
          <span>{formError}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Task List */}
        <div className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Field Task Queue</h3>
          </div>

          <div className="space-y-2.5 max-h-[600px] overflow-y-auto">
            {tasks.length === 0 ? (
              <div className="text-center py-8 text-xs text-slate-400">
                No active verification tasks assigned to this organization.
              </div>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => {
                    setSelectedTask(task);
                    setFormError(null);
                  }}
                  className={`p-3.5 rounded-xl border cursor-pointer transition ${
                    selectedTask?.id === task.id
                      ? 'border-teal-500 bg-teal-50/50 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-bold text-teal-700">{task.task_number || 'TSK-PENDING'}</span>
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
                  <div className="text-[11px] text-slate-500 mt-0.5 flex items-center justify-between">
                    <span>Priority: <strong className="text-slate-700">{task.priority}</strong></span>
                    <span>{task.due_date ? `Due ${task.due_date}` : ''}</span>
                  </div>
                </div>
              ))
            )}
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
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                      Status: {selectedTask.status}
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

              {/* Transition action: Start Inspection */}
              {selectedTask.status === 'ASSIGNED' && (
                <div className="p-3.5 bg-blue-50 border border-blue-200 rounded-xl flex items-center justify-between">
                  <div className="text-xs text-blue-900 font-medium">
                    This task is assigned and ready for field inspection.
                  </div>
                  <button
                    onClick={handleStartInspection}
                    disabled={isSubmitting}
                    className="px-3.5 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-xs font-semibold transition disabled:opacity-50 cursor-pointer"
                  >
                    Start Inspection (Mark In Progress)
                  </button>
                </div>
              )}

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
                      <option value="DILAPIDATED">Dilapidated</option>
                    </select>
                  </div>
                </div>

                {/* GPS Capture & Photo Upload */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* GPS */}
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-teal-600" />
                        Live Field GPS Capture
                      </span>
                      <button
                        type="button"
                        onClick={captureGPS}
                        disabled={gpsLoading}
                        className="px-2.5 py-1 rounded bg-teal-600 text-white font-medium text-[11px] hover:bg-teal-700 transition disabled:opacity-50 cursor-pointer"
                      >
                        {gpsLoading ? 'Acquiring...' : 'Capture GPS'}
                      </button>
                    </div>
                    {gpsCoordinates.lat ? (
                      <div className="text-[11px] text-slate-600 font-mono">
                        Lat: {gpsCoordinates.lat}, Lon: {gpsCoordinates.lon} (±{gpsCoordinates.accuracy}m)
                      </div>
                    ) : (
                      <div className="text-[11px] text-slate-400">
                        No live GPS captured yet. Click to record device coordinates.
                      </div>
                    )}
                    {gpsError && <div className="text-[10px] text-amber-600">{gpsError}</div>}
                  </div>

                  {/* Photo Upload */}
                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-semibold text-slate-800 flex items-center gap-1.5">
                        <Camera className="w-3.5 h-3.5 text-teal-600" />
                        Site Inspection Evidence
                      </span>
                      <label className="px-2.5 py-1 rounded bg-slate-200 text-slate-800 font-medium text-[11px] hover:bg-slate-300 transition cursor-pointer">
                        Add Photo
                        <input
                          type="file"
                          accept="image/*"
                          onChange={handlePhotoUpload}
                          className="hidden"
                        />
                      </label>
                    </div>
                    {capturedPhotos.length > 0 ? (
                      <div className="flex items-center gap-2 overflow-x-auto py-1">
                        {capturedPhotos.map((p, idx) => (
                          <img key={idx} src={p} alt="Evidence" className="w-10 h-10 rounded object-cover border border-slate-300" />
                        ))}
                      </div>
                    ) : (
                      <div className="text-[11px] text-slate-400">
                        No site photos attached. Upload field evidence photo.
                      </div>
                    )}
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
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <CheckCircle2 className="w-4 h-4" />}
                    <span>Certify Ground Truth (Verify)</span>
                  </button>

                  <button
                    onClick={() => handleCompleteVerification('REJECTED')}
                    disabled={isSubmitting}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-lg bg-red-50 hover:bg-red-100 border border-red-200 text-red-700 text-xs font-semibold shadow-xs transition disabled:opacity-40 cursor-pointer"
                  >
                    {isSubmitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <XCircle className="w-4 h-4" />}
                    <span>Flag Non-Compliant / Reject</span>
                  </button>
                </div>

              </div>

            </div>
          ) : (
            <div className="text-center py-12 text-slate-400 text-xs">
              Select a verification task from the queue to view details or record mobile survey results.
            </div>
          )}
        </div>

      </div>

    </div>
  );
};

