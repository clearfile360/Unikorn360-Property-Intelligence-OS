import React, { useState } from 'react';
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
  Globe, 
  Compass, 
  MapPin, 
  Layers, 
  ShieldCheck, 
  Search, 
  Loader2, 
  Sparkles,
  ArrowRight,
  Maximize2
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
  const [gisLayers] = useState(getGISLayers());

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
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-[#1F1F1F]">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#3ECF8E] bg-[#102518] px-2 py-0.5 rounded border border-emerald-900/50">
              TNGIS Integration Layer
            </span>
            <span className="text-[11px] font-medium text-[#888888]">
              Administrative Extents & Buffer Intelligence
            </span>
          </div>
          <h1 className="text-3xl font-serif text-white tracking-tight mt-1" style={{ fontFamily: 'Georgia, serif' }}>
            GIS Intelligence & Spatial Analysis
          </h1>
        </div>

        {/* Tool Switcher Tabs */}
        <div className="flex items-center gap-1 bg-[#111111] p-1 rounded-lg border border-[#1F1F1F] text-xs font-semibold">
          <button
            onClick={() => setActiveTool('EXPLORER')}
            className={`px-3 py-1.5 rounded-md transition cursor-pointer ${
              activeTool === 'EXPLORER' ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]' : 'text-[#888888] hover:text-white'
            }`}
          >
            Map Explorer
          </button>
          <button
            onClick={() => setActiveTool('SURROUNDINGS')}
            className={`px-3 py-1.5 rounded-md transition cursor-pointer ${
              activeTool === 'SURROUNDINGS' ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]' : 'text-[#888888] hover:text-white'
            }`}
          >
            Surroundings Analyzer
          </button>
          <button
            onClick={() => setActiveTool('NEAREST')}
            className={`px-3 py-1.5 rounded-md transition cursor-pointer ${
              activeTool === 'NEAREST' ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]' : 'text-[#888888] hover:text-white'
            }`}
          >
            Nearest Feature
          </button>
          <button
            onClick={() => setActiveTool('BOUNDARY')}
            className={`px-3 py-1.5 rounded-md transition cursor-pointer ${
              activeTool === 'BOUNDARY' ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]' : 'text-[#888888] hover:text-white'
            }`}
          >
            Boundary Validator
          </button>
        </div>
      </div>

      {/* Administrative Hierarchy Extent Selector (APIs 1, 2, 3, 4, 5, 6) */}
      <div className="bg-[#0C0C0C] p-4 rounded-xl border border-[#1F1F1F] shadow-sm flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <Globe className="w-4 h-4 text-[#3ECF8E]" />
          <span className="text-xs font-semibold text-white uppercase tracking-wider">Administrative Extent Zoom</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* District Dropdown */}
          <div className="flex items-center gap-1.5">
            <span className="text-[11px] text-[#666666] font-medium">District:</span>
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
              className="text-xs font-medium text-[#D0D0D0] bg-[#111111] border border-[#1F1F1F] rounded-md px-2.5 py-1.5 focus:outline-none focus:border-[#3ECF8E]"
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
            <span className="text-[11px] text-[#666666] font-medium">Taluk:</span>
            <select
              value={selectedTalukLgd}
              onChange={(e) => {
                setSelectedTalukLgd(e.target.value);
                const t = talukOptions.find(tal => tal.lgd_code === e.target.value);
                if (t && t.villages.length > 0) {
                  setSelectedVillageLgd(t.villages[0].lgd_code);
                }
              }}
              className="text-xs font-medium text-[#D0D0D0] bg-[#111111] border border-[#1F1F1F] rounded-md px-2.5 py-1.5 focus:outline-none focus:border-[#3ECF8E]"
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
            <span className="text-[11px] text-[#666666] font-medium">Revenue Village / Ward:</span>
            <select
              value={selectedVillageLgd}
              onChange={(e) => setSelectedVillageLgd(e.target.value)}
              className="text-xs font-medium text-[#D0D0D0] bg-[#111111] border border-[#1F1F1F] rounded-md px-2.5 py-1.5 focus:outline-none focus:border-[#3ECF8E]"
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
        <div className="bg-[#0C0C0C] rounded-xl border border-[#1F1F1F] p-5 shadow-sm space-y-4">
          
          {/* TOOL 1: EXPLORER / ACTIVE SELECTION */}
          {activeTool === 'EXPLORER' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#1F1F1F]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#3ECF8E]" />
                  <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Active Location Inspector</h3>
                </div>
              </div>

              {selectedProperty ? (
                <div className="space-y-3 text-xs">
                  <div className="p-3.5 bg-[#111111] border border-[#1F1F1F] rounded-xl space-y-1.5">
                    <div className="font-mono font-bold text-[#3ECF8E]">{selectedProperty.unikorn_property_id}</div>
                    <div className="font-semibold text-white">{selectedProperty.owner_name}</div>
                    <div className="text-[11px] text-[#888888]">{selectedProperty.address}</div>
                    <div className="pt-2 flex items-center justify-between">
                      <span className="font-mono font-bold text-red-400">Priority: {selectedProperty.intelligence_score}/100</span>
                      <button
                        onClick={() => onSelectProperty(selectedProperty)}
                        className="px-2.5 py-1 rounded bg-[#1F1F1F] hover:bg-[#2A2A2A] text-white border border-[#2A2A2A] font-semibold text-[11px] cursor-pointer"
                      >
                        Inspect 12-Pt Profile
                      </button>
                    </div>
                  </div>

                  <div className="p-3 bg-[#111111] border border-[#181818] rounded-xl space-y-1.5 font-mono text-[11px] text-[#A0A0A0]">
                    <div>GPS Lat: {selectedProperty.latitude}</div>
                    <div>GPS Lon: {selectedProperty.longitude}</div>
                    <div>Ward: {selectedProperty.village_name}</div>
                  </div>
                </div>
              ) : (
                <div className="text-xs text-[#666666] italic p-4 bg-[#111111] rounded-xl border border-[#181818] text-center">
                  Click any property pin or coordinate on the interactive map to inspect dynamic GIS spatial attributes.
                </div>
              )}
            </div>
          )}

          {/* TOOL 2: SURROUNDINGS ANALYZER (API 8) */}
          {activeTool === 'SURROUNDINGS' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#1F1F1F]">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-purple-400" />
                  <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Buffer Surroundings Analyzer</h3>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1F1528] text-purple-400 border border-purple-900/50">API 8</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[#888888] font-medium mb-1">Target GIS Layer</label>
                  <select
                    value={surroundingLayer}
                    onChange={(e) => setSurroundingLayer(e.target.value)}
                    className="w-full text-xs font-medium text-[#D0D0D0] bg-[#111111] border border-[#1F1F1F] rounded-lg p-2 focus:outline-none focus:border-[#3ECF8E]"
                  >
                    {gisLayers.filter(l => l.supports_buffer_analysis).map(l => (
                      <option key={l.layer_id} value={l.layer_id}>{l.layer_name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#888888] font-medium mb-1">Buffer Radius (Meters)</label>
                  <div className="flex gap-1.5">
                    {[50, 100, 250, 500, 1000].map(r => (
                      <button
                        key={r}
                        onClick={() => setSurroundingRadius(r)}
                        className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                          surroundingRadius === r ? 'bg-[#1F1F1F] text-white border border-[#3ECF8E]' : 'bg-[#111111] text-[#888888] border border-[#1F1F1F] hover:text-white'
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
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#3ECF8E] hover:bg-[#34b87d] text-black font-semibold transition disabled:opacity-40 cursor-pointer"
                >
                  {isAnalyzingSurroundings ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{isAnalyzingSurroundings ? 'Executing Buffer Query...' : 'Run Surroundings Query'}</span>
                </button>

                {surroundingResults && (
                  <div className="p-3 bg-[#111111] rounded-xl border border-[#1F1F1F] space-y-2 mt-3">
                    <div className="font-semibold text-white flex items-center justify-between">
                      <span>Features Found:</span>
                      <span className="text-sm font-mono text-[#3ECF8E]">{surroundingResults.total_count}</span>
                    </div>
                    <div className="space-y-1.5 max-h-44 overflow-y-auto">
                      {surroundingResults.features?.map((f: any, i: number) => (
                        <div key={i} className="p-2 bg-[#0C0C0C] rounded-lg border border-[#1A1A1A] text-[11px] flex justify-between">
                          <span className="font-medium text-[#D0D0D0]">{f.feature_name}</span>
                          <span className="font-mono text-purple-400 font-bold">{f.distance_meters}m</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TOOL 3: NEAREST FEATURE ANALYZER (API 9) */}
          {activeTool === 'NEAREST' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#1F1F1F]">
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-blue-400" />
                  <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Nearest Feature Analyzer</h3>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#101C2B] text-blue-400 border border-blue-900/50">API 9</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[#888888] font-medium mb-1">Infrastructure Layer</label>
                  <select
                    value={nearestLayer}
                    onChange={(e) => setNearestLayer(e.target.value)}
                    className="w-full text-xs font-medium text-[#D0D0D0] bg-[#111111] border border-[#1F1F1F] rounded-lg p-2 focus:outline-none focus:border-[#3ECF8E]"
                  >
                    {gisLayers.filter(l => l.supports_nearest_feature).map(l => (
                      <option key={l.layer_id} value={l.layer_id}>{l.layer_name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[#888888] font-medium mb-1">Number of Features</label>
                  <div className="flex gap-2">
                    {[1, 3, 5, 10].map(c => (
                      <button
                        key={c}
                        onClick={() => setNearestCount(c)}
                        className={`flex-1 py-1.5 rounded-md text-xs font-semibold transition cursor-pointer ${
                          nearestCount === c ? 'bg-[#1F1F1F] text-white border border-[#3ECF8E]' : 'bg-[#111111] text-[#888888] border border-[#1F1F1F] hover:text-white'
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
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#3ECF8E] hover:bg-[#34b87d] text-black font-semibold transition disabled:opacity-40 cursor-pointer"
                >
                  {isFindingNearest ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5" />}
                  <span>{isFindingNearest ? 'Locating Nearest Assets...' : 'Calculate Proximity'}</span>
                </button>

                {nearestResults.length > 0 && (
                  <div className="space-y-2 mt-3">
                    <div className="font-semibold text-white">Ranked Results:</div>
                    {nearestResults.map((f, i) => (
                      <div key={i} className="p-2.5 bg-[#111111] rounded-lg border border-[#1F1F1F] flex items-center justify-between text-xs">
                        <div>
                          <div className="font-semibold text-white">#{f.rank} {f.layer_name || 'Infrastructure Asset'}</div>
                          <div className="text-[10px] text-[#666666] font-mono">ID: {f.object_id}</div>
                        </div>
                        <span className="font-mono font-bold text-blue-400">{f.distance_meters}m</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* TOOL 4: BOUNDARY VALIDATOR (API 10) */}
          {activeTool === 'BOUNDARY' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-2 border-b border-[#1F1F1F]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#3ECF8E]" />
                  <h3 className="text-xs font-semibold text-white uppercase tracking-wider">Boundary Validation Engine</h3>
                </div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#102518] text-[#3ECF8E] border border-emerald-900/50">API 10</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[#888888] font-medium mb-1">Statutory Boundary Layer</label>
                  <select
                    value={boundaryLayer}
                    onChange={(e) => setBoundaryLayer(e.target.value)}
                    className="w-full text-xs font-medium text-[#D0D0D0] bg-[#111111] border border-[#1F1F1F] rounded-lg p-2 focus:outline-none focus:border-[#3ECF8E]"
                  >
                    {gisLayers.filter(l => l.supports_boundary_check).map(l => (
                      <option key={l.layer_id} value={l.layer_id}>{l.layer_name}</option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[#888888] font-medium mb-1">Attribute Column</label>
                    <input
                      type="text"
                      value={boundaryAttributeCol}
                      onChange={(e) => setBoundaryAttributeCol(e.target.value)}
                      className="w-full text-xs text-white bg-[#111111] border border-[#1F1F1F] rounded-lg p-2 focus:outline-none focus:border-[#3ECF8E]"
                    />
                  </div>
                  <div>
                    <label className="block text-[#888888] font-medium mb-1">Expected Value</label>
                    <input
                      type="text"
                      value={boundaryAttributeVal}
                      onChange={(e) => setBoundaryAttributeVal(e.target.value)}
                      className="w-full text-xs text-white bg-[#111111] border border-[#1F1F1F] rounded-lg p-2 focus:outline-none focus:border-[#3ECF8E]"
                    />
                  </div>
                </div>

                <button
                  onClick={handleRunBoundaryCheck}
                  disabled={!selectedProperty || isValidatingBoundary}
                  className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-[#3ECF8E] hover:bg-[#34b87d] text-black font-semibold transition disabled:opacity-40 cursor-pointer"
                >
                  {isValidatingBoundary ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ShieldCheck className="w-3.5 h-3.5" />}
                  <span>{isValidatingBoundary ? 'Validating Geometry...' : 'Validate Coordinate'}</span>
                </button>

                {boundaryResult && (
                  <div className={`p-4 rounded-xl border mt-3 space-y-1.5 text-xs ${
                    boundaryResult.status === 'INSIDE'
                      ? 'bg-[#102518] border-emerald-900/50 text-emerald-200'
                      : boundaryResult.status === 'UNABLE_TO_VERIFY'
                      ? 'bg-[#251F10] border-amber-900/50 text-amber-200'
                      : 'bg-[#251010] border-red-900/50 text-red-200'
                  }`}>
                    <div className="font-semibold flex items-center justify-between text-sm">
                      <span>{boundaryResult.status_text}</span>
                      <span className={`text-[10px] font-mono px-2 py-0.5 rounded ${
                        boundaryResult.status === 'INSIDE'
                          ? 'bg-emerald-950 text-emerald-300 border border-emerald-800'
                          : boundaryResult.status === 'UNABLE_TO_VERIFY'
                          ? 'bg-amber-950 text-amber-300 border border-amber-800'
                          : 'bg-red-950 text-red-300 border border-red-800'
                      }`}>
                        {boundaryResult.status || (boundaryResult.is_inside ? 'INSIDE' : 'NOT_INSIDE')}
                      </span>
                    </div>
                    <div className="text-[11px] leading-relaxed opacity-85">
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

        {/* Right Column: Full Interactive Map with Buffers & Highlighted Proximities */}
        <div className="lg:col-span-2 space-y-3">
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
            height="calc(100vh - 18rem)"
          />
        </div>

      </div>

    </div>
  );
};
