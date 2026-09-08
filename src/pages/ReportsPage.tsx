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
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in text-slate-800">
      
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 font-bold">
              Audit & Compliance Documentation
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              Certified Spatial Intelligence Briefing
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            Property Intelligence Reports
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => window.print()}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 shadow-xs transition cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Report</span>
          </button>

          <button
            onClick={() => alert('PDF export generated.')}
            className="flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Download Certified PDF</span>
          </button>
        </div>
      </div>

      {/* Property Selector Bar */}
      <div className="bg-white p-3.5 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-900">
          <Building2 className="w-4 h-4 text-teal-600" />
          <span>Select Target Property:</span>
        </div>

        <select
          value={selectedReportProperty.id}
          onChange={(e) => {
            const found = properties.find(p => p.id === e.target.value);
            if (found) setSelectedReportProperty(found);
          }}
          className="text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg px-3 py-1.5 focus:outline-none focus:border-teal-500 max-w-md"
        >
          {properties.slice(0, 50).map((p) => (
            <option key={p.id} value={p.id}>
              {p.unikorn_property_id} — {p.owner_name} ({p.address})
            </option>
          ))}
        </select>
      </div>

      {/* Printable Report Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-lg p-8 space-y-6 max-w-4xl mx-auto print:p-0 print:border-none print:shadow-none text-slate-800">
        
        {/* Report Official Header */}
        <div className="flex items-start justify-between border-b border-slate-200 pb-4">
          <div>
            <div className="text-[10px] font-mono uppercase tracking-wider text-slate-500 font-semibold">Government of Tamil Nadu • Geospatial Assessment</div>
            <h2 className="text-xl font-bold text-slate-900 mt-1">UNIKORN360 PROPERTY INTELLIGENCE AUDIT DOSSIER</h2>
            <div className="text-xs text-slate-500 mt-1 font-mono">Dossier ID: UK360-RPT-{selectedReportProperty.id.toUpperCase()}</div>
          </div>
          <div className="text-right">
            <div className="font-mono text-xs font-semibold text-slate-700">DATE: {new Date().toISOString().substring(0, 10)}</div>
            <div className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200 mt-1 inline-block">
              STATUS: {selectedReportProperty.verification_status}
            </div>
          </div>
        </div>

        {/* Section 1: Executive Summary */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 pb-1">1. Executive Summary</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Property ID</span>
              <div className="font-mono font-bold text-teal-700 mt-0.5">{selectedReportProperty.unikorn_property_id}</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Assessment No</span>
              <div className="font-mono font-bold text-slate-900 mt-0.5">{selectedReportProperty.assessment_number}</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Priority Risk Score</span>
              <div className="font-mono font-bold text-red-600 mt-0.5">{selectedReportProperty.intelligence_score} / 100</div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-lg">
              <span className="text-[10px] text-slate-500 uppercase font-semibold">Annual Tax Demand</span>
              <div className="font-mono font-bold text-slate-900 mt-0.5">₹{selectedReportProperty.tax_assessment_annual.toLocaleString('en-IN')}</div>
            </div>
          </div>
        </div>

        {/* Section 2: Spatial & Administrative Context */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 pb-1">2. Statutory & Spatial Jurisdiction</h3>
          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="space-y-1">
              <div className="text-slate-600">Registered Owner: <span className="font-medium text-slate-900">{selectedReportProperty.owner_name}</span></div>
              <div className="text-slate-600">Door & Survey No: <span className="font-medium text-slate-900">{selectedReportProperty.door_number} (Survey: {selectedReportProperty.survey_number})</span></div>
              <div className="text-slate-600">Physical Address: <span className="font-medium text-slate-900">{selectedReportProperty.address}</span></div>
            </div>
            <div className="space-y-1">
              <div className="text-slate-600">District & Taluk: <span className="font-medium text-slate-900">{selectedReportProperty.district_name}, {selectedReportProperty.taluk_name}</span></div>
              <div className="text-slate-600">Revenue Ward: <span className="font-medium text-slate-900">{selectedReportProperty.village_name}</span></div>
              <div className="text-slate-600">GPS Coordinates: <span className="font-mono font-medium text-slate-900">{selectedReportProperty.latitude}, {selectedReportProperty.longitude}</span></div>
            </div>
          </div>
        </div>

        {/* Section 3: Anomaly & Reconciliation Findings */}
        <div className="space-y-3">
          <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider border-b border-slate-200 pb-1">3. Anomaly Analysis & Field Recommendations</h3>
          {selectedReportProperty.anomalies.length === 0 ? (
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-lg text-xs text-emerald-800">
              No anomalies detected. Property tax assessment is fully aligned with TNGIS spatial footprint.
            </div>
          ) : (
            <div className="space-y-2">
              {selectedReportProperty.anomalies.map((anom) => (
                <div key={anom.id} className="p-3 bg-red-50 border border-red-200 rounded-lg text-xs">
                  <div className="font-semibold text-red-800">{anom.title}</div>
                  <div className="text-red-700 mt-0.5 text-[11px]">{anom.description}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Certification Signoff */}
        <div className="pt-8 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div>
            <div className="font-medium text-slate-700">Generated by Unikorn360 Property Intelligence OS</div>
            <div className="text-[10px] text-slate-400">TNGIS Administrative & Geospatial Connector v2.4</div>
          </div>
          <div className="text-right">
            <div className="font-semibold text-slate-800">Authorized Municipal Officer</div>
            <div className="text-[10px] text-slate-400">Digital Verification Stamp Attached</div>
          </div>
        </div>

      </div>

    </div>
  );
};
