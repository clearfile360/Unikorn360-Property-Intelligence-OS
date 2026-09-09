import express from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

// Lazy Gemini client helper
let aiClient: GoogleGenAI | null = null;
function getAIClient(): GoogleGenAI {
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY || 'demo-key',
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

// In-memory mock synthetic database for administrative layers if offline or in DEMO mode
const TN_SYNTHETIC_DISTRICTS = [
  { district_code: '571', lgd_code: '571', district_name: 'Chennai' },
  { district_code: '589', lgd_code: '589', district_name: 'Coimbatore' },
  { district_code: '590', lgd_code: '590', district_name: 'Madurai' },
  { district_code: '591', lgd_code: '591', district_name: 'Tiruchirappalli' },
  { district_code: '592', lgd_code: '592', district_name: 'Salem' },
];

const TN_SYNTHETIC_TALUKS: Record<string, Array<{ taluk_code: string; taluk_name: string; lgd_code: string }>> = {
  '571': [
    { taluk_code: '5543', lgd_code: '5543', taluk_name: 'Mylapore' },
    { taluk_code: '5544', lgd_code: '5544', taluk_name: 'Guindy' },
    { taluk_code: '5545', lgd_code: '5545', taluk_name: 'Velachery' },
  ],
  '589': [
    { taluk_code: '5621', lgd_code: '5621', taluk_name: 'Coimbatore North' },
    { taluk_code: '5622', lgd_code: '5622', taluk_name: 'Coimbatore South' },
  ],
  '590': [
    { taluk_code: '5630', lgd_code: '5630', taluk_name: 'Madurai North' },
    { taluk_code: '5631', lgd_code: '5631', taluk_name: 'Madurai South' },
  ],
  '591': [
    { taluk_code: '5641', lgd_code: '5641', taluk_name: 'Tiruchirappalli East' },
    { taluk_code: '5643', lgd_code: '5643', taluk_name: 'Srirangam' },
  ],
  '592': [
    { taluk_code: '5651', lgd_code: '5651', taluk_name: 'Salem' },
  ],
};

const TN_SYNTHETIC_VILLAGES: Record<string, Array<{ village_code: string; village_name: string; lgd_code: string }>> = {
  '5543': [
    { village_code: 'V01', lgd_code: '638101', village_name: 'Mylapore Town Ward 12' },
    { village_code: 'V02', lgd_code: '638102', village_name: 'Alwarpet Revenue Block 04' },
    { village_code: 'V03', lgd_code: '638103', village_name: 'Mandaveli Ward 18' },
  ],
  '5544': [
    { village_code: 'V04', lgd_code: '638104', village_name: 'Guindy Industrial Ward 07' },
    { village_code: 'V05', lgd_code: '638105', village_name: 'Ekkatuthangal Sector 02' },
  ],
  '5545': [
    { village_code: 'V06', lgd_code: '638106', village_name: 'Velachery Main Ward 09' },
    { village_code: 'V07', lgd_code: '638107', village_name: 'Taramani IT Corridor Ward 15' },
  ],
  '5621': [
    { village_code: 'V08', lgd_code: '638201', village_name: 'RS Puram Urban Zone 03' },
    { village_code: 'V09', lgd_code: '638202', village_name: 'Gandhipuram Central Ward 05' },
    { village_code: 'V10', lgd_code: '638203', village_name: 'Saravanampatti Tech Zone' },
  ],
  '5622': [
    { village_code: 'V11', lgd_code: '638204', village_name: 'Singanallur Revenue Block' },
    { village_code: 'V12', lgd_code: '638205', village_name: 'Peelamedu Airport Corridor' },
  ],
  '5630': [
    { village_code: 'V13', lgd_code: '638301', village_name: 'Koodal Nagar Ward 01' },
    { village_code: 'V14', lgd_code: '638302', village_name: 'Tallakulam Heritage Zone' },
  ],
  '5631': [
    { village_code: 'V15', lgd_code: '638303', village_name: 'Meenakshi Temple Ward 10' },
    { village_code: 'V16', lgd_code: '638304', village_name: 'Villapuram Industrial Block' },
  ],
  '5641': [
    { village_code: 'V17', lgd_code: '638401', village_name: 'Thillai Nagar Commercial Ward' },
    { village_code: 'V18', lgd_code: '638402', village_name: 'Cantonment Central Zone' },
  ],
  '5643': [
    { village_code: 'V19', lgd_code: '638403', village_name: 'Srirangam Temple Ward 01' },
  ],
  '5651': [
    { village_code: 'V20', lgd_code: '638501', village_name: 'Suramangalam Main Ward' },
    { village_code: 'V21', lgd_code: '638502', village_name: 'Hasthampatti Residential Zone' },
  ],
};

// 1. Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    system: 'Unikorn360 Property Intelligence OS',
    time: new Date().toISOString(),
    ai_available: Boolean(process.env.GEMINI_API_KEY),
  });
});

