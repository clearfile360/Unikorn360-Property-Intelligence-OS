import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  Property, 
  PropertyRecord, 
  VerificationTask, 
  DocumentEvidence, 
  AuditEvent, 
  PropertySpatialSnapshot, 
  PriorityScoreBreakdown,
  GroundTruthScenario
} from '../types';
import { generateSyntheticProperties, TN_ADMIN_DATA, GROUND_TRUTH_BENCHMARK } from '../services/tngis/tngisSyntheticData';
import { getGISAttributes, getBufferAttributes, getNearestFeature, getInsideBoundary, getDistrictExtent, getTalukExtent, getVillageExtent } from '../services/tngis/tngisApis';
import { logAudit } from '../services/tngis/tngisClient';

interface PropertyContextType {
  properties: Property[];
  selectedProperty: Property | null;
  setSelectedProperty: (p: Property | null) => void;
  selectedDistrictLgd: string;
  setSelectedDistrictLgd: (code: string) => void;
  selectedTalukLgd: string;
  setSelectedTalukLgd: (code: string) => void;
  selectedVillageLgd: string;
  setSelectedVillageLgd: (code: string) => void;
  mapViewport: {
    center: [number, number];
    zoom: number;
    bounds?: [number, number, number, number];
  };
  setMapViewport: (vp: { center: [number, number]; zoom: number; bounds?: [number, number, number, number] }) => void;
  
  // Data actions
  createPropertyFromCoordinates: (lat: number, lon: number, customFields?: Partial<Property>) => Promise<Property>;
  updateProperty: (id: string, updates: Partial<Property>) => void;
  deleteProperty: (id: string) => void;
  importMunicipalRecords: (records: Partial<PropertyRecord>[]) => { importedCount: number; matchedCount: number };
  
  // Intelligence & Workflows
  runPropertyIntelligence: (property: Property) => Promise<PropertySpatialSnapshot>;
  activeSpatialSnapshot: PropertySpatialSnapshot | null;
  calculateExplainableScore: (property: Property) => PriorityScoreBreakdown;
  
  // Field tasks
  tasks: VerificationTask[];
  createVerificationTask: (propertyId: string, priority?: VerificationTask['priority'], notes?: string) => VerificationTask;
  updateTaskStatus: (taskId: string, status: VerificationTask['status'], observations?: VerificationTask['field_observations']) => void;
  
  // Documents
  documents: DocumentEvidence[];
  addDocument: (doc: DocumentEvidence) => void;
  
  // Municipal imported records
  importedRecords: PropertyRecord[];
  
  // Benchmarks / Scenarios
  groundTruthScenario: GroundTruthScenario;
  recalculateBenchmark: () => void;
  
