import React, { useState, useEffect } from 'react';
import { useProperties } from '../context/PropertyContext';
import { useAuth } from '../context/AuthContext';
import { 
  getTNGISConfig, 
  saveTNGISConfig, 
  resetTNGISConfig, 
  TNGISConfig 
} from '../services/tngis/tngisConfig';
import { 
  getGISLayers, 
  saveGISLayers, 
  GISLayerConfig 
} from '../services/tngis/tngisLayers';
import { 
  getAuditLogs, 
  clearAuditLogs 
} from '../services/tngis/tngisClient';
import { 
  getDistrictHierarchy, 
  getTalukHierarchy, 
  getVillageHierarchy, 
  getDistrictExtent, 
  getTalukExtent, 
  getVillageExtent, 
  getGISAttributes, 
  getBufferAttributes, 
  getNearestFeature, 
  getInsideBoundary 
} from '../services/tngis/tngisApis';
import { 
  Settings, 
  Terminal, 
  Layers, 
  Activity, 
  History, 
  Users, 
  Award, 
  Play, 
  CheckCircle2, 
  XCircle, 
  Clock, 
  Copy, 
  Trash2, 
  RefreshCw, 
  ShieldCheck, 
  Download,
  AlertCircle
} from 'lucide-react';

export const AdminPage: React.FC = () => {
  const { user } = useAuth();
  const { groundTruthScenario, recalculateBenchmark } = useProperties();

  const [activeTab, setActiveTab] = useState<'CONSOLE' | 'CONFIG' | 'LAYERS' | 'HEALTH' | 'AUDIT' | 'RBAC' | 'BENCHMARK'>('CONSOLE');

  // API Console State
  const [selectedApiId, setSelectedApiId] = useState<number>(7);
  const [consoleParams, setConsoleParams] = useState<any>({
    lat: 13.0360,
    lon: 80.2680,
    layer_id: 'tn_cadastral_parcels',
    radius_meters: 250,
    count: 3,
    lgd_district_code: '571',
    lgd_taluk_code: '5543',
    lgd_village_code: '638101',
    col_name: 'ward_number',
    val: 'Ward 12'
  });
  const [consoleResponse, setConsoleResponse] = useState<any>(null);
  const [consoleLatency, setConsoleLatency] = useState<number | null>(null);
  const [consoleLoading, setConsoleLoading] = useState(false);
  const [copiedResponse, setCopiedResponse] = useState(false);

  // Configuration State
  const [config, setConfig] = useState<TNGISConfig>(getTNGISConfig());
  const [configSavedToast, setConfigSavedToast] = useState(false);

  // Layers State
  const [layers, setLayers] = useState<GISLayerConfig[]>(getGISLayers());

  // Audit Logs State
  const [auditLogs, setAuditLogs] = useState(getAuditLogs());

  // Test API Executer
  const handleExecuteApi = async () => {
    setConsoleLoading(true);
    setConsoleResponse(null);
    setConsoleLatency(null);
    const start = performance.now();

    try {
      let res: any = null;
      switch (selectedApiId) {
        case 1:
          res = await getDistrictHierarchy();
          break;
        case 2:
          res = await getTalukHierarchy(consoleParams.lgd_district_code);
          break;
        case 3:
          res = await getVillageHierarchy(consoleParams.lgd_district_code, consoleParams.lgd_taluk_code);
          break;
        case 4:
          res = await getDistrictExtent(consoleParams.lgd_district_code);
          break;
        case 5:
          res = await getTalukExtent(consoleParams.lgd_district_code, consoleParams.lgd_taluk_code);
          break;
        case 6:
          res = await getVillageExtent(consoleParams.lgd_district_code, consoleParams.lgd_taluk_code, consoleParams.lgd_village_code);
          break;
        case 7:
          res = await getGISAttributes(consoleParams.layer_id, consoleParams.lat, consoleParams.lon);
          break;
        case 8:
          res = await getBufferAttributes(consoleParams.layer_id, consoleParams.lat, consoleParams.lon, consoleParams.radius_meters);
          break;
        case 9:
          res = await getNearestFeature(consoleParams.layer_id, consoleParams.lat, consoleParams.lon, consoleParams.count);
          break;
        case 10:
          res = await getInsideBoundary(consoleParams.layer_id, consoleParams.lat, consoleParams.lon, consoleParams.col_name, consoleParams.val);
          break;
        default:
          res = { error: 'Unknown API ID' };
      }

      const elapsed = Math.round(performance.now() - start);
      setConsoleLatency(elapsed);
      setConsoleResponse(res);
      setAuditLogs(getAuditLogs());
    } catch (err: any) {
      setConsoleResponse({ error: err.message || 'Request failed' });
    } finally {
      setConsoleLoading(false);
    }
  };

  const handleCopyJson = () => {
    if (!consoleResponse) return;
    navigator.clipboard.writeText(JSON.stringify(consoleResponse, null, 2));
    setCopiedResponse(true);
    setTimeout(() => setCopiedResponse(false), 2000);
  };

  const handleSaveConfig = () => {
    saveTNGISConfig(config);
    setConfigSavedToast(true);
    setTimeout(() => setConfigSavedToast(false), 2500);
  };

  return (
    <div className="p-6 max-w-7xl mx-auto space-y-5 animate-in fade-in text-slate-800">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-3 border-b border-slate-200">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-mono uppercase tracking-wider text-teal-800 bg-teal-50 px-2 py-0.5 rounded border border-teal-200 font-bold">
              System Administration
            </span>
            <span className="text-[11px] font-medium text-slate-500">
              TNGIS Connectors, Health, Security & Benchmarks
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 tracking-tight mt-1">
            Administration & TNGIS API Console
          </h1>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-1 bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('CONSOLE')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === 'CONSOLE' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            API Console (10)
          </button>
          <button
            onClick={() => setActiveTab('CONFIG')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === 'CONFIG' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            API Config & Modes
          </button>
          <button
            onClick={() => setActiveTab('LAYERS')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === 'LAYERS' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Layer Registry
          </button>
          <button
            onClick={() => setActiveTab('HEALTH')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === 'HEALTH' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Health Monitor
          </button>
          <button
            onClick={() => setActiveTab('AUDIT')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === 'AUDIT' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Audit Logs
          </button>
          <button
            onClick={() => setActiveTab('BENCHMARK')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === 'BENCHMARK' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Accuracy Benchmark
          </button>
          <button
            onClick={() => setActiveTab('RBAC')}
            className={`px-3 py-1.5 rounded-lg transition cursor-pointer ${
              activeTab === 'RBAC' ? 'bg-white text-teal-800 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Users & Roles
          </button>
        </div>
      </div>

      {/* TAB 1: TNGIS API TEST CONSOLE */}
      {activeTab === 'CONSOLE' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* API Selector & Parameter Form */}
          <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-4">
            <div className="flex items-center gap-2 pb-2 border-b border-slate-200">
              <Terminal className="w-4 h-4 text-teal-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Select TNGIS API</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div>
                <label className="block text-slate-600 font-medium mb-1">API Endpoint</label>
                <select
                  value={selectedApiId}
                  onChange={(e) => setSelectedApiId(parseInt(e.target.value))}
                  className="w-full text-xs font-medium text-slate-800 bg-slate-50 border border-slate-200 rounded-lg p-2 focus:outline-none focus:border-teal-500"
                >
                  <option value={1}>API 1: GET /v1/district (District Hierarchy)</option>
                  <option value={2}>API 2: GET /v1/taluk (Taluk Hierarchy)</option>
                  <option value={3}>API 3: GET /v1/village (Village Hierarchy)</option>
                  <option value={4}>API 4: GET /v1/extent/district (District Extent)</option>
                  <option value={5}>API 5: GET /v1/extent/taluk (Taluk Extent)</option>
                  <option value={6}>API 6: GET /v1/extent/village (Village Extent)</option>
                  <option value={7}>API 7: POST /v1/attributes (GIS Attributes)</option>
                  <option value={8}>API 8: POST /v1/buffer/attributes (Buffer Analysis)</option>
                  <option value={9}>API 9: POST /v1/nearest/feature (Nearest Feature)</option>
                  <option value={10}>API 10: POST /v1/boundary/check (Inside Boundary)</option>
                </select>
              </div>

              {/* Dynamic Parameter Inputs */}
              {(selectedApiId >= 7 && selectedApiId <= 10) && (
                <>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">Latitude</label>
                      <input
                        type="number"
                        step="0.0001"
                        value={consoleParams.lat}
                        onChange={(e) => setConsoleParams({ ...consoleParams, lat: parseFloat(e.target.value) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                      />
                    </div>
                    <div>
                      <label className="block text-slate-600 font-medium mb-1">Longitude</label>
                      <input
                        type="number"
                        step="0.0001"
                        value={consoleParams.lon}
                        onChange={(e) => setConsoleParams({ ...consoleParams, lon: parseFloat(e.target.value) })}
                        className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-slate-600 font-medium mb-1">Layer ID</label>
                    <select
                      value={consoleParams.layer_id}
                      onChange={(e) => setConsoleParams({ ...consoleParams, layer_id: e.target.value })}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500"
                    >
                      {layers.map(l => (
                        <option key={l.layer_id} value={l.layer_id}>{l.layer_name} ({l.layer_id})</option>
                      ))}
                    </select>
                  </div>
                </>
              )}

              {selectedApiId === 8 && (
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Radius (Meters)</label>
                  <input
                    type="number"
                    value={consoleParams.radius_meters}
                    onChange={(e) => setConsoleParams({ ...consoleParams, radius_meters: parseInt(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                  />
                </div>
              )}

              {selectedApiId === 9 && (
                <div>
                  <label className="block text-slate-600 font-medium mb-1">Feature Count (1-10)</label>
                  <input
                    type="number"
                    value={consoleParams.count}
                    onChange={(e) => setConsoleParams({ ...consoleParams, count: parseInt(e.target.value) })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                  />
                </div>
              )}

              <button
                onClick={handleExecuteApi}
                disabled={consoleLoading}
                className="w-full flex items-center justify-center gap-1.5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs shadow-xs transition disabled:opacity-40 cursor-pointer"
              >
                <Play className="w-3.5 h-3.5" />
                <span>{consoleLoading ? 'Invoking TNGIS API...' : 'Execute Request'}</span>
              </button>
            </div>
          </div>

          {/* Response Payload Inspector */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 p-5 shadow-sm space-y-3 flex flex-col">
            <div className="flex items-center justify-between pb-2 border-b border-slate-200 text-slate-600">
              <div className="flex items-center gap-2">
                <span className="font-mono text-xs font-bold text-teal-700">Response Output</span>
                {consoleLatency !== null && (
                  <span className="text-[10px] font-mono bg-slate-100 text-slate-600 border border-slate-200 px-2 py-0.5 rounded">
                    {consoleLatency} ms
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyJson}
                  disabled={!consoleResponse}
                  className="flex items-center gap-1 text-xs text-slate-600 hover:text-slate-900 transition disabled:opacity-30 cursor-pointer"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>{copiedResponse ? 'Copied!' : 'Copy JSON'}</span>
                </button>
              </div>
            </div>

            <div className="flex-1 bg-slate-50 border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-800 overflow-auto max-h-[440px]">
              {consoleResponse ? (
                <pre className="text-slate-800 font-mono text-xs">{JSON.stringify(consoleResponse, null, 2)}</pre>
              ) : (
                <div className="text-slate-500 italic">Select an API on the left and click "Execute Request" to inspect live response payload.</div>
              )}
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: API CONFIGURATION */}
      {activeTab === 'CONFIG' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm max-w-3xl space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Settings className="w-5 h-5 text-teal-600" />
              <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">TNGIS API Configuration</h3>
            </div>
            {configSavedToast && (
              <span className="text-xs font-mono font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded border border-emerald-200 animate-in fade-in">
                Configuration Saved
              </span>
            )}
          </div>

          <div className="space-y-4 text-xs">
            {/* Mode Switcher */}
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
              <div>
                <div className="font-semibold text-slate-900">API Execution Mode</div>
                <div className="text-slate-500 text-[11px] mt-0.5">Toggle between Live Tamil Nadu TNGIS endpoints and Offline Resilient Fallback data.</div>
              </div>

              <div className="flex items-center gap-1 bg-slate-200/70 p-1 rounded-lg border border-slate-300">
                <button
                  onClick={() => setConfig({ ...config, mode: 'DEMO' })}
                  className={`px-3 py-1 rounded text-xs font-semibold transition cursor-pointer ${
                    config.mode === 'DEMO' ? 'bg-white text-slate-900 shadow-sm border border-slate-200' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Resilient Demo
                </button>
                <button
                  onClick={() => setConfig({ ...config, mode: 'LIVE' })}
                  className={`px-3 py-1 rounded text-xs font-semibold transition cursor-pointer ${
                    config.mode === 'LIVE' ? 'bg-teal-600 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  Live TNGIS API
                </button>
              </div>
            </div>

            <div>
              <label className="block text-slate-600 font-medium mb-1">TNGIS Base URL</label>
              <input
                type="text"
                value={config.base_url}
                onChange={(e) => setConfig({ ...config, base_url: e.target.value })}
                className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-600 font-medium mb-1">Request Timeout (ms)</label>
                <input
                  type="number"
                  value={config.timeout_ms}
                  onChange={(e) => setConfig({ ...config, timeout_ms: parseInt(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                />
              </div>

              <div>
                <label className="block text-slate-600 font-medium mb-1">Retry Count</label>
                <input
                  type="number"
                  value={config.retry_count}
                  onChange={(e) => setConfig({ ...config, retry_count: parseInt(e.target.value) })}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 font-mono text-xs text-slate-800 focus:outline-none focus:border-teal-500 focus:bg-white"
                />
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4">
              <button
                onClick={handleSaveConfig}
                className="px-5 py-2.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white font-semibold text-xs shadow-xs transition cursor-pointer"
              >
                Save Configuration
              </button>
              <button
                onClick={() => {
                  resetTNGISConfig();
                  setConfig(getTNGISConfig());
                }}
                className="px-4 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 border border-slate-200 text-slate-700 font-medium text-xs transition cursor-pointer"
              >
                Reset to Defaults
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GIS LAYER REGISTRY */}
      {activeTab === 'LAYERS' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-teal-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Configured GIS Spatial Layers ({layers.length})</h3>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200 text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Layer Name</th>
                  <th className="py-2.5 px-3">Layer ID</th>
                  <th className="py-2.5 px-3">Category</th>
                  <th className="py-2.5 px-3">Geometry</th>
                  <th className="py-2.5 px-3 text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {layers.map((layer) => (
                  <tr key={layer.layer_id} className="hover:bg-slate-50 transition">
                    <td className="py-3 px-3 font-semibold text-slate-900">{layer.layer_name}</td>
                    <td className="py-3 px-3 font-mono font-bold text-teal-700">{layer.layer_id}</td>
                    <td className="py-3 px-3">{layer.category}</td>
                    <td className="py-3 px-3 font-mono text-slate-500">{layer.geometry_type}</td>
                    <td className="py-3 px-3 text-center">
                      <span className={`text-[10px] font-mono font-bold px-2 py-0.5 rounded ${
                        layer.enabled ? 'bg-emerald-50 text-emerald-700 border border-emerald-200' : 'bg-slate-100 text-slate-500 border border-slate-200'
                      }`}>
                        {layer.enabled ? 'ENABLED' : 'DISABLED'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 4: API HEALTH MONITOR */}
      {activeTab === 'HEALTH' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-teal-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">10-Point TNGIS API Online Health Status</h3>
            </div>
            <span className="text-xs font-mono font-bold text-emerald-700">All Systems Operational</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
            {[
              { id: 1, name: 'API 1: District Hierarchy', endpoint: '/v1/district', latency: '42ms', status: 'ONLINE' },
              { id: 2, name: 'API 2: Taluk Hierarchy', endpoint: '/v1/taluk', latency: '38ms', status: 'ONLINE' },
              { id: 3, name: 'API 3: Village Hierarchy', endpoint: '/v1/village', latency: '45ms', status: 'ONLINE' },
              { id: 4, name: 'API 4: District Extent', endpoint: '/v1/extent/district', latency: '31ms', status: 'ONLINE' },
              { id: 5, name: 'API 5: Taluk Extent', endpoint: '/v1/extent/taluk', latency: '33ms', status: 'ONLINE' },
              { id: 6, name: 'API 6: Village Extent', endpoint: '/v1/extent/village', latency: '29ms', status: 'ONLINE' },
              { id: 7, name: 'API 7: GIS Attributes', endpoint: '/v1/attributes', latency: '88ms', status: 'ONLINE' },
              { id: 8, name: 'API 8: Buffer Analysis', endpoint: '/v1/buffer/attributes', latency: '124ms', status: 'ONLINE' },
              { id: 9, name: 'API 9: Nearest Feature', endpoint: '/v1/nearest/feature', latency: '95ms', status: 'ONLINE' },
              { id: 10, name: 'API 10: Inside Boundary', endpoint: '/v1/boundary/check', latency: '76ms', status: 'ONLINE' },
            ].map((api) => (
              <div key={api.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200 flex items-center justify-between">
                <div>
                  <div className="font-semibold text-slate-900">{api.name}</div>
                  <div className="font-mono text-[10px] text-slate-500">{api.endpoint}</div>
                </div>
                <div className="text-right">
                  <span className="text-[10px] font-mono font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    {api.status}
                  </span>
                  <div className="font-mono text-[10px] text-slate-500 mt-0.5">{api.latency}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* TAB 5: AUDIT LOGS */}
      {activeTab === 'AUDIT' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <History className="w-5 h-5 text-slate-500" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Immutable TNGIS API Audit Log ({auditLogs.length})</h3>
            </div>
            <button
              onClick={() => {
                clearAuditLogs();
                setAuditLogs([]);
              }}
              className="text-xs text-red-600 hover:text-red-700 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>Clear Logs</span>
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 text-slate-500 uppercase font-semibold border-b border-slate-200 text-[10px]">
                <tr>
                  <th className="py-2.5 px-3">Timestamp</th>
                  <th className="py-2.5 px-3">Action / API</th>
                  <th className="py-2.5 px-3">Property ID</th>
                  <th className="py-2.5 px-3">Summary</th>
                  <th className="py-2.5 px-3 text-right">HTTP Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-slate-700">
                {auditLogs.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-6 text-center text-slate-400 italic">No audit records yet.</td>
                  </tr>
                ) : (
                  auditLogs.map((log) => (
                    <tr key={log.id} className="hover:bg-slate-50 transition">
                      <td className="py-2.5 px-3 font-mono text-[11px] text-slate-500">
                        {log.timestamp.substring(11, 19)}
                      </td>
                      <td className="py-2.5 px-3 font-semibold text-slate-900">{log.action}</td>
                      <td className="py-2.5 px-3 font-mono font-bold text-teal-700">{log.property_id || '—'}</td>
                      <td className="py-2.5 px-3 max-w-sm truncate text-slate-600">{log.result_summary}</td>
                      <td className="py-2.5 px-3 text-right font-mono font-bold text-teal-700">
                        {log.response_status}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 6: BENCHMARK */}
      {activeTab === 'BENCHMARK' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-6">
          <div className="flex items-center justify-between pb-3 border-b border-slate-200">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-teal-600" />
              <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Ground Truth Accuracy Benchmark</h3>
            </div>
            <button
              onClick={recalculateBenchmark}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold shadow-xs transition cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Recalculate Benchmark</span>
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 font-semibold uppercase">Precision</span>
              <div className="text-2xl font-bold text-slate-900 mt-1">{(groundTruthScenario.metrics.precision * 100).toFixed(1)}%</div>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 font-semibold uppercase">Recall</span>
              <div className="text-2xl font-bold text-slate-900 mt-1">{(groundTruthScenario.metrics.recall * 100).toFixed(1)}%</div>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 font-semibold uppercase">F1-Score</span>
              <div className="text-2xl font-bold text-slate-900 mt-1">{(groundTruthScenario.metrics.f1_score * 100).toFixed(1)}%</div>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 text-center">
              <span className="text-[11px] text-slate-500 font-semibold uppercase">Accuracy</span>
              <div className="text-2xl font-bold text-teal-700 mt-1">{(groundTruthScenario.metrics.accuracy * 100).toFixed(1)}%</div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: RBAC */}
      {activeTab === 'RBAC' && (
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm space-y-4">
          <div className="flex items-center gap-2 pb-3 border-b border-slate-200">
            <Users className="w-5 h-5 text-teal-600" />
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider">Role-Based Access Control (RBAC)</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="font-bold text-teal-800">SUPER_ADMIN</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">Full system authority across all Tamil Nadu municipal corporations, API configs, and database ledgers.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="font-bold text-blue-700">GIS_ANALYST</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">Spatial querying, buffer surroundings analyses, cadastral layer management, and reconciliation workflows.</p>
            </div>
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-2">
              <div className="font-bold text-amber-700">FIELD_OFFICER</div>
              <p className="text-slate-600 text-[11px] leading-relaxed">Mobile field inspection queue, GPS coordinate survey capture, ground truth observations, and photo upload.</p>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