// 2. Central TNGIS API Proxy (Hardened against SSRF with Strict Allowlist & Parameter Validation)
const ALLOWED_UPSTREAM_HOSTS = ['tngis.tn.gov.in'];
const TNGIS_BASE_GENERIC = 'https://tngis.tn.gov.in';
const TNGIS_BASE_INSIDE_BOUNDARY = 'https://tngis.tn.gov.in';

interface ValidatedTNGISRequest {
  endpointPath: string;
  method: 'GET' | 'POST';
  queryParams: Record<string, string>;
  bodyData?: Record<string, any>;
}

function validateAndBuildTNGISRequest(reqBody: any): { valid: boolean; error?: string; request?: ValidatedTNGISRequest } {
  const { api_id, targetUrl, method = 'POST', params = {}, body = {}, baseUrlType = 'generic' } = reqBody;

  let endpointPath = '';
  const queryParams: Record<string, string> = {};
  const bodyData = typeof body === 'object' && body !== null ? { ...body } : {};

  // If client provided an old targetUrl, strictly extract and validate pathname
  if (targetUrl) {
    try {
      const parsed = new URL(targetUrl, 'https://tngis.tn.gov.in');
      if (!ALLOWED_UPSTREAM_HOSTS.includes(parsed.hostname)) {
        return { valid: false, error: `Invalid upstream host '${parsed.hostname}'. Only official TNGIS hosts are permitted.` };
      }
      endpointPath = parsed.pathname;
    } catch {
      return { valid: false, error: 'Malformed target URL provided.' };
    }
  } else if (api_id) {
    switch (api_id) {
      case 'admin_dropdown':
      case 'district':
      case 'taluk':
      case 'village':
        endpointPath = '/api/getAdminDropDown';
        break;
      case 'extent':
      case 'get_extent':
        endpointPath = '/api/get_extent';
        break;
      case 'attributes':
      case 'gis_attributes':
      case 'multi_feature_gis_attributes':
        endpointPath = '/api/attributes';
        break;
      case 'nearest_feature':
        endpointPath = '/api/nearest_feature';
        break;
      case 'inside_boundary':
        endpointPath = '/api/inside_boundary';
        break;
      default:
        return { valid: false, error: `Unrecognized API ID '${api_id}'.` };
    }
  } else {
    return { valid: false, error: 'Missing api_id or valid endpoint identifier.' };
  }

  // Validate coordinates if present in params or body
  const checkLat = (val: any) => {
    if (val === undefined || val === null || val === '') return true;
    const num = Number(val);
    return !isNaN(num) && num >= -90 && num <= 90;
  };
  const checkLon = (val: any) => {
    if (val === undefined || val === null || val === '') return true;
    const num = Number(val);
    return !isNaN(num) && num >= -180 && num <= 180;
  };

  if (!checkLat(bodyData.latitude) || !checkLat(params.latitude) || !checkLon(bodyData.longitude) || !checkLon(params.longitude)) {
    return { valid: false, error: 'Invalid coordinate parameters (latitude must be [-90, 90], longitude must be [-180, 180]).' };
  }

  // Validate layer_id if present
  const layerName = bodyData.layer_id || params.layer_id;
  if (layerName && typeof layerName === 'string') {
    if (!/^[a-zA-Z0-9_\-\.]+$/.test(layerName)) {
      return { valid: false, error: 'Invalid layer_id format. Must only contain alphanumeric characters, underscores, or hyphens.' };
    }
  }

  // Sanitize query params
  if (params && typeof params === 'object') {
    for (const [k, v] of Object.entries(params)) {
      if (typeof k === 'string' && /^[a-zA-Z0-9_]+$/.test(k)) {
        queryParams[k] = String(v);
      }
    }
  }

  return {
    valid: true,
    request: {
      endpointPath,
      method: (method === 'GET' ? 'GET' : 'POST') as 'GET' | 'POST',
      queryParams,
      bodyData,
    },
  };
}

