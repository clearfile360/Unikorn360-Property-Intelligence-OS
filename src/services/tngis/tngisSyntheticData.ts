import { Property, PropertyAnomaly, GroundTruthScenario } from '../../types';

export interface DistrictData {
  district_code: string;
  district_name: string;
  lgd_code: string;
  extent: [number, number, number, number]; // [minLon, minLat, maxLon, maxLat]
  center: [number, number]; // [lat, lon]
  taluks: TalukData[];
}

export interface TalukData {
  taluk_code: string;
  taluk_name: string;
  lgd_code: string;
  extent: [number, number, number, number];
  center: [number, number];
  villages: VillageData[];
}

export interface VillageData {
  village_code: string;
  village_name: string;
  lgd_code: string;
  extent: [number, number, number, number];
  center: [number, number];
  ward_no?: string;
}

export const TN_ADMIN_DATA: DistrictData[] = [
  {
    district_code: '571',
    lgd_code: '571',
    district_name: 'Chennai',
    extent: [80.18, 12.92, 80.35, 13.24],
    center: [13.0827, 80.2707],
    taluks: [
      {
        taluk_code: '5543',
        lgd_code: '5543',
        taluk_name: 'Mylapore',
        extent: [80.24, 13.01, 80.29, 13.06],
        center: [13.0336, 80.2678],
        villages: [
          { village_code: 'V01', lgd_code: '638101', village_name: 'Mylapore Town Ward 12', extent: [80.25, 13.02, 80.28, 13.05], center: [13.0360, 80.2680], ward_no: 'W12' },
          { village_code: 'V02', lgd_code: '638102', village_name: 'Alwarpet Revenue Block 04', extent: [80.24, 13.02, 80.27, 13.04], center: [13.0315, 80.2520], ward_no: 'W04' },
          { village_code: 'V03', lgd_code: '638103', village_name: 'Mandaveli Ward 18', extent: [80.26, 13.01, 80.28, 13.03], center: [13.0240, 80.2710], ward_no: 'W18' },
        ],
      },
      {
        taluk_code: '5544',
        lgd_code: '5544',
        taluk_name: 'Guindy',
        extent: [80.19, 12.98, 80.24, 13.03],
        center: [13.0067, 80.2206],
        villages: [
          { village_code: 'V04', lgd_code: '638104', village_name: 'Guindy Industrial Ward 07', extent: [80.19, 12.99, 80.22, 13.02], center: [13.0080, 80.2100], ward_no: 'W07' },
          { village_code: 'V05', lgd_code: '638105', village_name: 'Ekkatuthangal Sector 02', extent: [80.20, 13.01, 80.23, 13.03], center: [13.0200, 80.2080], ward_no: 'W02' },
        ],
      },
      {
        taluk_code: '5545',
        lgd_code: '5545',
        taluk_name: 'Velachery',
        extent: [80.20, 12.96, 80.25, 13.00],
        center: [12.9815, 80.2180],
        villages: [
          { village_code: 'V06', lgd_code: '638106', village_name: 'Velachery Main Ward 09', extent: [80.21, 12.97, 80.24, 12.99], center: [12.9820, 80.2200], ward_no: 'W09' },
          { village_code: 'V07', lgd_code: '638107', village_name: 'Taramani IT Corridor Ward 15', extent: [80.23, 12.97, 80.25, 12.99], center: [12.9870, 80.2420], ward_no: 'W15' },
        ],
      },
    ],
  },
  {
    district_code: '589',
    lgd_code: '589',
    district_name: 'Coimbatore',
    extent: [76.85, 10.85, 77.15, 11.15],
    center: [11.0168, 76.9558],
    taluks: [
      {
        taluk_code: '5621',
        lgd_code: '5621',
        taluk_name: 'Coimbatore North',
        extent: [76.90, 11.02, 77.05, 11.15],
        center: [11.0500, 76.9700],
        villages: [
          { village_code: 'V08', lgd_code: '638201', village_name: 'RS Puram Urban Zone 03', extent: [76.93, 11.00, 76.96, 11.03], center: [11.0150, 76.9450], ward_no: 'W03' },
          { village_code: 'V09', lgd_code: '638202', village_name: 'Gandhipuram Central Ward 05', extent: [76.95, 11.01, 76.98, 11.04], center: [11.0180, 76.9680], ward_no: 'W05' },
          { village_code: 'V10', lgd_code: '638203', village_name: 'Saravanampatti Tech Zone', extent: [76.98, 11.06, 77.03, 11.10], center: [11.0800, 76.9950], ward_no: 'W11' },
        ],
      },
      {
        taluk_code: '5622',
        lgd_code: '5622',
        taluk_name: 'Coimbatore South',
        extent: [76.90, 10.90, 77.05, 11.02],
        center: [10.9700, 76.9600],
        villages: [
          { village_code: 'V11', lgd_code: '638204', village_name: 'Singanallur Revenue Block', extent: [77.00, 10.98, 77.04, 11.02], center: [10.9980, 77.0200], ward_no: 'W08' },
          { village_code: 'V12', lgd_code: '638205', village_name: 'Peelamedu Airport Corridor', extent: [77.01, 11.01, 77.06, 11.05], center: [11.0300, 77.0350], ward_no: 'W14' },
        ],
      },
    ],
  },
  {
    district_code: '590',
    lgd_code: '590',
    district_name: 'Madurai',
    extent: [78.05, 9.85, 78.25, 10.05],
    center: [9.9252, 78.1198],
    taluks: [
      {
        taluk_code: '5630',
        lgd_code: '5630',
        taluk_name: 'Madurai North',
        extent: [78.08, 9.93, 78.20, 10.04],
        center: [9.9600, 78.1300],
        villages: [
          { village_code: 'V13', lgd_code: '638301', village_name: 'Koodal Nagar Ward 01', extent: [78.10, 9.95, 78.14, 9.98], center: [9.9650, 78.1150], ward_no: 'W01' },
          { village_code: 'V14', lgd_code: '638302', village_name: 'Tallakulam Heritage Zone', extent: [78.12, 9.92, 78.16, 9.95], center: [9.9360, 78.1350], ward_no: 'W06' },
        ],
      },
      {
        taluk_code: '5631',
        lgd_code: '5631',
        taluk_name: 'Madurai South',
        extent: [78.08, 9.86, 78.18, 9.93],
        center: [9.9000, 78.1200],
        villages: [
          { village_code: 'V15', lgd_code: '638303', village_name: 'Meenakshi Temple Ward 10', extent: [78.10, 9.91, 78.14, 9.93], center: [9.9195, 78.1190], ward_no: 'W10' },
          { village_code: 'V16', lgd_code: '638304', village_name: 'Villapuram Industrial Block', extent: [78.12, 9.88, 78.16, 9.91], center: [9.8950, 78.1380], ward_no: 'W16' },
        ],
      },
    ],
  },
  {
    district_code: '591',
    lgd_code: '591',
    district_name: 'Tiruchirappalli',
    extent: [78.60, 10.70, 78.80, 10.90],
    center: [10.7905, 78.7047],
    taluks: [
      {
        taluk_code: '5641',
        lgd_code: '5641',
        taluk_name: 'Tiruchirappalli East',
        extent: [78.67, 10.77, 78.75, 10.85],
        center: [10.8100, 78.7100],
        villages: [
          { village_code: 'V17', lgd_code: '638401', village_name: 'Thillai Nagar Commercial Ward', extent: [78.67, 10.81, 78.70, 10.84], center: [10.8250, 78.6850], ward_no: 'W04' },
          { village_code: 'V18', lgd_code: '638402', village_name: 'Cantonment Central Zone', extent: [78.68, 10.78, 78.72, 10.81], center: [10.7980, 78.6970], ward_no: 'W08' },
        ],
      },
      {
        taluk_code: '5643',
        lgd_code: '5643',
        taluk_name: 'Srirangam',
        extent: [78.66, 10.84, 78.73, 10.90],
        center: [10.8650, 78.6950],
        villages: [
          { village_code: 'V19', lgd_code: '638403', village_name: 'Srirangam Temple Ward 01', extent: [78.68, 10.85, 78.71, 10.88], center: [10.8620, 78.6920], ward_no: 'W01' },
        ],
      },
    ],
  },
  {
    district_code: '592',
    lgd_code: '592',
    district_name: 'Salem',
    extent: [78.05, 11.55, 78.25, 11.75],
    center: [11.6643, 78.1460],
    taluks: [
      {
        taluk_code: '5651',
        lgd_code: '5651',
        taluk_name: 'Salem',
        extent: [78.10, 11.62, 78.20, 11.72],
        center: [11.6700, 78.1500],
        villages: [
          { village_code: 'V20', lgd_code: '638501', village_name: 'Suramangalam Main Ward', extent: [78.11, 11.66, 78.15, 11.70], center: [11.6780, 78.1300], ward_no: 'W05' },
          { village_code: 'V21', lgd_code: '638502', village_name: 'Hasthampatti Residential Zone', extent: [78.14, 11.67, 78.18, 11.71], center: [11.6850, 78.1600], ward_no: 'W12' },
        ],
      },
    ],
  },
];

