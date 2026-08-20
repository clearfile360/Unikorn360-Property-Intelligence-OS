import React, { useState } from 'react';
import { useProperties } from '../context/PropertyContext';
import { Property } from '../types';
import { 
  FileText, 
  Download, 
  Printer, 
  CheckCircle2, 
  ShieldAlert, 
  Building2, 
  MapPin, 
  Compass, 
  Calendar,
  Share2
} from 'lucide-react';

interface ReportsPageProps {
  initialProperty?: Property | null;
  onSelectProperty: (property: any) => void;
}

export const ReportsPage: React.FC<ReportsPageProps> = ({ initialProperty, onSelectProperty }) => {
  const { properties } = useProperties();
  const [selectedReportProperty, setSelectedReportProperty] = useState<Property>(
    initialProperty || properties[0]
  );

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#1F1F1F]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#3ECF8E] bg-[#102518] px-2 py-0.5 rounded border border-emerald-900/50">
              Audit & Compliance Documentation
            </span>
            <span className="text-[11px] font-medium text-[#888888]">
              Certified Spatial Intelligence Briefing
            </span>
          </div>
          <h1 className="text-3xl font-serif text-white tracking-tight mt-1" style={{ fontFamily: 'Georgia, serif' }}>
            Property Intelligence Reports
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#111111] hover:bg-[#1A1A1A] text-white text-xs font-semibold border border-[#1F1F1F] shadow-sm transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>

          <button
            onClick={() => alert('PDF export generated.')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#3ECF8E] hover:bg-[#34b87d] text-black text-xs font-semibold shadow-sm transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Certified PDF</span>
          </button>
        </div>
      </div>

      {/* Property Selector Bar */}
      <div className="bg-[#0C0C0C] p-3.5 rounded-xl border border-[#1F1F1F] shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-semibold text-white">
          <Building2 className="w-4 h-4 text-[#3ECF8E]" />
          <span>Select Target Property:</span>
        </div>

        <select
          value={selectedReportProperty.id}
          onChange={(e) => {
            const found = properties.find(p => p.id === e.target.value);
            if (found) setSelectedReportProperty(found);
          }}
          className="text-xs font-medium text-[#D0D0D0] bg-[#111111] border border-[#1F1F1F] rounded-lg px-3 py-1.5 focus:outline-none focus:border-[#3ECF8E] max-w-md"
        >
          {properties.slice(0, 50).map((p) => (
            <option key={p.id} value={p.id}>
              {p.unikorn_property_id} — {p.owner_name} ({p.address})
            </option>
          ))}
        </select>
      </div>

      {/* Printable Report Card */}
      <div className="bg-[#0C0C0C] rounded-2xl border border-[#1F1F1F] shadow-lg p-8 space-y-6 max-w-4xl mx-auto print:p-0 print:border-none print:shadow-none text-white">
        
        {/* Report Official Header */}
        <div className="flex items-start justify-between border-b border-[#2A2A2A] pb-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-widest text-[#888888]">Government of Tamil Nadu • Geospatial Assessment</div>
            <h2 className="text-xl font-serif font-bold text-white mt-1" style={{ fontFamily: 'Georgia, serif' }}>UNIKORN360 PROPERTY INTELLIGENCE AUDIT DOSSIER</h2>
            <div className="text-xs text-[#888888] mt-1 font-mono">Dossier ID: UK360-RPT-{selectedReportProperty.id.toUpperCase()}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-xs font-semibold text-[#D0D0D0]">DATE: {new Date().toISOString().substring(0, 10)}</div>
            <div className="text-[10px] font-mono text-[#3ECF8E] bg-[#102518] px-2 py-0.5 rounded border border-emerald-900/50 mt-1">
              STATUS: {selectedReportProperty.verification_status}
            </div>
          </div>
        </div>

        {/* Section 1: Executive Summary */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-[#888888] uppercase tracking-wider border-b border-[#1F1F1F] pb-1">1. Executive Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-[#111111] border border-[#1F1F1F] rounded-lg">
              <span className="text-[10px] text-[#666666] uppercase">Property ID</span>
              <div className="font-mono font-bold text-[#3ECF8E] mt-0.5">{selectedReportProperty.unikorn_property_id}</div>
            </div>
            <div className="p-3 bg-[#111111] border border-[#1F1F1F] rounded-lg">
              <span className="text-[10px] text-[#666666] uppercase">Assessment No</span>
              <div className="font-mono font-bold text-white mt-0.5">{selectedReportProperty.assessment_number}</div>
            </div>
            <div className="p-3 bg-[#111111] border border-[#1F1F1F] rounded-lg">
              <span className="text-[10px] text-[#666666] uppercase">Priority Risk Score</span>
              <div className="font-mono font-bold text-red-400 mt-0.5">{selectedReportProperty.intelligence_score} / 100</div>
            </div>
            <div className="p-3 bg-[#111111] border border-[#1F1F1F] rounded-lg">
              <span className="text-[10px] text-[#666666] uppercase">Annual Tax Demand</span>
              <div className="font-mono font-bold text-white mt-0.5">₹{selectedReportProperty.tax_assessment_annual.toLocaleString('en-IN')}</div>
            </div>
          </div>
        </div>

        {/* Section 2: Spatial & Administrative Context */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-[#888888] uppercase tracking-wider border-b border-[#1F1F1F] pb-1">2. Statutory & Spatial Jurisdiction</h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <div className="text-[#888888]">Registered Owner: <span className="font-medium text-white">{selectedReportProperty.owner_name}</span></div>
              <div className="text-[#888888]">Door & Survey No: <span className="font-medium text-white">{selectedReportProperty.door_number} (Survey: {selectedReportProperty.survey_number})</span></div>
              <div className="text-[#888888]">Physical Address: <span className="font-medium text-white">{selectedReportProperty.address}</span></div>
            </div>
            <div className="space-y-1">
              <div className="text-[#888888]">District & Taluk: <span className="font-medium text-white">{selectedReportProperty.district_name}, {selectedReportProperty.taluk_name}</span></div>
              <div className="text-[#888888]">Revenue Ward: <span className="font-medium text-white">{selectedReportProperty.village_name}</span></div>
              <div className="text-[#888888]">GPS Coordinates: <span className="font-mono font-medium text-white">{selectedReportProperty.latitude}, {selectedReportProperty.longitude}</span></div>
            </div>
          </div>
        </div>

        {/* Section 3: Anomaly & Reconciliation Findings */}
        <div className="space-y-3">
          <h3 className="text-xs font-semibold text-[#888888] uppercase tracking-wider border-b border-[#1F1F1F] pb-1">3. Anomaly Analysis & Field Recommendations</h3>
          {selectedReportProperty.anomalies.length === 0 ? (
            <div className="p-3 bg-[#102518] border border-emerald-900/50 rounded-lg text-xs text-emerald-200">
              No anomalies detected. Property tax assessment is fully aligned with TNGIS spatial footprint.
            </div>
          ) : (
            <div className="space-y-2">
              {selectedReportProperty.anomalies.map((anom) => (
                <div key={anom.id} className="p-3 bg-[#251010] border border-red-900/50 rounded-lg text-xs">
                  <div className="font-semibold text-red-300">{anom.title}</div>
                  <div className="text-red-200 mt-0.5 text-[11px]">{anom.description}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Certification Signoff */}
        <div className="pt-8 border-t border-[#1F1F1F] flex items-center justify-between text-xs text-[#888888]">
          <div>
            <div>Generated by Unikorn360 Property Intelligence OS</div>
            <div className="text-[10px] text-[#666666]">TNGIS Administrative & Geospatial Connector v2.4</div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-white">Authorized Municipal Officer</div>
            <div className="text-[10px] text-[#666666]">Digital Verification Stamp Attached</div>
          </div>
        </div>

      </div>

    </div>
  );
};