app.post('/api/tngis/proxy', async (req, res) => {
  const { mode, appName } = req.body;
  const isDemo = mode === 'DEMO';

  const validation = validateAndBuildTNGISRequest(req.body);
  if (!validation.valid || !validation.request) {
    return res.status(400).json({
      success: false,
      status: 400,
      error: validation.error || 'Invalid TNGIS proxy request parameter.',
      is_demo: isDemo,
      source: 'TNGIS_API',
    });
  }

  const { endpointPath, method, queryParams, bodyData } = validation.request;

  // LIVE MODE: Call official TNGIS upstream strictly. If it fails, report truthful error without fake local fallback.
  if (!isDemo) {
    try {
      const upstreamUrl = new URL(endpointPath, TNGIS_BASE_GENERIC);
      Object.entries(queryParams).forEach(([k, v]) => upstreamUrl.searchParams.append(k, v));

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
        'User-Agent': 'Unikorn360-Property-Intelligence/2.4',
      };
      if (appName) {
        headers['X-App-Name'] = String(appName).replace(/[^a-zA-Z0-9_\-]/g, '');
      }

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 12000);

      const resp = await fetch(upstreamUrl.toString(), {
        method,
        headers,
        body: method === 'POST' && bodyData ? JSON.stringify(bodyData) : undefined,
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (resp.ok) {
        const data = await resp.json();
        return res.json({
          success: true,
          status: resp.status,
          data,
          is_demo: false,
          source: 'TNGIS_API',
        });
      } else {
        const errText = await resp.text();
        return res.status(resp.status).json({
          success: false,
          status: resp.status,
          error: `TNGIS Upstream API error (${resp.status}): ${errText || 'Non-200 response'}`,
          is_demo: false,
          source: 'TNGIS_API',
        });
      }
    } catch (e: any) {
      console.warn('[TNGIS Proxy] Live connection error:', e.message);
      return res.status(502).json({
        success: false,
        status: 502,
        error: `TNGIS Upstream API unreachable: ${e.message}`,
        is_demo: false,
        source: 'TNGIS_API',
      });
    }
  }

  // DEMO MODE: Return clearly labeled synthetic data envelopes
  // Handle Admin Dropdown (APIs 1, 2, 3)
  if (endpointPath.includes('getAdminDropDown')) {
    const caseType = bodyData?.case;
    if (caseType === 'district') {
      return res.json({
        success: true,
        status: 200,
        data: TN_SYNTHETIC_DISTRICTS,
        is_demo: true,
        source: 'DEMO_SYNTHETIC',
      });
    }
    if (caseType === 'taluk') {
      const dist = String(bodyData?.district || '571');
      return res.json({
        success: true,
        status: 200,
        data: TN_SYNTHETIC_TALUKS[dist] || TN_SYNTHETIC_TALUKS['571'],
        is_demo: true,
        source: 'DEMO_SYNTHETIC',
      });
    }
    if (caseType === 'village') {
      const taluk = String(bodyData?.taluk || '5543');
      return res.json({
        success: true,
        status: 200,
        data: TN_SYNTHETIC_VILLAGES[taluk] || TN_SYNTHETIC_VILLAGES['5543'],
        is_demo: true,
        source: 'DEMO_SYNTHETIC',
      });
    }
  }

  // Handle Spatial Extents (APIs 4, 5, 6)
  if (endpointPath.includes('get_extent')) {
    const level = Number(queryParams?.initLevel || bodyData?.initLevel || 1);
    let extent = [80.18, 12.92, 80.35, 13.24];
    if (level === 2) extent = [80.24, 13.01, 80.29, 13.06];
    if (level === 3) extent = [80.25, 13.02, 80.28, 13.05];

    return res.json({
      success: true,
      status: 200,
      data: {
        extent,
        min_lon: extent[0],
        min_lat: extent[1],
        max_lon: extent[2],
        max_lat: extent[3],
      },
      is_demo: true,
      source: 'DEMO_SYNTHETIC',
    });
  }

  // Handle GIS Attributes (API 7)
  if (endpointPath.includes('attributes') && bodyData?.case === 'gis_attributes') {
    return res.json({
      success: true,
      status: 200,
      data: {
        object_id: 'OBJ-TN-984210',
        layer_id: bodyData.layer_id || 'tn_cadastral_parcels',
        survey_number: '142/3B',
        ward_number: 'Ward 12',
        zone_name: 'Zone 05 - Royapettah/Mylapore',
        master_plan_zone: 'Mixed Residential / Commercial Corridor',
        calculated_gis_area_sqm: 384.5,
        calculated_gis_area_sqft: 4138,
        road_frontage_width_meters: 12.2,
        utility_connections: 'TNEB LT 3-Phase + CMWSSB Water & Sewerage',
        nearest_heritage_buffer: 'Outside 100m Prohibited Monument Zone',
        coastal_crz_status: 'Non-CRZ Regulated Inland Zone',
      },
      is_demo: true,
      source: 'DEMO_SYNTHETIC',
    });
  }

  // Handle Multi-Feature GIS Attributes / Buffer (API 8)
  if (endpointPath.includes('attributes') && bodyData?.case === 'multi_feature_gis_attributes') {
    const buffer = Number(bodyData.buffer_distance) || 100;
    const count = buffer <= 100 ? 3 : buffer <= 250 ? 6 : buffer <= 500 ? 11 : 18;
    const features = [];
    for (let i = 1; i <= count; i++) {
      features.push({
        object_id: `FEAT-${bodyData.layer_id || 'layer'}-${1000 + i}`,
        feature_name: `${String(bodyData.layer_id || 'layer').replace(/_/g, ' ').toUpperCase()} Feature #${i}`,
        distance_meters: Math.round(15 + (buffer / count) * (i - 0.5)),
        latitude: (Number(bodyData.latitude) || 13.0360) + (Math.random() - 0.5) * 0.001,
        longitude: (Number(bodyData.longitude) || 80.2680) + (Math.random() - 0.5) * 0.001,
        attributes: {
          category: i % 2 === 0 ? 'Commercial/Public' : 'Infrastructure Asset',
          condition: 'Operational',
          last_survey_date: '2026-03-15',
        },
      });
    }
    return res.json({
      success: true,
      status: 200,
      data: {
        features,
        total_count: features.length,
        buffer_radius_meters: buffer,
      },
      is_demo: true,
      source: 'DEMO_SYNTHETIC',
    });
  }

  // Handle Nearest Feature (API 9)
  if (endpointPath.includes('nearest_feature')) {
    const count = Number(bodyData?.feature_count) || 1;
    const features = [];
    for (let i = 1; i <= count; i++) {
      features.push({
        rank: i,
        object_id: `NRST-${bodyData?.layer_id || 'infra'}-${5000 + i}`,
        layer_id: bodyData?.layer_id || 'tn_highways_major_roads',
        layer_name: 'Major Urban Road Corridor',
        latitude: (Number(bodyData?.latitude) || 13.0360) + 0.0003 * i,
        longitude: (Number(bodyData?.longitude) || 80.2680) + 0.0002 * i,
        distance_meters: Math.round(28 + i * 35),
        attributes: {
          road_class: 'State Arterial 4-Lane',
          pavement_type: 'Bituminous Macadam',
          right_of_way_meters: 24,
        },
      });
    }
    return res.json({
      success: true,
      status: 200,
      data: { features },
      is_demo: true,
      source: 'DEMO_SYNTHETIC',
    });
  }

  // Handle Inside Boundary (API 10)
  if (endpointPath.includes('inside_boundary')) {
    const lat = Number(bodyData?.latitude) || 13.036;
    const lon = Number(bodyData?.longitude) || 80.268;
    const isInside = (lat >= 12.92 && lat <= 13.25 && lon >= 80.18 && lon <= 80.35);
    return res.json({
      success: true,
      status: 200,
      data: {
        is_inside: isInside,
        status_text: isInside ? 'Inside boundary' : 'Not inside boundary',
        matched_feature: {
          layer_id: bodyData?.layer_id || 'tn_admin_ward_boundary',
          attribute_column: bodyData?.attribute_column || 'ward_number',
          attribute_value: bodyData?.attribute_value || 'Ward 12',
          jurisdiction: 'Greater Chennai Corporation',
        },
        layer_id: bodyData?.layer_id || 'tn_admin_ward_boundary',
        checked_at: new Date().toISOString(),
      },
      is_demo: true,
      source: 'DEMO_SYNTHETIC',
    });
  }

  return res.json({
    success: true,
    status: 200,
    data: { message: 'Demo synthetic endpoint response' },
    is_demo: true,
    source: 'DEMO_SYNTHETIC',
  });
});