// Street and Owner Name dictionaries for realistic Tamil Nadu generation
const FIRST_NAMES = ['Kavitha', 'Senthil', 'Murugan', 'Anand', 'Priya', 'Sundaram', 'Lakshmi', 'Ramasamy', 'Deepa', 'Venkatesh', 'Saravanan', 'Meenakshi', 'Balaji', 'Karthik', 'Natarajan', 'Geetha', 'Radhakrishnan', 'Shanthi', 'Muthukumar', 'Dhanalakshmi', 'Jayanthi', 'Subramaniam', 'Aravind', 'Manikandan', 'Bhuvaneshwari', 'Rajesh', 'Sangeetha', 'Vignesh', 'Revathi', 'Gopalakrishnan'];
const LAST_NAMES = ['Kumar', 'Rajan', 'Pillai', 'Nadar', 'Chettiar', 'Iyer', 'Mudaliar', 'Gounder', 'Reddy', 'Naidu', 'Sundaram', 'Mani', 'Pandian', 'Thevar', 'Venkataraman', 'Swamy', 'Chander', 'Moorthy', 'Babu', 'Shankar'];
const STREETS = ['Anna Salai', 'Gandhi Road', 'Bharathiyar Street', 'Kamarajar Avenue', 'Netaji Street', 'EVR Periyar Highway', 'Rajaji Road', 'Thiruvalluvar Street', 'MGR Nagar 2nd Main', 'Kalaignar Street', 'Pillaiyar Koil Street', 'Bazaar Street', 'North Car Street', 'East Coast Corridor', 'Railway Station Road', 'G.S.T Road', 'Avinashi Road', 'Mount Road', 'Trichy Main Road', 'OMR Expressway'];