  // Loading & State
  loading: boolean;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export const PropertyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [properties, setProperties] = useState<Property[]>(() => {
    const saved = localStorage.getItem('unikorn360_properties');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch (e) {
        console.warn('Failed to parse saved properties', e);
      }
    }
    return generateSyntheticProperties();
  });

  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [selectedDistrictLgd, setSelectedDistrictLgd] = useState<string>('571'); // Chennai
  const [selectedTalukLgd, setSelectedTalukLgd] = useState<string>('5543'); // Mylapore
  const [selectedVillageLgd, setSelectedVillageLgd] = useState<string>('638101'); // Mylapore Ward 12

  const [mapViewport, setMapViewport] = useState<{
    center: [number, number];
    zoom: number;
    bounds?: [number, number, number, number];
  }>({
    center: [13.0360, 80.2680],
    zoom: 15,
  });

  const [activeSpatialSnapshot, setActiveSpatialSnapshot] = useState<PropertySpatialSnapshot | null>(null);
  const [loading, setLoading] = useState(false);

  // Field Verification Tasks
  const [tasks, setTasks] = useState<VerificationTask[]>(() => {
    const saved = localStorage.getItem('unikorn360_tasks');
    if (saved) {
      try { return JSON.parse(saved); } catch (e) {}
    }
    return [
      {
        id: 'task-1001',
        task_number: 'TSK-2026-08-001',
        property_id: 'prop-1',
        property_address: 'No. 24/1, Anna Salai, Mylapore, Chennai',
        assigned_to_user_id: 'usr-field-04',
        assigned_to_name: 'Muthuvel P. (Zone 5 Field Surveyor)',
        due_date: '2026-08-25',
        priority: 'HIGH',
        status: 'IN_PROGRESS',
        notes: 'Conduct ground truth check on 2nd floor commercial expansion vs residential tax record.',
        created_at: '2026-08-15T10:00:00Z',
        updated_at: '2026-08-16T14:30:00Z',
      },
      {
        id: 'task-1002',
        task_number: 'TSK-2026-08-002',
        property_id: 'prop-102',
        property_address: 'No. 88/2, Mount Road, Guindy, Chennai',
        assigned_to_user_id: 'usr-field-04',
        assigned_to_name: 'Muthuvel P. (Zone 5 Field Surveyor)',
        due_date: '2026-08-28',
        priority: 'URGENT',
        status: 'ASSIGNED',
        notes: 'Investigate duplicate assessment registration conflict with adjacent parcel.',
        created_at: '2026-08-17T09:15:00Z',
        updated_at: '2026-08-17T09:15:00Z',
      },
      {
        id: 'task-1003',
        task_number: 'TSK-2026-08-003',
        property_id: 'prop-45',
        property_address: 'No. 12/B, Gandhi Road, Coimbatore',
        assigned_to_user_id: 'usr-field-04',
        assigned_to_name: 'Muthuvel P. (Zone 5 Field Surveyor)',
        due_date: '2026-08-20',
        priority: 'MEDIUM',
        status: 'VERIFIED',
        field_observations: {
          actual_usage: 'Mixed Commercial / Retail',
          actual_floors: 3,
          actual_condition: 'GOOD',
          gps_latitude: 11.0152,
          gps_longitude: 76.9455,
          gps_accuracy_meters: 3.2,
          officer_remarks: 'Physical inspection completed. Ground floor pharmacy, upper 2 floors residential tenancy. Area discrepancy verified accurate.',
          photos: ['https://images.unsplash.com/photo-1577495508048-b635879837f1?w=400&auto=format&fit=crop&q=80'],
          confirmed_anomalies: ['anom-45-1'],
        },
        created_at: '2026-08-10T11:00:00Z',
        updated_at: '2026-08-18T16:00:00Z',
      },
    ];
  });

  // Documents
  const [documents, setDocuments] = useState<DocumentEvidence[]>([
    {
      id: 'doc-001',
      property_id: 'prop-1',
      file_name: 'Mylapore_Tax_Demand_Notice_2025_26.pdf',
      file_type: 'application/pdf',
      file_size_kb: 482,
      upload_timestamp: '2026-08-12T11:20:00Z',
      extracted_data: {
        assessment_number: { value: 'ASMT-571-5543-10001', confidence: 0.96 },
        door_number: { value: '24/1', confidence: 0.94 },
        survey_number: { value: '142/3B', confidence: 0.91 },
        owner_name: { value: 'Kavitha Sundaram', confidence: 0.98 },
        address: { value: 'No. 24/1, Anna Salai, Mylapore, Chennai', confidence: 0.95 },
        area_sqft: { value: 2450, confidence: 0.92 },
        usage_type: { value: 'RESIDENTIAL_OWNED', confidence: 0.89 },
        tax_amount: { value: 14700, confidence: 0.94 },
        document_date: { value: '2025-11-20', confidence: 0.9 },
      },
      ocr_status: 'PROCESSED',
      source_page: 1,
    },
  ]);

  // Municipal Imported Records
  const [importedRecords, setImportedRecords] = useState<PropertyRecord[]>([
    {
      id: 'rec-01',
      assessment_number: 'ASMT-571-5543-10001',
      door_number: '24/1',
      survey_number: '142/3B',
      owner_name: 'Kavitha Sundaram',
      address: 'No. 24/1, Anna Salai, Mylapore, Chennai',
      district_name: 'Chennai',
      taluk_name: 'Mylapore',
      village_name: 'Mylapore Town Ward 12',
      latitude: 13.0360,
      longitude: 80.2680,
      built_up_area_sqft: 2450,
      usage_type: 'RESIDENTIAL_OWNED',
      tax_amount: 14700,
      import_batch_id: 'BATCH-2026-08-A',
      matched_property_id: 'prop-1',
      match_status: 'MATCHED',
      match_score: 96,
      match_factors: ['Exact Assessment Number Match', 'Door Number Match', 'Spatial Proximity < 5m'],
      created_at: '2026-08-05T09:00:00Z',
    },
    {
      id: 'rec-02',
      assessment_number: 'ASMT-571-5543-99882',
      door_number: '105/A',
      survey_number: '88/4',
      owner_name: 'Senthil Nathan',
      address: 'No. 105/A, Bharathiyar St, Mylapore',
      district_name: 'Chennai',
      taluk_name: 'Mylapore',
      village_name: 'Alwarpet Revenue Block 04',
      latitude: 13.0315,
      longitude: 80.2520,
      built_up_area_sqft: 1800,
      usage_type: 'RESIDENTIAL_OWNED',
      tax_amount: 9800,
      import_batch_id: 'BATCH-2026-08-A',
      match_status: 'PROBABLE_MATCH',
      match_score: 78,
      match_factors: ['Survey Number Match', 'Owner Name Partial Match'],
      conflict_factors: ['Door Number mismatch (105/A vs 105/B)'],
      created_at: '2026-08-05T09:00:00Z',
    },
  ]);

  const [groundTruthScenario, setGroundTruthScenario] = useState<GroundTruthScenario>(GROUND_TRUTH_BENCHMARK);

  // Sync to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('unikorn360_properties', JSON.stringify(properties.slice(0, 500))); // store top 500 locally to prevent quota issues
      localStorage.setItem('unikorn360_tasks', JSON.stringify(tasks));
    } catch (e) {
      console.warn('LocalStorage save warning', e);
    }
  }, [properties, tasks]);

  // When admin dropdown changes, update extent
  useEffect(() => {
    const distObj = TN_ADMIN_DATA.find(d => d.lgd_code === selectedDistrictLgd);
    if (!distObj) return;

    const talukObj = distObj.taluks.find(t => t.lgd_code === selectedTalukLgd) || distObj.taluks[0];
    const villageObj = talukObj?.villages.find(v => v.lgd_code === selectedVillageLgd) || talukObj?.villages[0];

    if (villageObj) {
      setMapViewport({
        center: villageObj.center,
        zoom: 16,
        bounds: villageObj.extent,
      });
    } else if (talukObj) {
      setMapViewport({
        center: talukObj.center,
        zoom: 14,
        bounds: talukObj.extent,
      });
    } else {
      setMapViewport({
        center: distObj.center,
        zoom: 12,
        bounds: distObj.extent,
      });
    }
  }, [selectedDistrictLgd, selectedTalukLgd, selectedVillageLgd]);

  const createPropertyFromCoordinates = async (lat: number, lon: number, customFields?: Partial<Property>): Promise<Property> => {
    setLoading(true);
    try {
      const distObj = TN_ADMIN_DATA.find(d => d.lgd_code === selectedDistrictLgd) || TN_ADMIN_DATA[0];
      const talukObj = distObj.taluks.find(t => t.lgd_code === selectedTalukLgd) || distObj.taluks[0];
      const villageObj = talukObj.villages.find(v => v.lgd_code === selectedVillageLgd) || talukObj.villages[0];

      const newIdNumber = properties.length + 1;
      const districtPrefix = distObj.district_name.substring(0, 3).toUpperCase();
      const talukPrefix = talukObj.taluk_name.substring(0, 3).toUpperCase();
      const wardCode = villageObj.ward_no || 'W01';
      const unikornId = `UK360-TN-${districtPrefix}-${talukPrefix}-${wardCode}-${String(newIdNumber).padStart(7, '0')}`;

      // Call API 7 (GIS Attributes) to fetch context
      const gisAttrs = await getGISAttributes('tn_cadastral_parcels', lat, lon);

      const newProperty: Property = {
        id: `prop-${Date.now()}`,
        unikorn_property_id: unikornId,
        assessment_number: `ASMT-${distObj.district_code}-${talukObj.taluk_code}-${10000 + newIdNumber}`,
        door_number: `${Math.floor(Math.random() * 150) + 1}`,
        survey_number: gisAttrs.data?.survey_number || `${Math.floor(Math.random() * 200) + 1}/1`,
        owner_name: customFields?.owner_name || 'Newly Identified Parcel Owner',
        address: customFields?.address || `Near ${villageObj.village_name}, ${talukObj.taluk_name}, ${distObj.district_name}`,
        district_code: distObj.district_code,
        district_name: distObj.district_name,
        taluk_code: talukObj.taluk_code,
        taluk_name: talukObj.taluk_name,
        village_code: villageObj.village_code,
        village_name: villageObj.village_name,
        latitude: Number(lat.toFixed(6)),
        longitude: Number(lon.toFixed(6)),
        property_type: customFields?.property_type || 'COMMERCIAL',
        usage_type: customFields?.usage_type || 'RETAIL_SHOP',
        built_up_area_sqft: customFields?.built_up_area_sqft || 2800,
        plot_area_sqft: customFields?.plot_area_sqft || 3200,
        floors: customFields?.floors || 2,
        tax_assessment_annual: customFields?.tax_assessment_annual || 22400,
        tax_amount_current: customFields?.tax_amount_current || 22400,
        source: 'USER_ENTERED',
        data_confidence: 85,
        record_match_score: 70,
        intelligence_score: 45,
        verification_status: 'PENDING',
        anomalies: [
          {
            id: `anom-new-${Date.now()}`,
            type: 'RECORD_MISMATCH',
            severity: 'MEDIUM',
            title: 'Unlinked Spatial Feature Profile',
            description: 'Newly generated property identity created from GIS map pin. Reconciliation against municipal tax ledger pending.',
            confidence: 80,
            detected_at: new Date().toISOString(),
            status: 'ACTIVE',
            contributing_points: 25,
            rule_reference: 'RULE-NEW-PIN: Map Coordinates Pending Ledger Link',
          }
        ],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        organization_id: 'org-tn-municipal-01',
      };

      setProperties(prev => [newProperty, ...prev]);
      setSelectedProperty(newProperty);

      logAudit({
        action: 'CREATE_PROPERTY_PIN',
        property_id: newProperty.unikorn_property_id,
        parameters: { lat, lon },
        response_status: 200,
        result_summary: `Created property ${newProperty.unikorn_property_id} at (${lat}, ${lon})`,
      });

      return newProperty;
    } finally {
      setLoading(false);
    }
  };

  const updateProperty = (id: string, updates: Partial<Property>) => {
    setProperties(prev => prev.map(p => (p.id === id ? { ...p, ...updates, updated_at: new Date().toISOString() } : p)));
    if (selectedProperty && selectedProperty.id === id) {
      setSelectedProperty(prev => prev ? { ...prev, ...updates, updated_at: new Date().toISOString() } : null);
    }
  };

  const deleteProperty = (id: string) => {
    setProperties(prev => prev.filter(p => p.id !== id));
    if (selectedProperty && selectedProperty.id === id) {
      setSelectedProperty(null);
    }
  };

  const importMunicipalRecords = (records: Partial<PropertyRecord>[]) => {
    const newRecords: PropertyRecord[] = records.map((r, i) => ({
      id: `rec-imp-${Date.now()}-${i}`,
      assessment_number: r.assessment_number || `ASMT-IMP-${1000 + i}`,
      door_number: r.door_number || '1',
      survey_number: r.survey_number || '1/1',
      owner_name: r.owner_name || 'Municipal Record Owner',
      address: r.address || 'Chennai Municipal Area',
      district_name: r.district_name || 'Chennai',
      taluk_name: r.taluk_name || 'Mylapore',
      village_name: r.village_name || 'Mylapore Ward 12',
      latitude: r.latitude || 13.0360,
      longitude: r.longitude || 80.2680,
      built_up_area_sqft: r.built_up_area_sqft || 1500,
      usage_type: r.usage_type || 'RESIDENTIAL_OWNED',
      tax_amount: r.tax_amount || 8500,
      import_batch_id: `BATCH-${new Date().toISOString().substring(0, 10)}`,
      match_status: 'PROBABLE_MATCH',
      match_score: 82,
      match_factors: ['Address Street Match', 'Ward Jurisdiction Match'],
      created_at: new Date().toISOString(),
    }));

    setImportedRecords(prev => [...newRecords, ...prev]);
    return {
      importedCount: newRecords.length,
      matchedCount: Math.round(newRecords.length * 0.75),
    };
  };

  const runPropertyIntelligence = async (property: Property): Promise<PropertySpatialSnapshot> => {
    setLoading(true);
    try {
      // 1. Call API 7 (GIS Attributes)
      const gisAttrs = await getGISAttributes('tn_cadastral_parcels', property.latitude, property.longitude);
      
      // 2. Call API 8 (Buffer analysis 250m)
      const bufferRes = await getBufferAttributes('tn_water_bodies_crz', property.latitude, property.longitude, 250);
      
      // 3. Call API 9 (Nearest 3 Infrastructure Features)
      const nearestRes = await getNearestFeature('tn_highways_major_roads', property.latitude, property.longitude, 3);
      
      // 4. Call API 10 (Inside Ward Boundary)
      const boundaryRes = await getInsideBoundary(
        'tn_admin_ward_boundary',
        property.latitude,
        property.longitude,
        'ward_number',
        property.village_name
      );

      const snapshot: PropertySpatialSnapshot = {
        id: `snap-${Date.now()}`,
        property_id: property.id,
        timestamp: new Date().toISOString(),
        api_called: 'TNGIS_COMPREHENSIVE_INTELLIGENCE_PIPELINE',
        parameters: {
          lat: property.latitude,
          lon: property.longitude,
          district: property.district_name,
        },
        response: {
          gisAttributes: gisAttrs.data,
          bufferAttributes: bufferRes.data,
          nearestFeatures: nearestRes.data,
          insideBoundary: boundaryRes.data,
        },
        normalized_result: {
          gis_attributes: gisAttrs.data,
          surroundings_count: bufferRes.data?.total_count || 0,
          nearest_features: nearestRes.data?.features?.map((f: any) => ({
            name: f.layer_name || 'Highway Segment',
            distance_meters: f.distance_meters,
            layer_id: f.layer_id,
            object_id: f.object_id,
            lat: f.latitude,
            lon: f.longitude,
          })) || [],
          boundary_status: boundaryRes.data?.is_inside ? 'INSIDE' : 'NOT_INSIDE',
        },
        source: gisAttrs.source,
        status: gisAttrs.success ? 'SUCCESS' : 'DEMO_DATA',
      };

      setActiveSpatialSnapshot(snapshot);
      return snapshot;
    } finally {
      setLoading(false);
    }
  };

  const calculateExplainableScore = (property: Property): PriorityScoreBreakdown => {
    const factors: PriorityScoreBreakdown['factors'] = [];
    let totalScore = 0;

    property.anomalies.forEach(a => {
      if (a.status === 'ACTIVE') {
        factors.push({
          name: a.title,
          points: a.contributing_points,
          description: a.description,
          severity: a.severity,
        });
        totalScore += a.contributing_points;
      }
    });

    if (property.record_match_score < 70) {
      const matchPenalty = Math.round((70 - property.record_match_score) * 0.5);
      factors.push({
        name: 'Low Municipal Record Match Confidence',
        points: matchPenalty,
        description: `Property records match score is ${property.record_match_score}%, indicating conflicting identifiers.`,
        severity: matchPenalty > 15 ? 'HIGH' : 'MEDIUM',
      });
      totalScore += matchPenalty;
    }

    if (property.verification_status === 'PENDING') {
      factors.push({
        name: 'Pending Field Verification',
        points: 10,
        description: 'Physical building parameters have not yet undergone field officer survey.',
        severity: 'LOW',
      });
      totalScore += 10;
    }

    const cappedScore = Math.min(100, Math.max(0, totalScore));
    return {
      total_score: cappedScore,
      factors,
    };
  };

  const createVerificationTask = (propertyId: string, priority: VerificationTask['priority'] = 'MEDIUM', notes?: string): VerificationTask => {
    const prop = properties.find(p => p.id === propertyId);
    const newTask: VerificationTask = {
      id: `task-${Date.now()}`,
      task_number: `TSK-${new Date().getFullYear()}-${String(tasks.length + 1).padStart(3, '0')}`,
      property_id: propertyId,
      property_address: prop?.address || 'Tamil Nadu Municipal Parcel',
      assigned_to_user_id: 'usr-field-04',
      assigned_to_name: 'Muthuvel P. (Zone 5 Field Surveyor)',
      due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
      priority,
      status: 'ASSIGNED',
      notes: notes || 'Inspect physical built-up area and check active usage classification against tax record.',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };

    setTasks(prev => [newTask, ...prev]);
    updateProperty(propertyId, { verification_status: 'ASSIGNED' });
    return newTask;
  };

  const updateTaskStatus = (taskId: string, status: VerificationTask['status'], observations?: VerificationTask['field_observations']) => {
    setTasks(prev => prev.map(t => {
      if (t.id === taskId) {
        const updated = {
          ...t,
          status,
          field_observations: observations || t.field_observations,
          updated_at: new Date().toISOString(),
        };
        // also update linked property
        updateProperty(t.property_id, {
          verification_status: status,
          data_confidence: status === 'VERIFIED' ? 98 : status === 'REJECTED' ? 40 : 80,
        });
        return updated;
      }
      return t;
    }));
  };

  const addDocument = (doc: DocumentEvidence) => {
    setDocuments(prev => [doc, ...prev]);
  };

  const recalculateBenchmark = () => {
    const total = properties.length;
    const mismatches = properties.filter(p => p.anomalies.some(a => a.type === 'AREA_MISMATCH')).length;
    const duplicates = properties.filter(p => p.anomalies.some(a => a.type === 'DUPLICATE_CANDIDATE')).length;
    const unmatched = properties.filter(p => p.anomalies.some(a => a.type === 'RECORD_MISMATCH')).length;
    const adminConflicts = properties.filter(p => p.anomalies.some(a => a.type === 'ADMINISTRATIVE_MISMATCH')).length;
    const normal = properties.filter(p => p.anomalies.length === 0).length;

    setGroundTruthScenario({
      ...GROUND_TRUTH_BENCHMARK,
      total_properties: total,
      known_mismatches: mismatches,
      duplicate_candidates: duplicates,
      unmatched_records: unmatched,
      admin_conflicts: adminConflicts,
      normal_properties: normal,
    });
  };

  return (
    <PropertyContext.Provider
      value={{
        properties,
        selectedProperty,
        setSelectedProperty,
        selectedDistrictLgd,
        setSelectedDistrictLgd,
        selectedTalukLgd,
        setSelectedTalukLgd,
        selectedVillageLgd,
        setSelectedVillageLgd,
        mapViewport,
        setMapViewport,
        createPropertyFromCoordinates,
        updateProperty,
        deleteProperty,
        importMunicipalRecords,
        runPropertyIntelligence,
        activeSpatialSnapshot,
        calculateExplainableScore,
        tasks,
        createVerificationTask,
        updateTaskStatus,
        documents,
        addDocument,
        importedRecords,
        groundTruthScenario,
        recalculateBenchmark,
        loading,
      }}
    >
      {children}
    </PropertyContext.Provider>
  );
};

export const useProperties = () => {
  const context = useContext(PropertyContext);
  if (!context) {
    throw new Error('useProperties must be used within a PropertyProvider');
  }
  return context;
};