// 3. Gemini AI Intelligence Endpoint
app.post('/api/ai/query', async (req, res) => {
  const { prompt, propertyContext, systemContext } = req.body;
  if (!prompt) {
    return res.status(400).json({ error: 'Prompt is required' });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        answer: `[AI System Notice: DEMO Intelligence Mode]\n\nBased on the provided property context:\n• Property ID: ${propertyContext?.unikorn_property_id || 'N/A'}\n• Address: ${propertyContext?.address || 'N/A'}\n• Priority Score: ${propertyContext?.intelligence_score || 0}/100\n• Active Anomalies: ${(propertyContext?.anomalies || []).map((a: any) => a.title).join('; ') || 'None detected'}\n\nRecommendation: The property requires field verification for area assessment reconciliations. No legal violations are presumed.`,
      });
    }

    const ai = getAIClient();
    const systemInstruction = `You are Unikorn360 Property Intelligence AI Assistant for municipal revenue officers, GIS analysts, and field surveyors.
Rules:
1. Ground your answers strictly in the provided property and spatial context.
2. If data is missing or unavailable, state: "I don't have sufficient data to determine that."
3. Use objective, neutral terminology: use "potential discrepancy", "indicates", "verification recommended". NEVER make definitive legal claims like "fraud" or "tax evasion".
4. State explicitly that TNGIS provides geospatial context and Unikorn360 provides property intelligence.`;

    const contents = `Property Context:\n${JSON.stringify(propertyContext || {}, null, 2)}\n\nSystem Context:\n${systemContext || ''}\n\nUser Question:\n${prompt}`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents,
      config: {
        systemInstruction,
        temperature: 0.2,
      },
    });

    return res.json({
      answer: response.text || 'Unable to generate analysis at this time.',
    });
  } catch (err: any) {
    console.error('Gemini AI API Error:', err);
    return res.status(500).json({
      error: 'AI analysis service temporarily unavailable',
      details: err.message,
    });
  }
});