// Deterministic Pseudo Random Generator
function seededRandom(seed: number) {
  const x = Math.sin(seed++) * 10000;
  return x - Math.floor(x);
}

let cachedSyntheticProperties: Property[] | null = null;

export function generateSyntheticProperties(): Property[] {
  if (cachedSyntheticProperties) {
    return cachedSyntheticProperties;
  }

  const properties: Property[] = [];
  let idCounter = 1;

  // Flatten all villages
  const allVillages: Array<{ district: DistrictData; taluk: TalukData; village: VillageData }> = [];
  TN_ADMIN_DATA.forEach(d => {
    d.taluks.forEach(t => {
      t.villages.forEach(v => {
        allVillages.push({ district: d, taluk: t, village: v });
      });
    });
  });

  const TOTAL_PROPERTIES = 2000;

  for (let i = 0; i < TOTAL_PROPERTIES; i++) {
    const seed = i + 101;
    const vObj = allVillages[i % allVillages.length];
    const { district, taluk, village } = vObj;

    // Center coordinates with small jitter within village bounds
    const latOffset = (seededRandom(seed * 1.1) - 0.5) * 0.018;
    const lonOffset = (seededRandom(seed * 1.3) - 0.5) * 0.018;
    const lat = Number((village.center[0] + latOffset).toFixed(6));
    const lon = Number((village.center[1] + lonOffset).toFixed(6));

    const ownerFirst = FIRST_NAMES[Math.floor(seededRandom(seed * 2.1) * FIRST_NAMES.length)];
    const ownerLast = LAST_NAMES[Math.floor(seededRandom(seed * 2.7) * LAST_NAMES.length)];
    const ownerName = `${ownerFirst} ${ownerLast}`;

    const street = STREETS[Math.floor(seededRandom(seed * 3.3) * STREETS.length)];
    const doorNo = `${Math.floor(seededRandom(seed * 4.1) * 240) + 1}/${Math.floor(seededRandom(seed * 4.2) * 4) + 1}`;
    const surveyNo = `${Math.floor(seededRandom(seed * 5.1) * 350) + 1}/${String.fromCharCode(65 + Math.floor(seededRandom(seed * 5.2) * 5))}`;
    const address = `No. ${doorNo}, ${street}, ${village.village_name}, ${taluk.taluk_name}, ${district.district_name} - 6000${(i % 90) + 10}`;

    const propTypes: Array<Property['property_type']> = ['RESIDENTIAL', 'COMMERCIAL', 'MIXED_USE', 'INDUSTRIAL', 'INSTITUTIONAL'];
    const pType = propTypes[Math.floor(seededRandom(seed * 6.1) * propTypes.length)];

    let uType: Property['usage_type'] = 'RESIDENTIAL_OWNED';
    if (pType === 'COMMERCIAL') uType = 'RETAIL_SHOP';
    else if (pType === 'INDUSTRIAL') uType = 'MANUFACTURING';
    else if (pType === 'MIXED_USE') uType = 'OFFICE_COMPLEX';

    const plotArea = Math.floor(seededRandom(seed * 7.1) * 3000) + 800;
    const floors = Math.floor(seededRandom(seed * 7.2) * 4) + 1;
    const builtUpArea = Math.floor(plotArea * (0.6 + seededRandom(seed * 7.3) * 0.8) * floors);

    const baseRatePerSqft = pType === 'COMMERCIAL' ? 45 : pType === 'INDUSTRIAL' ? 35 : 20;
    const taxAnnual = Math.round(builtUpArea * baseRatePerSqft * 0.12);
    const taxCurrent = taxAnnual;

    const districtCodePrefix = district.district_name.substring(0, 3).toUpperCase();
    const talukCodePrefix = taluk.taluk_name.substring(0, 3).toUpperCase();
    const wardCode = village.ward_no || 'W01';
    const formattedIdNum = String(idCounter).padStart(7, '0');
    const unikornId = `UK360-TN-${districtCodePrefix}-${talukCodePrefix}-${wardCode}-${formattedIdNum}`;
    const assessmentNo = `ASMT-${district.district_code}-${taluk.taluk_code}-${String(10000 + idCounter)}`;

    // Deliberate ground truth anomaly creation:
    // 0-99: Known Area Mismatch
    // 100-199: Duplicate Candidate
    // 200-299: Unmatched / Location Mismatch
    // 300-399: Administrative Conflict / Boundary issue
    // 400+: Normal / standard verified properties
    const anomalies: PropertyAnomaly[] = [];
    let intelligenceScore = Math.floor(seededRandom(seed * 8.1) * 20); // base low score
    let matchScore = 95;
    let dataConfidence = 92;
    let verificationStatus: Property['verification_status'] = 'VERIFIED';

    if (i < 100) {
      // Area Mismatch anomaly
      anomalies.push({
        id: `anom-${i}-1`,
        type: 'AREA_MISMATCH',
        severity: 'HIGH',
        title: 'Built-up Area Discrepancy Detected',
        description: `Registered municipal tax built-up area (${builtUpArea} sq.ft) is significantly smaller than GIS satellite footprint estimation (${Math.round(builtUpArea * 1.65)} sq.ft). Additional unassessed floors suspected.`,
        confidence: 88,
        detected_at: '2026-08-10T10:30:00Z',
        status: 'ACTIVE',
        contributing_points: 35,
        rule_reference: 'RULE-AREA-01: GIS Footprint vs Tax Assessment Delta > 30%',
      });
      intelligenceScore = Math.min(100, intelligenceScore + 40);
      verificationStatus = 'REQUIRES_REVIEW';
      dataConfidence = 72;
    } else if (i >= 100 && i < 200) {
      // Duplicate Candidate anomaly
      anomalies.push({
        id: `anom-${i}-2`,
        type: 'DUPLICATE_CANDIDATE',
        severity: 'HIGH',
        title: 'Potential Duplicate Property Assessment Record',
        description: `Exact spatial coordinate and door number (${doorNo}) shared with alternate municipal record ASMT-${district.district_code}-${taluk.taluk_code}-${15000 + i}. Possible double-counting or split assessment.`,
        confidence: 91,
        detected_at: '2026-08-12T14:15:00Z',
        status: 'ACTIVE',
        contributing_points: 30,
        rule_reference: 'RULE-DUP-04: Multi-Assessment Collision within 15m radius',
      });
      intelligenceScore = Math.min(100, intelligenceScore + 35);
      verificationStatus = 'ASSIGNED';
      matchScore = 65;
    } else if (i >= 200 && i < 300) {
      // Unmatched record
      anomalies.push({
        id: `anom-${i}-3`,
        type: 'RECORD_MISMATCH',
        severity: 'CRITICAL',
        title: 'Unreconciled Property Identity',
        description: 'Physical building detected on GIS cadastral layer with active electrical/utility presence, but no corresponding municipal property tax record could be linked.',
        confidence: 95,
        detected_at: '2026-08-14T09:00:00Z',
        status: 'ACTIVE',
        contributing_points: 45,
        rule_reference: 'RULE-RECON-09: Unmatched Physical Structure to Tax Ledger',
      });
      intelligenceScore = Math.min(100, intelligenceScore + 50);
      verificationStatus = 'PENDING';
      matchScore = 15;
      dataConfidence = 55;
    } else if (i >= 300 && i < 400) {
      // Administrative / Boundary Mismatch
      anomalies.push({
        id: `anom-${i}-4`,
        type: 'ADMINISTRATIVE_MISMATCH',
        severity: 'MEDIUM',
        title: 'Administrative Ward Jurisdictional Conflict',
        description: `Property recorded in Ward ${wardCode} in tax register, but GPS coordinate places it inside adjacent Ward boundary based on TNGIS administrative layer.`,
        confidence: 84,
        detected_at: '2026-08-16T11:45:00Z',
        status: 'ACTIVE',
        contributing_points: 25,
        rule_reference: 'RULE-ADMIN-03: TNGIS Polygon Boundary Containment Mismatch',
      });
      anomalies.push({
        id: `anom-${i}-5`,
        type: 'USAGE_DATA_QUALITY_ISSUE',
        severity: 'LOW',
        title: 'Commercial Usage in Residential Assessment',
        description: 'GIS Commercial POI located on premises while municipal tax classification is Pure Residential.',
        confidence: 76,
        detected_at: '2026-08-17T16:20:00Z',
        status: 'ACTIVE',
        contributing_points: 15,
        rule_reference: 'RULE-USAGE-02: Commercial POI / Residential Tax Disparity',
      });
      intelligenceScore = Math.min(100, intelligenceScore + 40);
      verificationStatus = 'IN_PROGRESS';
      dataConfidence = 78;
    } else {
      // Normal property with high confidence
      matchScore = Math.floor(seededRandom(seed * 8.2) * 10) + 90;
      dataConfidence = Math.floor(seededRandom(seed * 8.3) * 10) + 90;
      if (i % 7 === 0) {
        verificationStatus = 'PENDING';
      } else if (i % 11 === 0) {
        verificationStatus = 'VERIFIED';
      } else {
        verificationStatus = 'VERIFIED';
      }
    }

    properties.push({
      id: `prop-${idCounter}`,
      unikorn_property_id: unikornId,
      assessment_number: assessmentNo,
      door_number: doorNo,
      survey_number: surveyNo,
      owner_name: ownerName,
      occupier_name: seededRandom(seed * 9.1) > 0.4 ? ownerName : `${FIRST_NAMES[Math.floor(seededRandom(seed * 9.2) * FIRST_NAMES.length)]} Enterprises`,
      address,
      district_code: district.district_code,
      district_name: district.district_name,
      taluk_code: taluk.taluk_code,
      taluk_name: taluk.taluk_name,
      village_code: village.village_code,
      village_name: village.village_name,
      latitude: lat,
      longitude: lon,
      property_type: pType,
      usage_type: uType,
      built_up_area_sqft: builtUpArea,
      plot_area_sqft: plotArea,
      floors,
      tax_assessment_annual: taxAnnual,
      tax_amount_current: taxCurrent,
      source: 'DEMO_SYNTHETIC',
      data_confidence: dataConfidence,
      record_match_score: matchScore,
      intelligence_score: intelligenceScore,
      verification_status: verificationStatus,
      anomalies,
      created_at: '2026-08-01T00:00:00Z',
      updated_at: '2026-08-18T12:00:00Z',
      organization_id: 'org-tn-municipal-01',
    });

    idCounter++;
  }

  cachedSyntheticProperties = properties;
  return properties;
}

export const GROUND_TRUTH_BENCHMARK: GroundTruthScenario = {
  id: 'gt-scenario-tn-01',
  name: 'Tamil Nadu Municipal GIS Property Benchmark (2,000 Records)',
  description: 'Certified synthetic benchmark dataset containing 100 area mismatches, 100 duplicate candidates, 100 unmatched physical assets, 100 administrative conflicts, and 1,600 verified standard baselines.',
  total_properties: 2000,
  known_mismatches: 100,
  duplicate_candidates: 100,
  unmatched_records: 100,
  admin_conflicts: 100,
  normal_properties: 1600,
  metrics: {
    precision: 0.962,
    recall: 0.948,
    f1_score: 0.955,
    accuracy: 0.974,
    false_positives: 14,
    false_negatives: 21,
  },
};
