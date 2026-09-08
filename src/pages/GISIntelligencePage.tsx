import React, { useState, useEffect } from 'react';
import { useProperties } from '../context/PropertyContext';
import { PropertyMap } from '../components/map/PropertyMap';
import { TN_ADMIN_DATA } from '../services/tngis/tngisSyntheticData';
import { getGISLayers } from '../services/tngis/tngisLayers';
import { 
  getGISAttributes, 
  getBufferAttributes, 
  getNearestFeature, 
  getInsideBoundary 
} from '../services/tngis/tngisApis';
import { 
  getStreetViewMetadata, 
  StreetViewMetadataResult, 
  GoogleStreetViewViewer 
} from '../services/googleStreetView';
import { 
  Globe, 
  Compass, 
  MapPin, 
  Layers, 
  ShieldCheck, 
  Search, 
  Loader2, 
  Sparkles,
  ArrowRight,
  Maximize2,
  Eye,
  Calendar,
  ExternalLink,
  Map as MapIcon,
  AlertCircle,
  Info
} from 'lucide-react';

interface GISIntelligencePageProps {
  initialTool?: 'EXPLORER' | 'SURROUNDINGS' | 'NEAREST' | 'BOUNDARY';
  onSelectProperty: (property: any) => void;
}

export const GISIntelligencePage: React.FC<GISIntelligencePageProps> = ({
  initialTool = 'EXPLORER',
  onSelectProperty,
}) => {
  const {
    properties,
    selectedProperty,
    setSelectedProperty,
    selectedDistrictLgd,
    setSelectedDistrictLgd,
    selectedTalukLgd,
    setSelectedTalukLgd,
    selectedVillageLgd,
    setSelectedVillageLgd,
    createPropertyFromCoordinates,
  } = useProperties();

  const [activeTool, setActiveTool] = useState<'EXPLORER' | 'SURROUNDINGS' | 'NEAREST' | 'BOUNDARY'>(initialTool);
  const [viewMode, setViewMode] = useState<'MAP' | 'STREET_VIEW'>('MAP');
  const [gisLayers] = useState(getGISLayers());

  // Street View State (Metadata-first workflow)
  const [streetViewMeta, setStreetViewMeta] = useState<StreetViewMetadataResult | null>(null);
  const [isLoadingStreetViewMeta, setIsLoadingStreetViewMeta] = useState(false);

  // Surroundings Analyzer state
  const [surroundingLayer, setSurroundingLayer] = useState('tn_water_bodies_crz');
  const [surroundingRadius, setSurroundingRadius] = useState<number>(250);
  const [surroundingResults, setSurroundingResults] = useState<any>(null);
  const [isAnalyzingSurroundings, setIsAnalyzingSurroundings] = useState(false);

  // Nearest Feature state
  const [nearestLayer, setNearestLayer] = useState('tn_highways_major_roads');
  const [nearestCount, setNearestCount] = useState<number>(3);
  const [nearestResults, setNearestResults] = useState<any[]>([]);
  const [isFindingNearest, setIsFindingNearest] = useState(false);

  // Boundary Validation state
  const [boundaryLayer, setBoundaryLayer] = useState('tn_admin_ward_boundary');
  const [boundaryAttributeCol, setBoundaryAttributeCol] = useState('ward_number');
  const [boundaryAttributeVal, setBoundaryAttributeVal] = useState('Ward 12');
  const [boundaryResult, setBoundaryResult] = useState<any>(null);
  const [isValidatingBoundary, setIsValidatingBoundary] = useState(false);

  // Administrative Selectors
  const currentDistrict = TN_ADMIN_DATA.find(d => d.lgd_code === selectedDistrictLgd) || TN_ADMIN_DATA[0];
  const talukOptions = currentDistrict.taluks;
  const currentTaluk = talukOptions.find(t => t.lgd_code === selectedTalukLgd) || talukOptions[0];
  const villageOptions = currentTaluk?.villages || [];

  // Metadata-first Street View query whenever selected property changes
  useEffect(() => {
    if (!selectedProperty) {
      setStreetViewMeta(null);
      return;
    }

    let isMounted = true;
    setIsLoadingStreetViewMeta(true);

    getStreetViewMetadata(selectedProperty.latitude, selectedProperty.longitude)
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
  }, [selectedProperty?.latitude, selectedProperty?.longitude]);

  const handleRunSurroundings = async () => {
    if (!selectedProperty) return;
    setIsAnalyzingSurroundings(true);
    try {
      const res = await getBufferAttributes(
        surroundingLayer,
        selectedProperty.latitude,
        selectedProperty.longitude,
        surroundingRadius
      );
      setSurroundingResults(res.data);
    } finally {
      setIsAnalyzingSurroundings(false);
    }
  };

  const handleRunNearest = async () => {
    if (!selectedProperty) return;
    setIsFindingNearest(true);
    try {
      const res = await getNearestFeature(
        nearestLayer,
        selectedProperty.latitude,
        selectedProperty.longitude,
        nearestCount
      );
      setNearestResults(res.data?.features || []);
    } finally {
      setIsFindingNearest(false);
    }
  };

  const handleRunBoundaryCheck = async () => {
    if (!selectedProperty) return;
    setIsValidatingBoundary(true);
    setBoundaryResult(null);
    try {
      const res = await getInsideBoundary(
        boundaryLayer,
        selectedProperty.latitude,
        selectedProperty.longitude,
        boundaryAttributeCol,
        boundaryAttributeVal
      );
      if (res.success && res.data) {
        setBoundaryResult({
          ...res.data,
          status: res.data.is_inside ? 'INSIDE' : 'NOT_INSIDE',
        });
      } else {
        setBoundaryResult({
          is_inside: false,
          status: 'UNABLE_TO_VERIFY',
          status_text: 'Unable to verify boundary',
          error_details: res.error || 'TNGIS statutory geometry verification service unreachable.',
        });
      }
    } catch (err: any) {
      setBoundaryResult({
        is_inside: false,
        status: 'UNABLE_TO_VERIFY',
        status_text: 'Unable to verify boundary',
        error_details: err?.message || 'Network exception occurred during spatial query.',
      });
    } finally {
      setIsValidatingBoundary(false);
    }
  };

  const highlightedNearby = nearestResults.map(f => ({
    lat: f.latitude,
    lon: f.longitude,
    name: f.layer_name || 'Infrastructure POI',
    distance: f.distance_meters,
  }));

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 font-bold">
              TNGIS Integration Layer
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              Administrative Extents & Buffer Intelligence
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            GIS Intelligence & Spatial Analysis
          </h1>
        </div>

        {/* Tool Switcher Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setActiveTool('EXPLORER')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTool === 'EXPLORER' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Map Explorer
          </button>
          <button
            onClick={() => setActiveTool('SURROUNDINGS')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTool === 'SURROUNDINGS' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Surroundings Analyzer
          </button>
          <button
            onClick={() => setActiveTool('NEAREST')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTool === 'NEAREST' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Nearest Feature
          </button>
          <button
            onClick={() => setActiveTool('BOUNDARY')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTool === 'BOUNDARY' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Boundary Validator
          </button>
        </div>
      </div>

      {/* Administrative Hierarchy Extent Selector */}
      <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-teal-600" />
          <span className="text-xs font-bold text-slate-800 uppercase tracking-wider">Administrative Extent Zoom</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* District Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-slate-500 font-medium">District:</span>
            <select
              value={selectedDistrictLgd}
              onChange={(e) => {
                setSelectedDistrictLgd(e.target.value);
                const d = TN_ADMIN_DATA.find(dist => dist.lgd_code === e.target.value);
                if (d && d.taluks.length > 0) {
                  setSelectedTalukLgd(d.taluks[0].lgd_code);
                  if (d.taluks[0].villages.length > 0) {
                    setSelectedVillageLgd(d.taluks[0].villages[0].lgd_code);
                  }
                }
              }}
              className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-teal-500"
            >
              {TN_ADMIN_DATA.map((dist) => (
                <option key={dist.lgd_code} value={dist.lgd_code}>
                  {dist.district_name} (LGD: {dist.lgd_code})
                </option>
              ))}
            </select>
          </div>

          {/* Taluk Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-slate-500 font-medium">Taluk:</span>
            <select
              value={selectedTalukLgd}
              onChange={(e) => {
                setSelectedTalukLgd(e.target.value);
                const t = talukOptions.find(tal => tal.lgd_code === e.target.value);
                if (t && t.villages.length > 0) {
                  setSelectedVillageLgd(t.villages[0].lgd_code);
                }
              }}
              className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-teal-500"
            >
              {talukOptions.map((t) => (
                <option key={t.lgd_code} value={t.lgd_code}>
                  {t.taluk_name} (LGD: {t.lgd_code})
                </option>
              ))}
            </select>
          </div>

          {/* Village / Ward Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-slate-500 font-medium">Revenue Village / Ward:</span>
            <select
              value={selectedVillageLgd}
              onChange={(e) => setSelectedVillageLgd(e.target.value)}
              className="text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 focus:outline-none focus:border-teal-500"
            >
              {villageOptions.map((v) => (
                <option key={v.lgd_code} value={v.lgd_code}>
                  {v.village_name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column: Dedicated Tool Parameters & Results */}
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
          
          {/* TOOL 1: EXPLORER / ACTIVE SELECTION */}
          {activeTool === 'EXPLORER' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-teal-600" />
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Active Location Inspector</h3>
                </div>
              </div>

              {selectedProperty ? (
                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5">
                    <div className="font-mono font-bold text-teal-700">{selectedProperty.unikorn_property_id}</div>
                    <div className="font-semibold text-slate-900">{selectedProperty.owner_name}</div>
                    <div className="text-[11px] text-slate-500">{selectedProperty.address}</div>
                    <div className="pt-2 flex items-center justify-between">
                      <span className="font-mono font-bold text-red-600">Priority: {selectedProperty.intelligence_score}/100</span>
                      <button
                        onClick={() => onSelectProperty(selectedProperty)}
                        className="px-2.5 py-1 rounded-lg bg-white hover:bg-slate-100 text-slate-800 border border-slate-300 font-semibold text-[11px] cursor-pointer shadow-xs"
                      >
                        Inspect 12-Pt Profile
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-1.5 font-mono text-[11px] text-slate-600">
                    <div>GPS Lat: {selectedProperty.latitude}</div>
                    <div>GPS Lon: {selectedProperty.longitude}</div>
                    <div>Ward: {selectedProperty.village_name}</div>
                  </div>

                  {/* Google Street View Intelligence Module */}
                  <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl space-y-2.5">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1.5">
                        <Eye className="w-3.5 h-3.5 text-teal-600" />
                        <span className="text-[11px] font-bold text-slate-900 uppercase tracking-wider">Street View Intelligence</span>
                      </div>
                      <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white text-slate-600 border border-slate-200">
                        Google Platform
                      </span>
                    </div>

                    {isLoadingStreetViewMeta ? (
                      <div className="flex items-center gap-2 py-2 text-slate-500 text-[11px]">
                        <Loader2 className="w-3.5 h-3.5 animate-spin text-teal-600" />
                        <span>Querying Street View Metadata API...</span>
                      </div>
                    ) : streetViewMeta?.imagery_available ? (
                      <div className="space-y-2">
                        <div className="flex items-center justify-between text-[11px]">
                          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-emerald-50 text-emerald-700 font-semibold border border-emerald-200">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            Street View Available
                          </span>
                          {streetViewMeta.date && (
                            <span className="text-slate-500 flex items-center gap-1">
                              <Calendar className="w-3 h-3 text-teal-600" />
                              {streetViewMeta.date}
                            </span>
                          )}
                        </div>

                        {streetViewMeta.distance_meters !== undefined && (
                          <div className="text-[10px] text-slate-500">
                            Nearest Panorama: <span className="font-mono font-medium text-slate-700">~{streetViewMeta.distance_meters}m</span> from parcel centroid
                          </div>
                        )}

                        <button
                          onClick={() => setViewMode('STREET_VIEW')}
                          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-bold text-xs shadow-xs transition cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>Open Street View</span>
                        </button>
                      </div>
                    ) : streetViewMeta?.status === 'KEY_NOT_CONFIGURED' ? (
                      <div className="space-y-1.5 text-[11px]">
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-amber-50 text-amber-700 font-semibold border border-amber-200">
                          <AlertCircle className="w-3 h-3" />
                          Key Not Configured
                        </div>
                        <p className="text-slate-500 text-[10px] leading-relaxed">
                          GOOGLE_MAPS_API_KEY is not configured in environment. The rest of Property Intelligence functions normally without interruption.
                        </p>
                      </div>
                    ) : (
                      <div className="space-y-1.5 text-[11px]">
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-slate-100 text-slate-600 font-semibold border border-slate-200">
                          <AlertCircle className="w-3 h-3" />
                          Imagery Unavailable
                        </div>
                        <p className="text-slate-500 text-[10px] leading-relaxed">
                          Street View imagery is unavailable near this property.
                        </p>
                        <div className="p-1.5 bg-white rounded border border-slate-200 text-[9px] text-slate-500">
                          Note: Unavailable imagery is not treated as a property anomaly.
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                <div className="text-xs text-slate-500 italic p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
                  Click any property pin or coordinate on the interactive map to inspect dynamic GIS spatial attributes.
                </div>
              )}
            </div>
          )}

          {/* TOOL 2: SURROUNDINGS ANALYZER */}
          {activeTool === 'SURROUNDINGS' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-purple-600" />
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Buffer Surroundings Analyzer</h3>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-purple-50 text-purple-700 border border-purple-200">API 8</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Target GIS Layer</label>
                  <select
                    value={surroundingLayer}
                    onChange={(e) => setSurroundingLayer(e.target.value)}
                    className="w-full text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-teal-500"
                  >
                    {gisLayers.filter(l => l.supports_buffer_analysis).map(l => (
                      <option key={l.layer_id} value={l.layer_id}>{l.layer_name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">Buffer Radius (Meters)</label>
                  <div className="flex gap-1.5">
                    {[50, 100, 250, 500, 1000].map(r => (
                      <button
                        key={r}
                        onClick={() => setSurroundingRadius(r)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          surroundingRadius === r ? 'bg-teal-600 text-white border border-teal-600 shadow-xs' : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {r}m
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleRunSurroundings}
                  disabled={!selectedProperty || isAnalyzingSurroundings}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold transition disabled:opacity-40 cursor-pointer shadow-xs"
                >
                  {isAnalyzingSurroundings ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{isAnalyzingSurroundings ? 'Executing Buffer Query...' : 'Run Surroundings Query'}</span>
                </button>

                {surroundingResults && (
                  <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 space-y-2 mt-3">
                    <div className="font-semibold text-slate-900 flex items-center justify-between">
                      <span>Features Found:</span>
                      <span className="text-sm font-mono font-bold text-teal-700">{surroundingResults.total_count}</span>
                    </div>
                    <div className="space-y-1.5 max-h-44 overflow-y-auto">
                      {surroundingResults.features?.map((f: any, i: number) => (
                        <div key={i} className="p-2 bg-white rounded-lg border border-slate-200 text-[11px] flex justify-between shadow-xs">
                          <span className="font-medium text-slate-800">{f.feature_name}</span>
                          <span className="font-mono text-purple-700 font-bold">{f.distance_meters}m</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TOOL 3: NEAREST FEATURE ANALYZER */}
          {activeTool === 'NEAREST' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-blue-600" />
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Nearest Feature Analyzer</h3>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-blue-50 text-blue-700 border border-blue-200">API 9</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Infrastructure Layer</label>
                  <select
                    value={nearestLayer}
                    onChange={(e) => setNearestLayer(e.target.value)}
                    className="w-full text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-teal-500"
                  >
                    {gisLayers.filter(l => l.supports_nearest_feature).map(l => (
                      <option key={l.layer_id} value={l.layer_id}>{l.layer_name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-600 font-medium mb-1">Number of Features</label>
                  <div className="flex gap-2">
                    {[1, 3, 5, 10].map(c => (
                      <button
                        key={c}
                        onClick={() => setNearestCount(c)}
                        className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition cursor-pointer ${
                          nearestCount === c ? 'bg-teal-600 text-white border border-teal-600 shadow-xs' : 'bg-slate-100 text-slate-600 border border-slate-200 hover:bg-slate-200'
                        }`}
                      >
                        {c} Nearest
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  onClick={handleRunNearest}
                  disabled={!selectedProperty || isFindingNearest}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold transition disabled:opacity-40 cursor-pointer shadow-xs"
                >
                  {isFindingNearest ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{isFindingNearest ? 'Locating Nearest Assets...' : 'Calculate Proximity'}</span>
                </button>

                {nearestResults.length > 0 && (
                  <div className="space-y-2 mt-3">
                    <div className="font-semibold text-slate-900">Ranked Results:</div>
                    {nearestResults.map((f, i) => (
                      <div key={i} className="p-2.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center justify-between text-xs">
                        <div>
                          <div className="font-semibold text-slate-900">#{f.rank} {f.layer_name || 'Infrastructure Asset'}</div>
                          <div className="text-[10px] text-slate-500 font-mono">ID: {f.object_id}</div>
                        </div>
                        <span className="font-mono font-bold text-blue-700">{f.distance_meters}m</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TOOL 4: BOUNDARY VALIDATOR */}
          {activeTool === 'BOUNDARY' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-teal-600" />
                  <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Boundary Validation Engine</h3>
                </div>
                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">API 10</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Statutory Boundary Layer</label>
                  <select
                    value={boundaryLayer}
                    onChange={(e) => setBoundaryLayer(e.target.value)}
                    className="w-full text-xs font-medium text-slate-700 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-teal-500"
                  >
                    {gisLayers.filter(l => l.supports_boundary_check).map(l => (
                      <option key={l.layer_id} value={l.layer_id}>{l.layer_name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Attribute Column</label>
                    <input
                      type="text"
                      value={boundaryAttributeCol}
                      onChange={(e) => setBoundaryAttributeCol(e.target.value)}
                      className="w-full text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Expected Value</label>
                    <input
                      type="text"
                      value={boundaryAttributeVal}
                      onChange={(e) => setBoundaryAttributeVal(e.target.value)}
                      className="w-full text-xs text-slate-900 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-teal-500"
                    />
                  </div>
                </div>

                <button
                  onClick={handleRunBoundaryCheck}
                  disabled={!selectedProperty || isValidatingBoundary}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold transition disabled:opacity-40 cursor-pointer shadow-xs"
                >
                  {isValidatingBoundary ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                  <span>{isValidatingBoundary ? 'Validating Geometry...' : 'Validate Coordinate'}</span>
                </button>

                {boundaryResult && (
                  <div className={`p-4 rounded-xl border mt-3 space-y-1.5 text-xs ${
                    boundaryResult.status === 'INSIDE'
                      ? 'bg-emerald-50 border-emerald-200 text-emerald-900'
                      : boundaryResult.status === 'UNABLE_TO_VERIFY'
                      ? 'bg-amber-50 border-amber-200 text-amber-900'
                      : 'bg-red-50 border-red-200 text-red-900'
                  }`}>
                    <div className="font-semibold flex items-center justify-between text-sm">
                      <span>{boundaryResult.status_text}</span>
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        boundaryResult.status === 'INSIDE'
                          ? 'bg-emerald-100 text-emerald-800 border border-emerald-300'
                          : boundaryResult.status === 'UNABLE_TO_VERIFY'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-red-100 text-red-800 border border-red-300'
                      }`}>
                        {boundaryResult.status || (boundaryResult.is_inside ? 'INSIDE' : 'NOT_INSIDE')}
                      </span>
                    </div>
                    <div className="text-[11px] leading-relaxed opacity-90">
                      {boundaryResult.status === 'UNABLE_TO_VERIFY' ? (
                        <span>{boundaryResult.error_details || 'The spatial validation service was unable to evaluate this boundary query. API failures are never displayed as NOT INSIDE.'}</span>
                      ) : (
                        <span>The coordinate ({selectedProperty?.latitude}, {selectedProperty?.longitude}) was evaluated against statutory polygon {boundaryLayer} ({boundaryAttributeCol} = {boundaryAttributeVal}).</span>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>

        {/* Right Column: Full Interactive Map / Street View Viewer */}
        <div className="lg:col-span-2 space-y-3">
          {/* Visual Mode Switcher (MAP vs STREET VIEW) */}
          <div className="flex items-center justify-between bg-white px-4 py-2 rounded-xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2">
              <span className="text-xs font-semibold text-slate-500">Active Viewport:</span>
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200">
                <button
                  onClick={() => setViewMode('MAP')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                    viewMode === 'MAP'
                      ? 'bg-white text-teal-800 shadow-xs border border-slate-200'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <MapIcon className="w-3.5 h-3.5 text-teal-600" />
                  <span>Map & Overlays</span>
                </button>
                <button
                  onClick={() => setViewMode('STREET_VIEW')}
                  className={`flex items-center gap-1.5 px-3 py-1 rounded-md text-xs font-semibold transition cursor-pointer ${
                    viewMode === 'STREET_VIEW'
                      ? 'bg-teal-50 text-teal-800 border border-teal-200 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Eye className="w-3.5 h-3.5 text-teal-600" />
                  <span>Google Street View</span>
                  {streetViewMeta?.imagery_available && (
                    <span className="w-1.5 h-1.5 rounded-full bg-teal-600"></span>
                  )}
                </button>
              </div>
            </div>

            <div className="text-[11px] text-slate-500 flex items-center gap-2">
              {viewMode === 'MAP' ? (
                <span>TNGIS Geospatial + Satellite Basemap</span>
              ) : (
                <span className="font-mono text-teal-700 font-medium">Google Maps Dynamic Street View</span>
              )}
            </div>
          </div>

          {/* Viewport Content */}
          {viewMode === 'MAP' ? (
            <PropertyMap
              properties={properties}
              selectedProperty={selectedProperty}
              onSelectProperty={(p) => {
                setSelectedProperty(p);
                onSelectProperty(p);
              }}
              showBuffersForSelected={activeTool === 'SURROUNDINGS'}
              bufferRadiusMeters={surroundingRadius}
              highlightedFeatures={activeTool === 'NEAREST' ? highlightedNearby : []}
              height="calc(100vh - 21rem)"
            />
          ) : selectedProperty ? (
            <GoogleStreetViewViewer
              latitude={selectedProperty.latitude}
              longitude={selectedProperty.longitude}
              metadata={streetViewMeta}
              propertyTitle={`${selectedProperty.unikorn_property_id} - ${selectedProperty.address}`}
              onClose={() => setViewMode('MAP')}
              height="calc(100vh - 21rem)"
            />
          ) : (
            <div className="h-[calc(100vh-21rem)] bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col items-center justify-center p-8 text-center space-y-3">
              <div className="w-12 h-12 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-400">
                <Eye className="w-6 h-6" />
              </div>
              <h4 className="text-sm font-semibold text-slate-800">No Property Selected for Street View</h4>
              <p className="text-xs text-slate-500 max-w-sm leading-relaxed">
                Please switch to Map view and click on any property parcel pin, or choose a property from the explorer to preview ground-level Street View imagery.
              </p>
              <button
                onClick={() => setViewMode('MAP')}
                className="mt-2 px-4 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-800 text-xs font-semibold border border-slate-200 transition cursor-pointer"
              >
                Return to Map & Overlays
              </button>
            </div>
          )}
        </div>

      </div>

    </div>
  );
};
