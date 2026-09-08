import React, { useState } from 'react';
import { useProperties } from '../context/PropertyContext';
import { PropertyRecord, DocumentEvidence } from '../types';
import { 
  Database, 
  UploadCloud, 
  FileText, 
  CheckCircle2, 
  AlertTriangle, 
  Sparkles, 
  ArrowRight, 
  FileSpreadsheet,
  Layers,
  Search,
  Filter,
  RefreshCw
} from 'lucide-react';

interface DataPageProps {
  initialSubTab?: 'IMPORT' | 'DOCUMENTS' | 'RECONCILIATION';
  onSelectProperty: (property: any) => void;
}

export const DataPage: React.FC<DataPageProps> = ({
  initialSubTab = 'IMPORT',
  onSelectProperty,
}) => {
  const { 
    properties, 
    importedRecords, 
    importMunicipalRecords, 
    documents, 
    addDocument 
  } = useProperties();

  const [subTab, setSubTab] = useState<'IMPORT' | 'DOCUMENTS' | 'RECONCILIATION'>(initialSubTab);

  // Import State
  const [importText, setImportText] = useState('');
  const [importStatus, setImportStatus] = useState<{ imported: number; matched: number } | null>(null);

  // Document Upload State
  const [isUploadingDoc, setIsUploadingDoc] = useState(false);
  const [docType, setDocType] = useState('TAX_DEMAND_NOTICE');

  const handleSimulateCSVImport = () => {
    const sampleBatch: Partial<PropertyRecord>[] = [
      {
        assessment_number: 'ASMT-571-5543-80021',
        door_number: '55/A',
        survey_number: '201/2',
        owner_name: 'Sundaresan Ramanathan',
        address: 'No. 55/A, Luz Church Road, Mylapore',
        district_name: 'Chennai',
        taluk_name: 'Mylapore',
        village_name: 'Mylapore Town Ward 12',
        latitude: 13.0385,
        longitude: 80.2642,
        built_up_area_sqft: 3100,
        usage_type: 'COMMERCIAL_RETAIL',
        tax_amount: 34100,
      },
      {
        assessment_number: 'ASMT-571-5543-80022',
        door_number: '12',
        survey_number: '189/4B',
        owner_name: 'Anitha Rajendran',
        address: 'No. 12, Royapettah High Rd, Chennai',
        district_name: 'Chennai',
        taluk_name: 'Mylapore',
        village_name: 'Mylapore Town Ward 12',
        latitude: 13.0410,
        longitude: 80.2610,
        built_up_area_sqft: 1650,
        usage_type: 'RESIDENTIAL_OWNED',
        tax_amount: 9900,
      },
      {
        assessment_number: 'ASMT-571-5543-80023',
        door_number: '99/3',
        survey_number: '310/1',
        owner_name: 'Karpagam Enterprises Ltd',
        address: 'No. 99/3, Anna Salai Commercial Hub, Mylapore',
        district_name: 'Chennai',
        taluk_name: 'Mylapore',
        village_name: 'Mylapore Town Ward 12',
        latitude: 13.0345,
        longitude: 80.2695,
        built_up_area_sqft: 8500,
        usage_type: 'COMMERCIAL_OFFICE',
        tax_amount: 93500,
      }
    ];

    const result = importMunicipalRecords(sampleBatch);
    setImportStatus({ imported: result.importedCount, matched: result.matchedCount });
  };

  const handleUploadSampleDoc = () => {
    setIsUploadingDoc(true);
    setTimeout(() => {
      const newDoc: DocumentEvidence = {
        id: `doc-${Date.now()}`,
        property_id: properties[0]?.id || 'prop-1',
        file_name: `Mylapore_Patta_Order_${Date.now().toString().slice(-4)}.pdf`,
        file_type: 'application/pdf',
        file_size_kb: 612,
        upload_timestamp: new Date().toISOString(),
        extracted_data: {
          assessment_number: { value: properties[0]?.assessment_number || 'ASMT-571-5543-10001', confidence: 0.98 },
          door_number: { value: properties[0]?.door_number || '24/1', confidence: 0.95 },
          survey_number: { value: properties[0]?.survey_number || '142/3B', confidence: 0.96 },
          owner_name: { value: properties[0]?.owner_name || 'Kavitha Sundaram', confidence: 0.99 },
          area_sqft: { value: properties[0]?.built_up_area_sqft || 2450, confidence: 0.93 },
          usage_type: { value: 'COMMERCIAL_APPROVED', confidence: 0.91 },
        },
        ocr_status: 'PROCESSED',
        source_page: 1,
      };

      addDocument(newDoc);
      setIsUploadingDoc(false);
    }, 1200);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 font-bold">
              Data Ingestion & Extraction
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              Tax Ledgers, Documents & Automated Matching
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            Data Hub & Municipal Reconciliation
          </h1>
        </div>

        {/* View Switcher */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setSubTab('IMPORT')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              subTab === 'IMPORT' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Import Records
          </button>
          <button
            onClick={() => setSubTab('DOCUMENTS')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              subTab === 'DOCUMENTS' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Document Intelligence
          </button>
          <button
            onClick={() => setSubTab('RECONCILIATION')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              subTab === 'RECONCILIATION' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Reconciliation Engine
          </button>
        </div>
      </div>

      {/* SUB-VIEW 1: IMPORT RECORDS */}
      {subTab === 'IMPORT' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* Uploader Card */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
              <UploadCloud className="w-4 h-4 text-teal-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Ingest Municipal Tax Ledger</h3>
            </div>

            <div className="border border-dashed border-slate-300 hover:border-teal-500 rounded-xl p-6 text-center cursor-pointer transition bg-slate-50/70">
              <FileSpreadsheet className="w-8 h-8 text-teal-600 mx-auto mb-2" />
              <div className="text-xs font-bold text-slate-800">Drag & Drop CSV / XLSX Tax Ledger</div>
              <div className="text-[11px] text-slate-500 mt-1">Supports Assessment No, Door No, Ward, Area, Demand</div>
            </div>

            <button
              onClick={handleSimulateCSVImport}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
            >
              <Database className="w-3.5 h-3.5" />
              <span>Simulate Batch Ingestion (3 Records)</span>
            </button>

            {importStatus && (
              <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 space-y-1">
                <div className="font-semibold flex items-center gap-1 text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Batch Ingested Successfully</span>
                </div>
                <div>{importStatus.imported} records processed, {importStatus.matched} matched with high confidence.</div>
              </div>
            )}
          </div>

          {/* Imported Records Stream */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <Database className="w-4 h-4 text-slate-500" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Ingested Tax Ledger Records ({importedRecords.length})</h3>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200 text-[10px]">
                  <tr>
                    <th className="py-2.5 px-3">Assessment No</th>
                    <th className="py-2.5 px-3">Owner / Address</th>
                    <th className="py-2.5 px-3">Area / Tax</th>
                    <th className="py-2.5 px-3">Match Status</th>
                    <th className="py-2.5 px-3 text-right">Score</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-slate-700">
                  {importedRecords.map((rec) => (
                    <tr key={rec.id} className="hover:bg-slate-50/80 transition">
                      <td className="py-2.5 px-3 font-mono font-bold text-teal-700">{rec.assessment_number}</td>
                      <td className="py-2.5 px-3">
                        <div className="font-medium text-slate-900">{rec.owner_name}</div>
                        <div className="text-[10px] text-slate-500 truncate max-w-xs">{rec.address}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <div className="text-slate-800">{rec.built_up_area_sqft} sq.ft</div>
                        <div className="text-[10px] text-slate-500 font-mono">₹{rec.tax_amount?.toLocaleString('en-IN')}</div>
                      </td>
                      <td className="py-2.5 px-3">
                        <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                          rec.match_status === 'MATCHED' ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}>
                          {rec.match_status}
                        </span>
                      </td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-teal-700">
                        {rec.match_score}%
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* SUB-VIEW 2: DOCUMENT INTELLIGENCE */}
      {subTab === 'DOCUMENTS' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
              <FileText className="w-4 h-4 text-teal-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Upload Property Evidence</h3>
            </div>

            <div>
              <label className="block text-slate-600 font-medium mb-1 text-xs">Document Classification</label>
              <select
                value={docType}
                onChange={(e) => setDocType(e.target.value)}
                className="w-full text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-teal-500"
              >
                <option value="TAX_DEMAND_NOTICE">Municipal Property Tax Notice</option>
                <option value="PATTA_ORDER">Revenue Patta / Chitta Deed</option>
                <option value="BUILDING_PLAN_APPROVAL">CMDA / DTCP Building Plan Approval</option>
                <option value="ELECTRICITY_BILL">TNEB Utility Consumption Bill</option>
              </select>
            </div>

            <button
              onClick={handleUploadSampleDoc}
              disabled={isUploadingDoc}
              className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs transition disabled:opacity-40 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isUploadingDoc ? 'Running AI OCR Extraction...' : 'Upload & Process Sample Document'}</span>
            </button>
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-slate-500" />
                <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Processed Document Evidence ({documents.length})</h3>
              </div>
            </div>

            <div className="space-y-3">
              {documents.map((doc) => (
                <div key={doc.id} className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-3 text-xs">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <FileText className="w-4 h-4 text-teal-600" />
                      <span className="font-semibold text-slate-900">{doc.file_name}</span>
                    </div>
                    <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                      OCR Extracted ({doc.file_size_kb} KB)
                    </span>
                  </div>

                  {doc.extracted_data && (
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 bg-white p-3 rounded-lg border border-slate-200 shadow-xs">
                      <div>
                        <span className="text-[10px] text-slate-500">Extracted Owner</span>
                        <div className="font-medium text-slate-900">{doc.extracted_data.owner_name?.value}</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500">Survey No</span>
                        <div className="font-medium text-slate-900">{doc.extracted_data.survey_number?.value}</div>
                      </div>
                      <div>
                        <span className="text-[10px] text-slate-500">Extracted Area</span>
                        <div className="font-medium text-slate-900">{doc.extracted_data.area_sqft?.value} sq.ft</div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

      {/* SUB-VIEW 3: RECONCILIATION ENGINE */}
      {subTab === 'RECONCILIATION' && (
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-2 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <RefreshCw className="w-4 h-4 text-teal-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Multi-Factor Ledger & Spatial Reconciliation Engine</h3>
            </div>
            <span className="text-xs font-mono font-bold text-teal-700">Accuracy Benchmark: 96.8%</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs font-bold text-slate-900">1. Exact Key Matching</div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">Direct joins across Assessment Number, Door Number, and Revenue Survey Number.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs font-bold text-slate-900">2. Spatial Proximity Join</div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">Joins ledger address coordinates with TNGIS cadastral parcel centroid (&lt;15m buffer).</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200">
              <div className="text-xs font-bold text-slate-900">3. AI Anomaly Classifier</div>
              <p className="text-[11px] text-slate-600 mt-1 leading-relaxed">Evaluates footprint area expansion and unassessed commercial tenancy transitions.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
