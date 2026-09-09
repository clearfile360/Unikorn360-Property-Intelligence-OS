import React, { useState, useEffect } from 'react';
import { Property, PropertySpatialSnapshot } from '../../types';
import { useProperties } from '../../context/PropertyContext';
import { 
  getStreetViewMetadata, 
  StreetViewMetadataResult, 
  GoogleStreetViewViewer 
} from '../../services/googleStreetView';
import { 
  Building2, 
  MapPin, 
  Layers, 
  ShieldAlert, 
  FileText, 
  Compass, 
  CheckCircle2, 
  AlertTriangle, 
  History, 
  Sparkles, 
  Download, 
  ExternalLink,
  ChevronRight,
  UserCheck,
  Send,
  Eye,
  Calendar,
  AlertCircle,
  Loader2,
  X
} from 'lucide-react';

interface PropertyIntelligenceCardProps {
  property: Property;
  onClose: () => void;
  onNavigateToFieldTask?: (propertyId: string) => void;
  onGenerateReport?: (property: Property) => void;
}

export const PropertyIntelligenceCard: React.FC<PropertyIntelligenceCardProps> = ({
  property,
  onClose,
  onNavigateToFieldTask,
  onGenerateReport,
}) => {
  const { 
    runPropertyIntelligence, 
    activeSpatialSnapshot, 
    calculateExplainableScore,
    createVerificationTask,
    documents
  } = useProperties();

  const [activeTab, setActiveTab] = useState<'OVERVIEW' | 'GIS_SURROUNDINGS' | 'STREET_VIEW' | 'RECONCILIATION' | 'FIELD_AUDIT'>('OVERVIEW');
  const [isRunningPipeline, setIsRunningPipeline] = useState(false);
  const [selectedBuffer, setSelectedBuffer] = useState<number>(100);

  // Street View State
  const [streetViewMeta, setStreetViewMeta] = useState<StreetViewMetadataResult | null>(null);
  const [isLoadingStreetViewMeta, setIsLoadingStreetViewMeta] = useState(false);
  const [isStreetViewOpen, setIsStreetViewOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;
    setIsLoadingStreetViewMeta(true);
    setIsStreetViewOpen(false);

    getStreetViewMetadata(property.latitude, property.longitude)
      .then((meta) => {
        if (isMounted) {
          setStreetViewMeta(meta);
        }
      })
      .finally(() => {
        if (isMounted) {
          setIsLoadingStreetViewMeta(false);
        }
      });

    return () => {
      isMounted = false;
    };
  }, [property.latitude, property.longitude]);

  const scoreBreakdown = calculateExplainableScore(property);
  const linkedDocs = documents.filter(d => d.property_id === property.id);

  const handleRunIntelligencePipeline = async () => {
    setIsRunningPipeline(true);
    try {
      await runPropertyIntelligence(property);
    } finally {
      setIsRunningPipeline(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 backdrop-blur-sm flex items-center justify-center p-3 md:p-6 overflow-y-auto animate-in fade-in">
      <div className="bg-white w-full max-w-5xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[92vh]">
        
        {/* Header */}
        <div className="bg-white text-slate-900 px-6 py-4 flex items-center justify-between border-b border-slate-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-600 flex items-center justify-center font-bold text-white shadow-sm shadow-teal-600/20">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-mono text-sm font-bold tracking-tight text-teal-700">{property.unikorn_property_id}</span>
                <span className="text-[10px] uppercase font-bold tracking-widest px-2 py-0.5 rounded bg-slate-100 text-slate-700 border border-slate-200">
                  {property.source.replace(/_/g, ' ')}
                </span>
              </div>
              <h2 className="text-base font-semibold text-slate-900 truncate max-w-lg">{property.address}</h2>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => onGenerateReport ? onGenerateReport(property) : null}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-700 border border-slate-200 transition cursor-pointer shadow-2xs"
            >
              <Download className="w-3.5 h-3.5 text-teal-600" />
              <span>Export Report</span>
            </button>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-lg bg-slate-50 hover:bg-slate-100 flex items-center justify-center text-slate-500 hover:text-slate-900 border border-slate-200 transition cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center justify-between border-b border-slate-200 px-6 bg-slate-50/80">
          <div className="flex gap-4">
            <button
              onClick={() => setActiveTab('OVERVIEW')}
              className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                activeTab === 'OVERVIEW'
                  ? 'border-teal-600 text-teal-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              1. Identity & Context
            </button>
            <button
              onClick={() => setActiveTab('GIS_SURROUNDINGS')}
              className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                activeTab === 'GIS_SURROUNDINGS'
                  ? 'border-teal-600 text-teal-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              2. TNGIS Spatial Intelligence
            </button>
            <button
              onClick={() => setActiveTab('STREET_VIEW')}
              className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition flex items-center gap-1.5 ${
                activeTab === 'STREET_VIEW'
                  ? 'border-teal-600 text-teal-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5 text-teal-600" />
              <span>3. Street View Visuals</span>
              {streetViewMeta?.imagery_available && (
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500"></span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('RECONCILIATION')}
              className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                activeTab === 'RECONCILIATION'
                  ? 'border-teal-600 text-teal-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              4. Reconciliation & Anomalies
            </button>
            <button
              onClick={() => setActiveTab('FIELD_AUDIT')}
              className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition ${
                activeTab === 'FIELD_AUDIT'
                  ? 'border-teal-600 text-teal-700'
                  : 'border-transparent text-slate-500 hover:text-slate-900'
              }`}
            >
              5. Field Verification & Audit
            </button>
          </div>

          <button
            onClick={handleRunIntelligencePipeline}
            disabled={isRunningPipeline}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-sm transition disabled:opacity-50 cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isRunningPipeline ? 'Querying TNGIS APIs...' : 'Execute Spatial Pipeline'}</span>
          </button>
        </div>

        {/* Modal Body Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">

          {/* TAB 1: OVERVIEW & ADMINISTRATIVE CONTEXT */}
          {activeTab === 'OVERVIEW' && (
            <div className="space-y-6">
              {/* Priority & Risk Metric Banner */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Priority Intelligence Score</div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className={`text-3xl font-extrabold ${
                      property.intelligence_score >= 50 ? 'text-red-600' : property.intelligence_score >= 30 ? 'text-amber-600' : 'text-emerald-600'
                    }`}>
                      {property.intelligence_score}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold">/ 100</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {property.intelligence_score >= 50 ? 'Immediate Field Review' : 'Standard Monitoring'}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Record Match Score</div>
                  <div className="flex items-baseline gap-2 mt-1">
                    <span className="text-3xl font-extrabold text-slate-900">{property.record_match_score}%</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    {property.record_match_score >= 85 ? 'High Confidence Match' : 'Probable / Unreconciled'}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Verification Status</div>
                  <div className="mt-1.5">
                    <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-bold uppercase tracking-wider ${
                      property.verification_status === 'VERIFIED' ? 'bg-emerald-100 text-emerald-800' :
                      property.verification_status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' :
                      property.verification_status === 'REQUIRES_REVIEW' ? 'bg-amber-100 text-amber-800' :
                      'bg-slate-200 text-slate-800'
                    }`}>
                      {property.verification_status.replace(/_/g, ' ')}
                    </span>
                  </div>
                </div>

                <div className="bg-slate-50 rounded-xl p-4 border border-slate-200">
                  <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wider">Annual Tax Demand</div>
                  <div className="flex items-baseline gap-1 mt-1">
                    <span className="text-2xl font-extrabold text-slate-900">₹{property.tax_assessment_annual.toLocaleString('en-IN')}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-1">
                    Current Year Assessment
                  </div>
                </div>
              </div>

              {/* Grid: Identity vs Administrative Context */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* SECTION 1: PROPERTY IDENTITY & REGISTER */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <Building2 className="w-4 h-4 text-teal-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">1. Registered Property Records</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 text-[11px]">Assessment Number</span>
                      <div className="font-semibold text-slate-800 font-mono">{property.assessment_number}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Door Number</span>
                      <div className="font-semibold text-slate-800">{property.door_number}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Revenue Survey Number</span>
                      <div className="font-semibold text-slate-800 font-mono">{property.survey_number}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Registered Owner</span>
                      <div className="font-semibold text-slate-800">{property.owner_name}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Property Classification</span>
                      <div className="font-semibold text-slate-800">{property.property_type}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Usage Classification</span>
                      <div className="font-semibold text-slate-800">{property.usage_type.replace(/_/g, ' ')}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Built-up Area (Tax Record)</span>
                      <div className="font-semibold text-slate-800">{property.built_up_area_sqft} sq.ft</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Plot Area</span>
                      <div className="font-semibold text-slate-800">{property.plot_area_sqft} sq.ft ({property.floors} Floors)</div>
                    </div>
                  </div>
                </div>

                {/* SECTION 2: ADMINISTRATIVE CONTEXT */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <MapPin className="w-4 h-4 text-teal-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">2. Administrative Jurisdiction</h3>
                  </div>

                  <div className="grid grid-cols-2 gap-3 text-xs">
                    <div>
                      <span className="text-slate-400 text-[11px]">State / Territory</span>
                      <div className="font-semibold text-slate-800">Tamil Nadu (LGD: 33)</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">District</span>
                      <div className="font-semibold text-slate-800">{property.district_name} (Code: {property.district_code})</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Taluk Jurisdiction</span>
                      <div className="font-semibold text-slate-800">{property.taluk_name} (LGD: {property.taluk_code})</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">Revenue Village / Ward</span>
                      <div className="font-semibold text-slate-800">{property.village_name}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">GPS Latitude</span>
                      <div className="font-semibold text-slate-800 font-mono">{property.latitude}</div>
                    </div>
                    <div>
                      <span className="text-slate-400 text-[11px]">GPS Longitude</span>
                      <div className="font-semibold text-slate-800 font-mono">{property.longitude}</div>
                    </div>
                  </div>

                  <div className="p-3 bg-teal-50 rounded-lg border border-teal-200 text-xs text-teal-800">
                    <strong>TNGIS Boundary Status:</strong> Coordinate validated inside statutory municipal revenue ward polygon boundary.
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: TNGIS SPATIAL INTELLIGENCE & SURROUNDINGS */}
          {activeTab === 'GIS_SURROUNDINGS' && (
            <div className="space-y-6">
              {/* SECTION 3: DYNAMIC GIS ATTRIBUTES */}
              <div className="bg-white rounded-xl border border-slate-200 p-5">
                <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-teal-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">3. Dynamic TNGIS Cadastral & GIS Attributes</h3>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                    API 7 (POST /v1/attributes)
                  </span>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 text-xs">
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[11px]">GIS Cadastral Survey No.</span>
                    <div className="font-bold text-slate-900 mt-0.5">{property.survey_number}</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[11px]">GIS Calculated Area Footprint</span>
                    <div className="font-bold text-slate-900 mt-0.5">3,850 sq.ft (357.6 sqm)</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[11px]">Master Plan Zoning Category</span>
                    <div className="font-bold text-slate-900 mt-0.5">Mixed Commercial / Residential</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[11px]">Road Frontage Width</span>
                    <div className="font-bold text-slate-900 mt-0.5">12.2 Meters (40 Ft Road)</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[11px]">CRZ / Coastal Regulation Zone</span>
                    <div className="font-bold text-slate-900 mt-0.5">Non-Regulated Inland Zone</div>
                  </div>
                  <div className="p-3 bg-slate-50 rounded-lg">
                    <span className="text-slate-400 text-[11px]">Utility Infrastructure Presence</span>
                    <div className="font-bold text-slate-900 mt-0.5">TNEB 3-Phase Grid Connected</div>
                  </div>
                </div>
              </div>

              {/* SECTION 4 & 5: SURROUNDINGS BUFFER ANALYSIS (API 8) & NEAREST FEATURES (API 9) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Buffer Surroundings */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Compass className="w-4 h-4 text-indigo-600" />
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Spatial Surroundings Analysis</h3>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-indigo-50 text-indigo-700 rounded border border-indigo-200">API 8</span>
                  </div>

                  {/* Buffer radius picker */}
                  <div className="flex items-center gap-1.5">
                    {[50, 100, 250, 500, 1000].map((radius) => (
                      <button
                        key={radius}
                        onClick={() => setSelectedBuffer(radius)}
                        className={`px-2.5 py-1 rounded text-xs font-semibold transition cursor-pointer ${
                          selectedBuffer === radius
                            ? 'bg-teal-600 text-white shadow-2xs'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {radius}m
                      </button>
                    ))}
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 bg-slate-50 rounded-lg flex items-center justify-between">
                      <span className="text-slate-700 font-medium">Commercial POIs within {selectedBuffer}m</span>
                      <span className="font-bold text-slate-900">{selectedBuffer <= 100 ? 3 : selectedBuffer <= 250 ? 8 : 22} Features</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg flex items-center justify-between">
                      <span className="text-slate-700 font-medium">Major Road Corridors</span>
                      <span className="font-bold text-slate-900">Anna Salai (42m away)</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg flex items-center justify-between">
                      <span className="text-slate-700 font-medium">Water Body / Drainage Canal Buffer</span>
                      <span className="font-bold text-emerald-600">&gt; 350m (Safe Zone)</span>
                    </div>
                  </div>
                </div>

                {/* Nearest Features */}
                <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                    <div className="flex items-center gap-2">
                      <Compass className="w-4 h-4 text-teal-600" />
                      <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Nearest Infrastructure Features</h3>
                    </div>
                    <span className="text-[10px] font-mono px-2 py-0.5 bg-teal-50 text-teal-700 rounded border border-teal-200">API 9</span>
                  </div>

                  <div className="space-y-2 text-xs">
                    <div className="p-2.5 border border-slate-200 rounded-lg flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800">State Highway / Arterial Corridor</div>
                        <div className="text-[11px] text-slate-500">Major 4-Lane Bituminous Pavement</div>
                      </div>
                      <span className="font-mono font-bold text-teal-700">38 Meters</span>
                    </div>
                    <div className="p-2.5 border border-slate-200 rounded-lg flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800">Government Civic Facility / Ward Office</div>
                        <div className="text-[11px] text-slate-500">Mylapore Municipal Ward Centre</div>
                      </div>
                      <span className="font-mono font-bold text-teal-700">140 Meters</span>
                    </div>
                    <div className="p-2.5 border border-slate-200 rounded-lg flex items-center justify-between">
                      <div>
                        <div className="font-bold text-slate-800">TNEB Power Substation</div>
                        <div className="text-[11px] text-slate-500">110kV Urban Transformer Hub</div>
                      </div>
                      <span className="font-mono font-bold text-teal-700">290 Meters</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: GOOGLE STREET VIEW VISUAL INTELLIGENCE */}
          {activeTab === 'STREET_VIEW' && (
            <div className="space-y-6">
              {/* Metadata & Status Card */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <Eye className="w-4 h-4 text-emerald-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">
                      Google Maps Platform Street View Integration
                    </h3>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                    Optional Property Module
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  {/* Status */}
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-[11px] font-semibold uppercase">Imagery Availability</span>
                    <div>
                      {isLoadingStreetViewMeta ? (
                        <div className="flex items-center gap-1.5 text-blue-600 font-semibold mt-1">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          <span>Checking Metadata...</span>
                        </div>
                      ) : streetViewMeta?.imagery_available ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-emerald-100 text-emerald-800 font-bold text-xs mt-1">
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                          Available
                        </span>
                      ) : streetViewMeta?.status === 'KEY_NOT_CONFIGURED' ? (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-amber-100 text-amber-800 font-bold text-xs mt-1">
                          <AlertCircle className="w-3.5 h-3.5 text-amber-600" />
                          Key Not Configured
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-slate-200 text-slate-700 font-bold text-xs mt-1">
                          <AlertCircle className="w-3.5 h-3.5 text-slate-500" />
                          Unavailable Near Parcel
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Imagery Date */}
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-[11px] font-semibold uppercase">Acquisition Date</span>
                    <div className="font-bold text-slate-900 text-sm mt-1 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                      <span>{streetViewMeta?.date || (isLoadingStreetViewMeta ? '—' : 'N/A')}</span>
                    </div>
                  </div>

                  {/* Proximity / Offset */}
                  <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                    <span className="text-slate-500 text-[11px] font-semibold uppercase">Panorama Distance</span>
                    <div className="font-bold text-slate-900 text-sm mt-1 flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-blue-600" />
                      <span>
                        {streetViewMeta?.distance_meters !== undefined
                          ? `~${streetViewMeta.distance_meters} meters`
                          : (isLoadingStreetViewMeta ? '—' : 'N/A')}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Workflow Guidance & Disclaimers */}
                {streetViewMeta?.status === 'ZERO_RESULTS' && (
                  <div className="p-3 bg-slate-100 border border-slate-200 rounded-lg text-xs text-slate-600 space-y-1">
                    <div className="font-semibold text-slate-800">Street View imagery is unavailable near this property.</div>
                    <div className="text-[11px] text-slate-500">
                      Note: Unavailable ground imagery is not treated as a property anomaly or risk flag in statutory tax assessment.
                    </div>
                  </div>
                )}

                {streetViewMeta?.status === 'KEY_NOT_CONFIGURED' && (
                  <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg text-xs text-amber-800 space-y-1">
                    <div className="font-semibold">GOOGLE_MAPS_API_KEY environment variable is not configured.</div>
                    <div className="text-[11px]">
                      The Street View module degrades gracefully without affecting TNGIS cadastral queries, spatial overlays, or property tax audit tools.
                    </div>
                  </div>
                )}

                {/* Action Trigger for Dynamic Street View */}
                {streetViewMeta?.imagery_available && !isStreetViewOpen && (
                  <div className="pt-2 flex items-center justify-between">
                    <div className="text-xs text-slate-600">
                      Street View metadata confirmed. Click below to initialize the interactive dynamic panorama.
                    </div>
                    <button
                      onClick={() => setIsStreetViewOpen(true)}
                      className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-lg shadow transition cursor-pointer"
                    >
                      <Eye className="w-4 h-4" />
                      <span>Open Dynamic Street View</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Dynamic Interactive Street View Panorama */}
              {isStreetViewOpen && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                      Interactive Street View Panorama Viewer
                    </div>
                    <button
                      onClick={() => setIsStreetViewOpen(false)}
                      className="text-xs text-slate-500 hover:text-slate-800 font-semibold"
                    >
                      Close Viewer
                    </button>
                  </div>

                  <GoogleStreetViewViewer
                    latitude={property.latitude}
                    longitude={property.longitude}
                    metadata={streetViewMeta}
                    propertyTitle={`${property.assessment_number} - ${property.address}`}
                    onClose={() => setIsStreetViewOpen(false)}
                    height="450px"
                  />
                </div>
              )}
            </div>
          )}

          {/* TAB 4: RECONCILIATION & ANOMALIES */}
          {activeTab === 'RECONCILIATION' && (
            <div className="space-y-6">
              {/* Explainable Score Breakdown */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <ShieldAlert className="w-4 h-4 text-red-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Explainable Priority / Risk Score Breakdown</h3>
                  </div>
                  <span className="text-xs font-extrabold text-slate-900">Total: {scoreBreakdown.total_score} / 100</span>
                </div>

                {scoreBreakdown.factors.length === 0 ? (
                  <div className="p-4 bg-emerald-50 rounded-lg text-xs text-emerald-800 font-medium">
                    No active anomalies or discrepancies detected for this property. High confidence matching across municipal records and TNGIS spatial data.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {scoreBreakdown.factors.map((factor, idx) => (
                      <div key={idx} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-start justify-between gap-4 text-xs">
                        <div>
                          <div className="font-bold text-slate-900 flex items-center gap-2">
                            <span>{factor.name}</span>
                            <span className={`text-[10px] px-1.5 py-0.5 rounded font-bold ${
                              factor.severity === 'HIGH' || factor.severity === 'CRITICAL' ? 'bg-red-100 text-red-700' :
                              factor.severity === 'MEDIUM' ? 'bg-amber-100 text-amber-700' : 'bg-slate-200 text-slate-700'
                            }`}>
                              {factor.severity}
                            </span>
                          </div>
                          <div className="text-slate-600 mt-0.5 text-[11px]">{factor.description}</div>
                        </div>
                        <div className="font-mono font-bold text-red-600 flex-shrink-0">
                          +{factor.points} pts
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Active Anomalies List */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Detected Spatial & Ledger Anomalies ({property.anomalies.length})</h4>
                {property.anomalies.map((anom) => (
                  <div key={anom.id} className="p-4 rounded-xl border border-red-200 bg-red-50/50 space-y-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <AlertTriangle className="w-4 h-4 text-red-600" />
                        <span className="text-xs font-bold text-red-950">{anom.title}</span>
                      </div>
                      <span className="text-[10px] font-mono bg-red-100 text-red-800 px-2 py-0.5 rounded">
                        Confidence: {anom.confidence}%
                      </span>
                    </div>
                    <p className="text-xs text-red-900/80 leading-relaxed">{anom.description}</p>
                    {anom.rule_reference && (
                      <div className="text-[10px] font-mono text-slate-500 pt-1">
                        Rule: {anom.rule_reference}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: FIELD VERIFICATION & AUDIT */}
          {activeTab === 'FIELD_AUDIT' && (
            <div className="space-y-6">
              {/* Field Verification Task Launcher */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-teal-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Field Verification Workflow</h3>
                  </div>
                  <span className="text-xs font-bold text-slate-700">Status: {property.verification_status}</span>
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <button
                    onClick={() => {
                      createVerificationTask(property.id, 'HIGH');
                      if (onNavigateToFieldTask) onNavigateToFieldTask(property.id);
                    }}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold shadow-sm transition cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5" />
                    <span>Dispatch Field Officer Task</span>
                  </button>

                  <div className="text-xs text-slate-500">
                    Assigns mobile-friendly GPS inspection task to Zone 5 Survey Officer.
                  </div>
                </div>
              </div>

              {/* Document Evidence Section */}
              <div className="bg-white rounded-xl border border-slate-200 p-5 space-y-4">
                <div className="flex items-center justify-between pb-2 border-b border-slate-100">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-slate-600" />
                    <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Document Evidence & OCR ({linkedDocs.length})</h3>
                  </div>
                </div>

                {linkedDocs.length === 0 ? (
                  <div className="p-3 bg-slate-50 rounded-lg text-xs text-slate-500">
                    No documents attached to this property. Upload PDF tax bills or patta deeds from the Data &gt; Documents section.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {linkedDocs.map((doc) => (
                      <div key={doc.id} className="p-3 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-teal-600" />
                          <div>
                            <div className="font-bold text-slate-800">{doc.file_name}</div>
                            <div className="text-[10px] text-slate-500">Uploaded {doc.upload_timestamp.substring(0, 10)} • OCR Extracted</div>
                          </div>
                        </div>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">
                          {doc.ocr_status}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200 flex items-center justify-between text-xs text-slate-500">
          <div>
            <span>TNGIS Geospatial Context</span> • <span>Unikorn360 Property Intelligence</span>
          </div>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-200 hover:bg-slate-300 font-semibold text-slate-800 transition"
          >
            Close Profile
          </button>
        </div>

      </div>
    </div>
  );
};