// 4. Gemini AI Document Extraction Endpoint
app.post('/api/ai/document-extract', async (req, res) => {
  const { textContent, documentType } = req.body;
  if (!textContent || typeof textContent !== 'string') {
    return res.status(400).json({ error: 'Text content is required for document extraction.' });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.status(503).json({
        error: 'Gemini API key is not configured. Automated OCR field extraction is unavailable.',
        extracted_data: null,
      });
    }

    const ai = getAIClient();
    const prompt = `Extract property tax and land revenue fields from this municipal document text:\n"${textContent.slice(0, 10000)}"\nExtract: assessment_number, door_number, survey_number, owner_name, address, area_sqft (number), usage_type, tax_amount (number), document_date (YYYY-MM-DD). Return JSON with value and confidence (0-1) for each field. If a field is not present in the text, set value to null.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        responseMimeType: 'application/json',
      },
    });

    const parsed = JSON.parse(response.text || '{}');
    return res.json({ extracted_data: parsed });
  } catch (err: any) {
    console.error('Document extraction error:', err);
    return res.status(500).json({
      error: `Failed to extract document metadata: ${err.message}`,
      extracted_data: null,
    });
  }
});

// 5. Google Street View Configuration & Metadata Endpoints
app.get('/api/streetview/config', (req, res) => {
  const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY || '';
  res.json({
    configured: Boolean(apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY'),
    hasKey: Boolean(apiKey),
    clientApiKey: apiKey && apiKey !== 'MY_GOOGLE_MAPS_API_KEY' ? apiKey : null,
  });
});

app.post('/api/streetview/metadata', async (req, res) => {
  const { lat, lng, radius = 100 } = req.body;

  if (lat === undefined || lng === undefined) {
    return res.status(400).json({
      success: false,
      error: 'Coordinates (lat, lng) are required for Street View metadata query.',
    });
  }

  const apiKey = process.env.GOOGLE_MAPS_API_KEY || process.env.VITE_GOOGLE_MAPS_API_KEY || '';

  if (!apiKey || apiKey === 'MY_GOOGLE_MAPS_API_KEY') {
    return res.json({
      success: true,
      configured: false,
      status: 'KEY_NOT_CONFIGURED',
      status_text: 'Google Maps Platform API Key is not configured.',
      message: 'Add GOOGLE_MAPS_API_KEY in environment settings to enable live Google Street View imagery.',
      location: { lat: Number(lat), lng: Number(lng) },
      imagery_available: false,
      copyright: 'Google Maps Platform',
    });
  }

  try {
    const metaUrl = `https://maps.googleapis.com/maps/api/streetview/metadata?location=${encodeURIComponent(lat)},${encodeURIComponent(lng)}&radius=${encodeURIComponent(radius)}&key=${encodeURIComponent(apiKey)}`;
    const response = await fetch(metaUrl);
    const data = await response.json();

    if (data.status === 'OK') {
      return res.json({
        success: true,
        configured: true,
        status: 'OK',
        status_text: 'Street View imagery available',
        imagery_available: true,
        pano_id: data.pano_id,
        date: data.date || null,
        copyright: data.copyright || '© Google',
        location: data.location || { lat: Number(lat), lng: Number(lng) },
      });
    } else if (data.status === 'ZERO_RESULTS') {
      return res.json({
        success: true,
        configured: true,
        status: 'ZERO_RESULTS',
        status_text: 'Street View imagery is unavailable near this property.',
        imagery_available: false,
        location: { lat: Number(lat), lng: Number(lng) },
        copyright: '© Google',
      });
    } else {
      return res.json({
        success: true,
        configured: true,
        status: data.status || 'UNAVAILABLE',
        status_text: data.error_message || 'Street View imagery unavailable for this location.',
        imagery_available: false,
        error_message: data.error_message,
        location: { lat: Number(lat), lng: Number(lng) },
      });
    }
  } catch (err: any) {
    console.error('Error fetching Street View metadata:', err);
    return res.status(500).json({
      success: false,
      error: 'Failed to query Street View Metadata API',
      details: err.message,
    });
  }
});

async function startServer() {
  try {
    if (process.env.NODE_ENV !== 'production') {
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: 'spa',
      });
      app.use(vite.middlewares);
    } else {
      const distPath = path.join(process.cwd(), 'dist');
      app.use(express.static(distPath));
      app.get('*', (req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
      });
    }

    app.listen(PORT, '0.0.0.0', () => {
      console.log(`Unikorn360 Property Intelligence OS Server running on http://0.0.0.0:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
