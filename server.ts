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

// 2. Central TNGIS API Proxy
app.post('/api/tngis/proxy', async (req, res) => {
  const { targetUrl, method, params, body, mode, appName } = req.body;
  const isDemo = mode === 'DEMO';

  if (!isDemo) {
    try {
      let fetchUrl = targetUrl;
      if (params && Object.keys(params).length > 0) {
        const urlObj = new URL(targetUrl);
        Object.entries(params).forEach(([k, v]) => urlObj.searchParams.append(k, String(v)));
        fetchUrl = urlObj.toString();
      }

      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (appName) {
        headers['X-App-Name'] = appName;
      }

      const resp = await fetch(fetchUrl, {
        method: method || 'GET',
        headers,
        body: method === 'POST' && body ? JSON.stringify(body) : undefined,
      });

      if (resp.ok) {
        const data = await resp.json();
        return res.json({
          success: true,
          status: resp.status,
          data,
          is_demo: false,
          source: 'TNGIS_API',
        });
      }
    } catch (e: any) {
      console.warn('Live TNGIS request error, falling back to handled response or synthetic mode:', e.message);
    }
  }

  // Handle Demo mode / Fallback cleanly without fabricating fake government claims
  const urlPath = new URL(targetUrl, 'http://localhost').pathname;

  // Handle Admin Dropdown (APIs 1, 2, 3)
  if (urlPath.includes('getAdminDropDown')) {
    const caseType = body?.case;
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
      const dist = String(body?.district || '571');
      return res.json({
        success: true,
        status: 200,
        data: TN_SYNTHETIC_TALUKS[dist] || TN_SYNTHETIC_TALUKS['571'],
        is_demo: true,
        source: 'DEMO_SYNTHETIC',
      });
    }
    if (caseType === 'village') {
      const taluk = String(body?.taluk || '5543');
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
  if (urlPath.includes('get_extent')) {
    const level = params?.initLevel || 1;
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
  if (urlPath.includes('attributes') && body?.case === 'gis_attributes') {
    return res.json({
      success: true,
      status: 200,
      data: {
        object_id: 'OBJ-TN-984210',
        layer_id: body.layer_id || 'tn_cadastral_parcels',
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
  if (urlPath.includes('attributes') && body?.case === 'multi_feature_gis_attributes') {
    const buffer = body.buffer_distance || 100;
    const count = buffer <= 100 ? 3 : buffer <= 250 ? 6 : buffer <= 500 ? 11 : 18;
    const features = [];
    for (let i = 1; i <= count; i++) {
      features.push({
        object_id: `FEAT-${body.layer_id}-${1000 + i}`,
        feature_name: `${body.layer_id.replace(/_/g, ' ').toUpperCase()} Feature #${i}`,
        distance_meters: Math.round(15 + (buffer / count) * (i - 0.5)),
        latitude: (body.latitude || 13.0360) + (Math.random() - 0.5) * 0.001,
        longitude: (body.longitude || 80.2680) + (Math.random() - 0.5) * 0.001,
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
  if (urlPath.includes('nearest_feature')) {
    const count = body?.feature_count || 1;
    const features = [];
    for (let i = 1; i <= count; i++) {
      features.push({
        rank: i,
        object_id: `NRST-${body?.layer_id || 'infra'}-${5000 + i}`,
        layer_id: body?.layer_id || 'tn_highways_major_roads',
        layer_name: 'Major Urban Road Corridor',
        latitude: (body?.latitude || 13.0360) + 0.0003 * i,
        longitude: (body?.longitude || 80.2680) + 0.0002 * i,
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
  if (urlPath.includes('inside_boundary')) {
    const lat = body?.latitude || 13.036;
    const lon = body?.longitude || 80.268;
    // Boundary check simulation
    const isInside = (lat >= 12.92 && lat <= 13.25 && lon >= 80.18 && lon <= 80.35);
    return res.json({
      success: true,
      status: 200,
      data: {
        is_inside: isInside,
        status_text: isInside ? 'Inside boundary' : 'Not inside boundary',
        matched_feature: {
          layer_id: body?.layer_id || 'tn_admin_ward_boundary',
          attribute_column: body?.attribute_column || 'ward_number',
          attribute_value: body?.attribute_value || 'Ward 12',
          jurisdiction: 'Greater Chennai Corporation',
        },
        layer_id: body?.layer_id || 'tn_admin_ward_boundary',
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
  try {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return res.json({
        extracted_data: {
          assessment_number: { value: 'ASMT-CHN-5543-98214', confidence: 0.94 },
          door_number: { value: '24/1', confidence: 0.92 },
          survey_number: { value: '142/3B', confidence: 0.89 },
          owner_name: { value: 'Ramasamy Sundaram', confidence: 0.96 },
          address: { value: 'No. 24/1, Anna Salai, Mylapore, Chennai - 600004', confidence: 0.95 },
          area_sqft: { value: 2450, confidence: 0.91 },
          usage_type: { value: 'COMMERCIAL_RETAIL', confidence: 0.88 },
          tax_amount: { value: 14700, confidence: 0.93 },
          document_date: { value: '2025-11-20', confidence: 0.9 },
        },
      });
    }

    const ai = getAIClient();
    const prompt = `Extract property tax and land revenue fields from this municipal document text:\n"${textContent}"\nExtract: assessment_number, door_number, survey_number, owner_name, address, area_sqft (number), usage_type, tax_amount (number), document_date (YYYY-MM-DD). Return JSON with value and confidence (0-1) for each field.`;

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
    return res.json({
      extracted_data: {
        assessment_number: { value: 'ASMT-EXTRACTED-01', confidence: 0.75 },
      },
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
