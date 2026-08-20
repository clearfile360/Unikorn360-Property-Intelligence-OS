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
    <div className="p-6 max-w-7xl mx-auto space-y-6 animate-in fade-in">
      
      {/* Top Banner & Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#1F1F1F]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#3ECF8E] bg-[#111111] px-2.5 py-0.5 rounded border border-[#1F1F1F]">
              Executive Overview
            </span>
            <span className="text-[11px] text-[#666666]">
              Tamil Nadu Geospatial & Municipal Assessment
            </span>
          </div>
          <h1 className="text-3xl font-serif text-white tracking-tight mt-1.5" style={{ fontFamily: 'Georgia, serif' }}>
            Property Intelligence Dashboard
          </h1>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            onClick={() => onNavigate('gis-explorer')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#111111] hover:bg-[#181818] text-[#E0E0E0] text-xs font-semibold border border-[#222222] shadow-sm transition cursor-pointer"
          >
            <Globe className="w-3.5 h-3.5 text-[#3ECF8E]" />
            <span>TNGIS Map Explorer</span>
          </button>

          <button
            onClick={() => onNavigate('data-reconciliation')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-md bg-[#3ECF8E] hover:bg-[#3ECF8E]/90 text-black text-xs font-bold shadow-sm transition cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 text-black" />
            <span>Run Reconciliation</span>
          </button>
        </div>
      </div>

      {/* KPI Cards Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-[#0C0C0C] rounded-xl p-5 border border-[#1F1F1F] shadow-sm hover:border-[#2A2A2A] transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#666666] uppercase tracking-[0.2em]">Total Properties</span>
            <Building2 className="w-4 h-4 text-[#3ECF8E]" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-serif text-white" style={{ fontFamily: 'Georgia, serif' }}>{totalProperties.toLocaleString('en-IN')}</span>
            <span className="text-[10px] text-[#3ECF8E] font-mono font-bold">Active DB</span>
          </div>
          <div className="text-[11px] text-[#666666] mt-1">Across 5 Tamil Nadu Districts</div>
        </div>

        <div className="bg-[#0C0C0C] rounded-xl p-5 border border-[#2A1818] shadow-sm hover:border-red-900/50 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-red-400 uppercase tracking-[0.2em]">High Priority Review</span>
            <ShieldAlert className="w-4 h-4 text-red-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-serif text-red-400" style={{ fontFamily: 'Georgia, serif' }}>{highRiskCount}</span>
            <span className="text-[10px] text-red-400/80 font-mono font-bold">Score &ge; 50</span>
          </div>
          <div className="text-[11px] text-[#888888] mt-1">Immediate verification required</div>
        </div>

        <div className="bg-[#0C0C0C] rounded-xl p-5 border border-[#2A2415] shadow-sm hover:border-amber-900/50 transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-[0.2em]">Active Anomalies</span>
            <AlertTriangle className="w-4 h-4 text-amber-400" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-serif text-amber-400" style={{ fontFamily: 'Georgia, serif' }}>{anomaliesCount}</span>
            <span className="text-[10px] text-amber-400/80 font-mono font-bold">{Math.round((anomaliesCount / totalProperties) * 100)}% assets</span>
          </div>
          <div className="text-[11px] text-[#888888] mt-1">Area, Duplicate & Admin Conflicts</div>
        </div>

        <div className="bg-[#0C0C0C] rounded-xl p-5 border border-[#1F1F1F] shadow-sm hover:border-[#2A2A2A] transition">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-bold text-[#666666] uppercase tracking-[0.2em]">Field Verification</span>
            <FileCheck className="w-4 h-4 text-[#3ECF8E]" />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-3xl font-serif text-white" style={{ fontFamily: 'Georgia, serif' }}>{verifiedCount}</span>
            <span className="text-[10px] text-[#888888] font-mono">({pendingVerificationCount} Pending)</span>
          </div>
          <div className="text-[11px] text-[#666666] mt-1">Certified ground truth records</div>
        </div>
      </div>

      {/* Grid: Anomaly Categories vs Operational Benchmark */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Anomaly Distribution */}
        <div className="lg:col-span-2 bg-[#0C0C0C] rounded-xl border border-[#1F1F1F] p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1F1F1F]">
            <div className="flex items-center gap-2">
              <ShieldAlert className="w-4 h-4 text-red-400" />
              <h3 className="text-[11px] font-bold text-white uppercase tracking-[0.2em]">Spatial & Assessment Anomaly Breakdown</h3>
            </div>
            <button
              onClick={() => onNavigate('properties-high-priority')}
              className="text-xs text-[#3ECF8E] hover:text-[#3ECF8E]/80 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3 h-3" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="p-4 bg-[#111111] rounded-lg border border-[#1F1F1F]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#D0D0D0]">Area Discrepancies</span>
                <span className="text-sm font-serif font-bold text-red-400">{areaMismatches}</span>
              </div>
              <div className="w-full bg-[#1A1A1A] h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-red-500 h-full rounded-full" style={{ width: `${(areaMismatches / (anomaliesCount || 1)) * 100}%` }} />
              </div>
              <p className="text-[11px] text-[#666666] mt-2">GIS built-up footprint exceeds municipal ledger assessment area.</p>
            </div>

            <div className="p-4 bg-[#111111] rounded-lg border border-[#1F1F1F]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#D0D0D0]">Duplicate Candidates</span>
                <span className="text-sm font-serif font-bold text-amber-400">{duplicateCandidates}</span>
              </div>
              <div className="w-full bg-[#1A1A1A] h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-amber-500 h-full rounded-full" style={{ width: `${(duplicateCandidates / (anomaliesCount || 1)) * 100}%` }} />
              </div>
              <p className="text-[11px] text-[#666666] mt-2">Identical spatial coordinates or door numbers with multiple ledger accounts.</p>
            </div>

            <div className="p-4 bg-[#111111] rounded-lg border border-[#1F1F1F]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#D0D0D0]">Unmatched Physical Assets</span>
                <span className="text-sm font-serif font-bold text-purple-400">{recordMismatches}</span>
              </div>
              <div className="w-full bg-[#1A1A1A] h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-purple-500 h-full rounded-full" style={{ width: `${(recordMismatches / (anomaliesCount || 1)) * 100}%` }} />
              </div>
              <p className="text-[11px] text-[#666666] mt-2">GIS cadastral building detected without linked municipal tax record.</p>
            </div>

            <div className="p-4 bg-[#111111] rounded-lg border border-[#1F1F1F]">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold text-[#D0D0D0]">Administrative Mismatch</span>
                <span className="text-sm font-serif font-bold text-blue-400">{adminConflicts}</span>
              </div>
              <div className="w-full bg-[#1A1A1A] h-1.5 rounded-full mt-2.5 overflow-hidden">
                <div className="bg-blue-500 h-full rounded-full" style={{ width: `${(adminConflicts / (anomaliesCount || 1)) * 100}%` }} />
              </div>
              <p className="text-[11px] text-[#666666] mt-2">Property record ward code conflicts with TNGIS statutory boundary.</p>
            </div>
          </div>
        </div>

        {/* Certified Ground Truth & Accuracy Card */}
        <div className="bg-[#0C0C0C] rounded-xl border border-[#1F1F1F] p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-[#1F1F1F]">
            <div className="flex items-center gap-2">
              <Activity className="w-4 h-4 text-[#3ECF8E]" />
              <h3 className="text-[11px] font-bold text-white uppercase tracking-[0.2em]">AI Matching Accuracy</h3>
            </div>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1A1A1A] text-[#3ECF8E] border border-[#2A2A2A]">Certified</span>
          </div>

          <div className="space-y-3.5 text-xs">
            <div className="flex items-center justify-between">
              <span className="text-[#888888]">Matching Precision</span>
              <span className="font-mono font-bold text-white">{(groundTruthScenario.metrics.precision * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#888888]">Anomaly Recall Rate</span>
              <span className="font-mono font-bold text-white">{(groundTruthScenario.metrics.recall * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#888888]">F1-Score Benchmark</span>
              <span className="font-mono font-bold text-white">{(groundTruthScenario.metrics.f1_score * 100).toFixed(1)}%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-[#888888]">Overall Accuracy</span>
              <span className="font-mono font-bold text-[#3ECF8E]">{(groundTruthScenario.metrics.accuracy * 100).toFixed(1)}%</span>
            </div>

            <div className="pt-3.5 border-t border-[#1F1F1F] text-[11px] text-[#666666] leading-relaxed">
              Trained on {groundTruthScenario.total_properties.toLocaleString()} ground-truth municipal audit records with known physical verifications.
            </div>
          </div>
        </div>

      </div>

      {/* High Priority Properties Table Widget */}
      <div className="bg-[#0C0C0C] rounded-xl border border-[#1F1F1F] shadow-sm overflow-hidden">
        <div className="p-4 border-b border-[#1F1F1F] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-[#3ECF8E]" />
            <h3 className="text-[11px] font-bold text-white uppercase tracking-[0.2em]">High-Priority Properties Awaiting Review</h3>
          </div>
          <button
            onClick={() => onNavigate('properties-all')}
            className="text-xs text-[#3ECF8E] hover:text-[#3ECF8E]/80 font-semibold flex items-center gap-1 cursor-pointer"
          >
            <span>Explore All Properties</span>
            <ArrowUpRight className="w-3 h-3" />
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="bg-[#111111] text-[#666666] uppercase font-semibold border-b border-[#1F1F1F] tracking-wider text-[10px]">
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
            <tbody className="divide-y divide-[#181818] text-[#D0D0D0]">
              {properties.filter(p => p.intelligence_score >= 45).slice(0, 5).map((prop) => (
                <tr key={prop.id} className="hover:bg-[#141414] transition">
                  <td className="py-3 px-4 font-mono font-bold text-[#3ECF8E]">{prop.unikorn_property_id}</td>
                  <td className="py-3 px-4 max-w-xs truncate text-white">{prop.address}</td>
                  <td className="py-3 px-4 font-medium text-[#B0B0B0]">{prop.owner_name}</td>
                  <td className="py-3 px-4">
                    <span className="font-mono font-bold text-red-400 bg-[#251010] px-2 py-0.5 rounded border border-red-900/50">
                      {prop.intelligence_score}/100
                    </span>
                  </td>
                  <td className="py-3 px-4 text-[#888888] max-w-xs truncate">
                    {prop.anomalies[0]?.title || 'Multi-factor Review'}
                  </td>
                  <td className="py-3 px-4">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#161616] border border-[#222222] text-[#A0A0A0]">
                      {prop.verification_status}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      onClick={() => onSelectProperty(prop)}
                      className="px-2.5 py-1 rounded bg-[#161616] hover:bg-[#202020] text-white border border-[#262626] font-semibold text-[11px] transition cursor-pointer"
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
