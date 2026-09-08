import React from 'react';
import { useProperties } from '../context/PropertyContext';
import { 
  Building2, 
  ShieldAlert, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Activity, 
  MapPin, 
  TrendingUp, 
  ArrowUpRight,
  Database,
  FileCheck,
  Zap,
  Globe
} from 'lucide-react';

interface DashboardPageProps {
  onNavigate: (tab: string) => void;
  onSelectProperty: (property: any) => void;
}

export const DashboardPage: React.FC<DashboardPageProps> = ({ onNavigate, onSelectProperty }) => {
  const { properties, tasks, importedRecords, groundTruthScenario } = useProperties();

  const totalProperties = properties.length;
  const highRiskCount = properties.filter(p => p.intelligence_score >= 50).length;
  const anomaliesCount = properties.filter(p => p.anomalies.length > 0).length;
  const verifiedCount = properties.filter(p => p.verification_status === 'VERIFIED').length;
  const pendingVerificationCount = properties.filter(p => p.verification_status === 'PENDING' || p.verification_status === 'ASSIGNED').length;

  const areaMismatches = properties.filter(p => p.anomalies.some(a => a.type === 'AREA_MISMATCH')).length;
  const duplicateCandidates = properties.filter(p => p.anomalies.some(a => a.type === 'DUPLICATE_CANDIDATE')).length;
  const recordMismatches = properties.filter(p => p.anomalies.some(a => a.type === 'RECORD_MISMATCH')).length;
  const adminConflicts = properties.filter(p => p.anomalies.some(a => a.type === 'ADMINISTRATIVE_MISMATCH')).length;

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-in fade-in text-slate-800">
      
      {/* Top Banner & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-wider text-teal-800 bg-teal-50 px-2.5 py-0.5 rounded border border-teal-200">
              Executive Overview
            </span>
            <span className="text-[11px] text-slate-500 font-medium">
              Tamil Nadu Geospatial & Municipal Spatial Assessment
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1.5">
            Property Intelligence Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigate('gis-explorer')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-white hover:bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200 shadow-sm transition cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-teal-600" />
            <span>TNGIS Map Explorer</span>
          </button>

          <button
            onClick={() => onNavigate('data-reconciliation')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-white" />
            <span>Run Reconciliation</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:border-slate-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Total Properties</span>
            <div className="p-1.5 bg-teal-50 rounded-lg text-teal-600 border border-teal-100">
              <Building2 className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{totalProperties.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-teal-700 bg-teal-50 px-1.5 py-0.5 rounded font-mono font-bold">Active DB</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1 font-medium">Across 5 Tamil Nadu Districts</div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-red-200 shadow-sm hover:border-red-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-red-600 uppercase tracking-wider">High Priority Review</span>
            <div className="p-1.5 bg-red-50 rounded-lg text-red-600 border border-red-100">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-red-600">{highRiskCount}</span>
            <span className="text-[10px] text-red-700 bg-red-50 px-1.5 py-0.5 rounded font-mono font-bold">Score &ge; 50</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1 font-medium">Immediate verification required</div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-amber-200 shadow-sm hover:border-amber-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-amber-700 uppercase tracking-wider">Active Anomalies</span>
            <div className="p-1.5 bg-amber-50 rounded-lg text-amber-600 border border-amber-100">
              <AlertTriangle className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-amber-700">{anomaliesCount}</span>
            <span className="text-[10px] text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded font-mono font-bold">{Math.round((anomaliesCount / totalProperties) * 100)}% assets</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1 font-medium">Area, Duplicate & Boundary Gaps</div>
        </div>

        <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-sm hover:border-slate-300 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">Field Verification</span>
            <div className="p-1.5 bg-teal-50 rounded-lg text-teal-600 border border-teal-100">
              <FileCheck className="w-4 h-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-bold text-slate-900">{verifiedCount}</span>
            <span className="text-[10px] text-slate-500 font-mono">({pendingVerificationCount} Pending)</span>
          </div>
          <div className="text-[11px] text-slate-500 mt-1 font-medium">Certified ground truth records</div>
        </div>
      </div>

      {/* Grid: Anomaly Categories vs Operational Benchmark */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Anomaly Distribution */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-500" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Spatial & Assessment Anomaly Breakdown</h3>
            </div>
            <button
              onClick={() => onNavigate('properties-high-priority')}
              className="text-xs text-teal-700 hover:text-teal-900 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">Area Discrepancies</span>
                <span className="text-sm font-bold text-red-600">{areaMismatches}</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-red-500 h-full rounded-full" style={{ width: `${(areaMismatches / (anomaliesCount || 1)) * 100}%` }} />
              </div>
              <p className="text-[11px] text-slate-500 mt-2">GIS built-up footprint exceeds municipal ledger assessment area.</p>
            </div>

            <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">Duplicate Candidates</span>
                <span className="text-sm font-bold text-amber-600">{duplicateCandidates}</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: `${(duplicateCandidates / (anomaliesCount || 1)) * 100}%` }} />
              </div>
              <p className="text-[11px] text-slate-500 mt-2">Identical spatial coordinates or door numbers with multiple ledger accounts.</p>
            </div>

            <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">Unmatched Physical Assets</span>
                <span className="text-sm font-bold text-indigo-600">{recordMismatches}</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-indigo-500 h-full rounded-full" style={{ width: `${(recordMismatches / (anomaliesCount || 1)) * 100}%` }} />
              </div>
              <p className="text-[11px] text-slate-500 mt-2">GIS cadastral building detected without linked municipal tax record.</p>
            </div>

            <div className="p-4 bg-slate-50/80 rounded-xl border border-slate-200">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-800">Administrative Mismatch</span>
                <span className="text-sm font-bold text-teal-600">{adminConflicts}</span>
              </div>
              <div className="w-full bg-slate-200 h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-teal-500 h-full rounded-full" style={{ width: `${(adminConflicts / (anomaliesCount || 1)) * 100}%` }} />
              </div>
              <p className="text-[11px] text-slate-500 mt-2">Property record ward code conflicts with TNGIS statutory boundary.</p>
            </div>
          </div>
        </div>

        {/* Certified Ground Truth & Accuracy Card */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-teal-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">AI Matching Accuracy</h3>
            </div>
            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">Certified</span>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Matching Precision</span>
              <span className="font-mono font-bold text-slate-900">{(groundTruthScenario.metrics.precision * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Anomaly Recall Rate</span>
              <span className="font-mono font-bold text-slate-900">{(groundTruthScenario.metrics.recall * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">F1-Score Benchmark</span>
              <span className="font-mono font-bold text-slate-900">{(groundTruthScenario.metrics.f1_score * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Overall Accuracy</span>
              <span className="font-mono font-bold text-teal-700">{(groundTruthScenario.metrics.accuracy * 100).toFixed(1)}%</span>
            </div>

            <div className="pt-3.5 border-t border-slate-100 text-[11px] text-slate-500 leading-relaxed">
              Trained on {groundTruthScenario.total_properties.toLocaleString()} ground-truth municipal audit records with known physical verifications.
            </div>
          </div>
        </div>

      </div>

      {/* High Priority Properties Table Widget */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-teal-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">High-Priority Properties Awaiting Review</h3>
          </div>
          <button
            onClick={() => onNavigate('properties-all')}
            className="text-xs text-teal-700 hover:text-teal-900 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span>Explore All Properties</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200 tracking-wider text-[10px]">
              <tr>
                <th className="py-3 px-4">Property ID</th>
                <th className="py-3 px-4">Address / Ward</th>
                <th className="py-3 px-4">Owner Name</th>
                <th className="py-3 px-4">Priority Score</th>
                <th className="py-3 px-4">Primary Anomaly</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-slate-700">
              {properties.filter(p => p.intelligence_score >= 45).slice(0, 5).map((prop) => (
                <tr key={prop.id} className="hover:bg-slate-50/80 transition">
                  <td className="py-3 px-4 font-mono font-bold text-teal-700">{prop.unikorn_property_id}</td>
                  <td className="py-3 px-4 max-w-xs truncate text-slate-900 font-medium">{prop.address}</td>
                  <td className="py-3 px-4 text-slate-600">{prop.owner_name}</td>
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-red-700 bg-red-50 px-2 py-0.5 rounded border border-red-200">
                      {prop.intelligence_score}/100
                    </span>
                  </td>
                  <td className="py-3 px-4 text-slate-500 max-w-xs truncate">
                    {prop.anomalies[0]?.title || 'Multi-factor Review'}
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-100 border border-slate-200 text-slate-700">
                      {prop.verification_status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onSelectProperty(prop)}
                      className="px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 font-semibold text-[11px] transition cursor-pointer"
                    >
                      View Card
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
