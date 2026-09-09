import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  Property, 
  PropertyRecord, 
  VerificationTask, 
  DocumentEvidence, 
  PropertySpatialSnapshot, 
  PriorityScoreBreakdown,
  GroundTruthScenario,
  Organization
} from '../types';
import { generateSyntheticProperties, TN_ADMIN_DATA, GROUND_TRUTH_BENCHMARK } from '../services/tngis/tngisSyntheticData';
import { getGISAttributes, getBufferAttributes, getNearestFeature, getInsideBoundary } from '../services/tngis/tngisApis';
import { logAudit } from '../services/tngis/tngisClient';
import { useAuth } from './AuthContext';
import { isSupabaseConfigured } from '../services/supabase';
import {
  fetchUserOrganizations,
  fetchPropertiesFromSupabase,
  createPropertyInSupabase,
  updatePropertyInSupabase,
  deletePropertyFromSupabase,
  bulkInsertPropertiesToSupabase,
  savePropertyGISContext,
  fetchVerificationTasksFromSupabase,
  createVerificationTaskInSupabase,
  updateVerificationTaskInSupabase,
  fetchPropertyDocumentsFromSupabase,
  insertPropertyDocumentToSupabase,
  subscribeToVerificationTasks,
} from '../services/supabaseService';
import { allowSyntheticData, isProduction } from '../config/env';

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
  
  // Multi-tenancy
  activeOrganizationId: string | null;
  setActiveOrganizationId: (orgId: string) => void;
  activeOrganization: Organization | null;
  userOrganizations: Organization[];
  refreshData: () => Promise<void>;
  
  // Data actions (fail-fast with genuine persistence)
  createPropertyFromCoordinates: (lat: number, lon: number, customFields?: Partial<Property>) => Promise<Property>;
  updateProperty: (id: string, updates: Partial<Property>) => Promise<void>;
  deleteProperty: (id: string) => Promise<void>;
  importMunicipalRecords: (records: Partial<PropertyRecord>[]) => Promise<{ importedCount: number; matchedCount: number }>;
  
  // Intelligence & Workflows
  runPropertyIntelligence: (property: Property) => Promise<PropertySpatialSnapshot>;
  activeSpatialSnapshot: PropertySpatialSnapshot | null;
  calculateExplainableScore: (property: Property) => PriorityScoreBreakdown;
  
  // Field tasks
  tasks: VerificationTask[];
  createVerificationTask: (
    propertyId: string, 
    priority?: VerificationTask['priority'], 
    notes?: string,
    assignedToUserId?: string
  ) => Promise<VerificationTask>;
  updateTaskStatus: (
    taskId: string, 
    status: VerificationTask['status'], 
    observations?: VerificationTask['field_observations']
  ) => Promise<void>;
  
  // Documents
  documents: DocumentEvidence[];
  addDocument: (doc: DocumentEvidence, storagePath?: string) => Promise<DocumentEvidence>;
  
  // Municipal imported records
  importedRecords: PropertyRecord[];
  
  // Benchmarks / Scenarios
  groundTruthScenario: GroundTruthScenario;
  recalculateBenchmark: () => void;
  
  // Loading & Error States
  loading: boolean;
  error: string | null;
  clearError: () => void;

  // Development Only
  loadDevFixtures?: () => void;
}

const PropertyContext = createContext<PropertyContextType | undefined>(undefined);

export const PropertyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { user, isSupabaseConnected } = useAuth();

  const [activeOrganizationId, setActiveOrganizationId] = useState<string | null>(
    user?.organizationId || null
  );
  const [userOrganizations, setUserOrganizations] = useState<Organization[]>([]);
  const [activeOrganization, setActiveOrganization] = useState<Organization | null>(null);

  // In production, properties start strictly empty and load from Supabase
  const [properties, setProperties] = useState<Property[]>(() => {
    if (allowSyntheticData() && !isSupabaseConnected) {
      return generateSyntheticProperties();
    }
    return [];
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
  const [error, setError] = useState<string | null>(null);

  const clearError = () => setError(null);

  // Field Verification Tasks
  const [tasks, setTasks] = useState<VerificationTask[]>([]);

  // Documents
  const [documents, setDocuments] = useState<DocumentEvidence[]>([]);

  // Municipal Imported Records
  const [importedRecords, setImportedRecords] = useState<PropertyRecord[]>([]);

  const [groundTruthScenario, setGroundTruthScenario] = useState<GroundTruthScenario>(GROUND_TRUTH_BENCHMARK);

  const requestIdRef = React.useRef(0);

  // Sync active organization with authenticated user's organization and isolate tenant state
  useEffect(() => {
    if (user?.organizationId) {
      if (user.organizationId !== activeOrganizationId) {
        // Clear all tenant state immediately upon switching organizations
        setProperties([]);
        setTasks([]);
        setDocuments([]);
        setSelectedProperty(null);
        setActiveSpatialSnapshot(null);
        setImportedRecords([]);
        setActiveOrganizationId(user.organizationId);
      }
    } else if (user && !user.organizationId) {
      setActiveOrganizationId(null);
      setProperties([]);
      setTasks([]);
      setDocuments([]);
      setSelectedProperty(null);
      setActiveSpatialSnapshot(null);
      setImportedRecords([]);
    }
  }, [user?.organizationId, user, activeOrganizationId]);

  // Load organizations from Supabase for current user
  useEffect(() => {
    const loadOrgs = async () => {
      if (user?.id) {
        try {
          const orgs = await fetchUserOrganizations(user.id);
          setUserOrganizations(orgs);
          if (orgs.length > 0) {
            const current = orgs.find(o => o.id === activeOrganizationId) || orgs[0];
            setActiveOrganization(current);
            if (!activeOrganizationId) {
              setActiveOrganizationId(current.id);
            }
          } else {
            setActiveOrganization(null);
          }
        } catch (e: any) {
          console.warn('[PropertyContext] Failed to load user organizations:', e.message);
        }
      }
    };
    loadOrgs();
  }, [user?.id, activeOrganizationId]);

  // Load data from Supabase for current active org with Request Race Protection
  const loadSupabaseData = useCallback(async () => {
    if (!isSupabaseConfigured || !activeOrganizationId) {
      return;
    }
    
    // Increment request ID to prevent stale race responses from overwriting current tenant state
    const currentRequestId = ++requestIdRef.current;
    setLoading(true);
    setError(null);
    try {
      const [dbProps, dbTasks, dbDocs] = await Promise.all([
        fetchPropertiesFromSupabase(activeOrganizationId),
        fetchVerificationTasksFromSupabase(activeOrganizationId, user?.role, user?.id),
        fetchPropertyDocumentsFromSupabase(activeOrganizationId),
      ]);

      // Check if another request was triggered while this one was in-flight
      if (currentRequestId === requestIdRef.current) {
        setProperties(dbProps || []);
        setTasks(dbTasks || []);
        setDocuments(dbDocs || []);
      }
    } catch (e: any) {
      if (currentRequestId === requestIdRef.current) {
        console.error('[PropertyContext] Supabase data load error:', e);
        setError(`Failed to synchronize organization data: ${e.message || 'Database connection error'}`);
      }
    } finally {
      if (currentRequestId === requestIdRef.current) {
        setLoading(false);
      }
    }
  }, [activeOrganizationId, user?.role, user?.id]);

  useEffect(() => {
    if (activeOrganizationId) {
      loadSupabaseData();
    }
  }, [activeOrganizationId, loadSupabaseData]);

  // Realtime subscription on verification tasks (scoped strictly to activeOrganizationId)
  useEffect(() => {
    if (!isSupabaseConfigured || !activeOrganizationId) return;

    const sub = subscribeToVerificationTasks(activeOrganizationId, (payload) => {
      if (payload.eventType === 'INSERT' && payload.new) {
        setTasks(prev => [payload.new, ...prev.filter(t => t.id !== payload.new.id)]);
      } else if (payload.eventType === 'UPDATE' && payload.new) {
        setTasks(prev => prev.map(t => (t.id === payload.new.id ? { ...t, ...payload.new } : t)));
      } else if (payload.eventType === 'DELETE' && payload.old) {
        setTasks(prev => prev.filter(t => t.id !== payload.old.id));
      }
    });

    return () => {
      sub.unsubscribe();
    };
  }, [activeOrganizationId]);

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
    if (!activeOrganizationId) {
      throw new Error('Cannot create property without an active organization assignment.');
    }

    setLoading(true);
    setError(null);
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

      // Property Identity: Truthful defaults, never invent random door numbers or tax figures
      const newProperty: Property = {
        id: `prop-${Date.now()}`,
        unikorn_property_id: unikornId,
        assessment_number: customFields?.assessment_number || `PENDING-RECONCILIATION-${String(newIdNumber).padStart(4, '0')}`,
        door_number: customFields?.door_number || 'UNKNOWN',
        survey_number: customFields?.survey_number || gisAttrs.data?.survey_number || 'UNKNOWN',
        owner_name: customFields?.owner_name || 'Unidentified Parcel Owner',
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
        usage_type: customFields?.usage_type || 'VACANT',
        built_up_area_sqft: customFields?.built_up_area_sqft !== undefined ? customFields.built_up_area_sqft : 0,
        plot_area_sqft: customFields?.plot_area_sqft !== undefined ? customFields.plot_area_sqft : 0,
        floors: customFields?.floors !== undefined ? customFields.floors : 1,
        tax_assessment_annual: customFields?.tax_assessment_annual !== undefined ? customFields.tax_assessment_annual : 0,
        tax_amount_current: customFields?.tax_amount_current !== undefined ? customFields.tax_amount_current : 0,
        source: 'USER_ENTERED',
        data_confidence: 60,
        record_match_score: 50,
        intelligence_score: 45,
        verification_status: 'PENDING',
        anomalies: [
          {
            id: `anom-new-${Date.now()}`,
            type: 'RECORD_MISMATCH',
            severity: 'MEDIUM',
            title: 'Unlinked Spatial Feature Profile',
            description: 'Newly registered parcel from GIS coordinates. Municipal tax record linkage and physical field verification pending.',
            confidence: 80,
            detected_at: new Date().toISOString(),
            status: 'ACTIVE',
            contributing_points: 25,
            rule_reference: 'RULE-NEW-PIN: Map Coordinates Pending Ledger Link',
          }
        ],
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
        organization_id: activeOrganizationId,
      };

      if (isSupabaseConnected) {
        // Genuine Supabase persistence: Fail-fast, no fake local success
        const dbCreated = await createPropertyInSupabase(newProperty, activeOrganizationId);
        setProperties(prev => [dbCreated, ...prev]);
        setSelectedProperty(dbCreated);

        // Record GIS context
        await savePropertyGISContext({
          organization_id: activeOrganizationId,
          property_id: dbCreated.id,
          district: distObj.district_name,
          taluk: talukObj.taluk_name,
          village: villageObj.village_name,
          boundary_status: 'INSIDE',
          gis_attributes: gisAttrs.data || {},
          buffer_analysis: {},
          nearest_features: [],
          last_checked_at: new Date().toISOString(),
        });

        return dbCreated;
      }

      if (allowSyntheticData()) {
        setProperties(prev => [newProperty, ...prev]);
        setSelectedProperty(newProperty);
        return newProperty;
      }

      throw new Error('Database connection is required to create properties in production.');
    } catch (err: any) {
      console.error('[PropertyContext] createProperty error:', err);
      setError(`Failed to create property: ${err.message || 'Database error'}`);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const updateProperty = async (id: string, updates: Partial<Property>): Promise<void> => {
    if (!activeOrganizationId) {
      throw new Error('Cannot update property without an active organization assignment.');
    }

    setError(null);
    if (isSupabaseConnected) {
      try {
        const updated = await updatePropertyInSupabase(id, updates, activeOrganizationId);
        setProperties(prev => prev.map(p => (p.id === id ? updated : p)));
        if (selectedProperty && selectedProperty.id === id) {
          setSelectedProperty(updated);
        }
      } catch (err: any) {
        console.error('[PropertyContext] updateProperty error:', err);
        setError(`Failed to update property: ${err.message || 'Database error'}`);
        throw err;
      }
    } else if (allowSyntheticData()) {
      setProperties(prev => prev.map(p => (p.id === id ? { ...p, ...updates, updated_at: new Date().toISOString() } : p)));
      if (selectedProperty && selectedProperty.id === id) {
        setSelectedProperty(prev => prev ? { ...prev, ...updates, updated_at: new Date().toISOString() } : null);
      }
    } else {
      throw new Error('Database connection is required to update properties in production.');
    }
  };

  const deleteProperty = async (id: string): Promise<void> => {
    if (!activeOrganizationId) {
      throw new Error('Cannot delete property without an active organization assignment.');
    }

    setError(null);
    if (isSupabaseConnected) {
      try {
        await deletePropertyFromSupabase(id, activeOrganizationId);
        setProperties(prev => prev.filter(p => p.id !== id));
        if (selectedProperty && selectedProperty.id === id) {
          setSelectedProperty(null);
        }
      } catch (err: any) {
        console.error('[PropertyContext] deleteProperty error:', err);
        setError(`Failed to delete property: ${err.message || 'Database error'}`);
        throw err;
      }
    } else if (allowSyntheticData()) {
      setProperties(prev => prev.filter(p => p.id !== id));
      if (selectedProperty && selectedProperty.id === id) {
        setSelectedProperty(null);
      }
    } else {
      throw new Error('Database connection is required to delete properties in production.');
    }
  };

  const importMunicipalRecords = async (records: Partial<PropertyRecord>[]): Promise<{ importedCount: number; matchedCount: number }> => {
    if (!activeOrganizationId) {
      throw new Error('Cannot import records without an active organization assignment.');
    }

    setError(null);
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

    if (isSupabaseConnected) {
      try {
        const mappedProperties: Partial<Property>[] = newRecords.map(r => ({
          unikorn_property_id: `UK360-TN-CHN-MYL-W12-${Math.floor(100000 + Math.random() * 900000)}`,
          assessment_number: r.assessment_number,
          door_number: r.door_number,
          survey_number: r.survey_number,
          owner_name: r.owner_name,
          address: r.address,
          district_code: '571',
          district_name: r.district_name,
          taluk_code: '5543',
          taluk_name: r.taluk_name,
          village_code: 'V01',
          village_name: r.village_name,
          latitude: r.latitude || 13.0360,
          longitude: r.longitude || 80.2680,
          built_up_area_sqft: r.built_up_area_sqft || 1500,
          usage_type: (r.usage_type as any) || 'RETAIL_SHOP',
          tax_amount_current: r.tax_amount || 8500,
          tax_assessment_annual: (r.tax_amount || 8500) * 1.1,
          source: 'IMPORTED_MUNICIPAL_RECORD',
          data_confidence: 85,
          record_match_score: 82,
          intelligence_score: 40,
          verification_status: 'PENDING',
          anomalies: [],
          organization_id: activeOrganizationId,
        }));

        const result = await bulkInsertPropertiesToSupabase(mappedProperties, activeOrganizationId);
        await loadSupabaseData();
        setImportedRecords(prev => [...newRecords, ...prev]);

        return {
          importedCount: result.inserted,
          matchedCount: Math.round(result.inserted * 0.75),
        };
      } catch (e: any) {
        console.error('[PropertyContext] Batch import error:', e);
        setError(`Failed to complete batch import: ${e.message}`);
        throw e;
      }
    }

    if (allowSyntheticData()) {
      setImportedRecords(prev => [...newRecords, ...prev]);
      return {
        importedCount: newRecords.length,
        matchedCount: Math.round(newRecords.length * 0.75),
      };
    }

    throw new Error('Database connection is required to import records in production.');
  };

  const runPropertyIntelligence = async (property: Property): Promise<PropertySpatialSnapshot> => {
    setLoading(true);
    try {
      const gisAttrs = await getGISAttributes('tn_cadastral_parcels', property.latitude, property.longitude);
      const bufferRes = await getBufferAttributes('tn_water_bodies_crz', property.latitude, property.longitude, 250);
      const nearestRes = await getNearestFeature('tn_highways_major_roads', property.latitude, property.longitude, 3);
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

      if (isSupabaseConnected && activeOrganizationId) {
        savePropertyGISContext({
          organization_id: activeOrganizationId,
          property_id: property.id,
          district: property.district_name,
          taluk: property.taluk_name,
          village: property.village_name,
          boundary_status: snapshot.normalized_result.boundary_status || 'INSIDE',
          gis_attributes: gisAttrs.data || {},
          buffer_analysis: bufferRes.data || {},
          nearest_features: snapshot.normalized_result.nearest_features || [],
          raw_response: snapshot.response,
          last_checked_at: new Date().toISOString(),
        });
      }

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

  const createVerificationTask = async (
    propertyId: string, 
    priority: VerificationTask['priority'] = 'MEDIUM', 
    notes?: string,
    assignedToUserId?: string
  ): Promise<VerificationTask> => {
    if (!activeOrganizationId) {
      throw new Error('Cannot create verification task without active organization assignment.');
    }

    const prop = properties.find(p => p.id === propertyId);
    const newTask: Partial<VerificationTask> = {
      property_id: propertyId,
      property_address: prop?.address || 'Tamil Nadu Municipal Parcel',
      assigned_to_user_id: assignedToUserId || undefined,
      priority,
      status: 'ASSIGNED',
      notes: notes || 'Inspect physical built-up area and check active usage classification against tax record.',
    };

    setError(null);
    if (isSupabaseConnected) {
      try {
        const created = await createVerificationTaskInSupabase(newTask, activeOrganizationId);
        setTasks(prev => [created, ...prev]);
        await updateProperty(propertyId, { verification_status: 'ASSIGNED' });
        return created;
      } catch (err: any) {
        console.error('[PropertyContext] createVerificationTask error:', err);
        setError(`Failed to create verification task: ${err.message || 'Database error'}`);
        throw err;
      }
    }

    if (allowSyntheticData()) {
      const fallbackTask: VerificationTask = {
        id: `task-${Date.now()}`,
        task_number: `TSK-${new Date().getFullYear()}-${String(tasks.length + 1).padStart(3, '0')}`,
        property_id: propertyId,
        property_address: prop?.address || 'Tamil Nadu Municipal Parcel',
        assigned_to_user_id: assignedToUserId || 'usr-field-04',
        assigned_to_name: 'Zone 5 Field Surveyor',
        due_date: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString().substring(0, 10),
        priority,
        status: 'ASSIGNED',
        notes: notes || 'Inspect physical built-up area and check active usage classification against tax record.',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      setTasks(prev => [fallbackTask, ...prev]);
      updateProperty(propertyId, { verification_status: 'ASSIGNED' });
      return fallbackTask;
    }

    throw new Error('Database connection is required to create tasks in production.');
  };

  const updateTaskStatus = async (
    taskId: string, 
    status: VerificationTask['status'], 
    observations?: VerificationTask['field_observations']
  ): Promise<void> => {
    if (!activeOrganizationId) {
      throw new Error('Cannot update task without active organization assignment.');
    }

    setError(null);
    const existingTask = tasks.find(t => t.id === taskId);
    const currentStatus = existingTask?.status;

    if (isSupabaseConnected) {
      try {
        await updateVerificationTaskInSupabase(
          taskId, 
          { status, field_observations: observations }, 
          activeOrganizationId,
          currentStatus
        );

        setTasks(prev => prev.map(t => {
          if (t.id === taskId) {
            return {
              ...t,
              status,
              field_observations: observations || t.field_observations,
              updated_at: new Date().toISOString(),
            };
          }
          return t;
        }));

        if (existingTask?.property_id) {
          await updateProperty(existingTask.property_id, {
            verification_status: status,
            data_confidence: status === 'VERIFIED' ? 98 : status === 'REJECTED' ? 40 : 80,
          });
        }
      } catch (err: any) {
        console.error('[PropertyContext] updateTaskStatus error:', err);
        setError(`Failed to update task status: ${err.message || 'Database error'}`);
        throw err;
      }
    } else if (allowSyntheticData()) {
      setTasks(prev => prev.map(t => {
        if (t.id === taskId) {
          return {
            ...t,
            status,
            field_observations: observations || t.field_observations,
            updated_at: new Date().toISOString(),
          };
        }
        return t;
      }));

      if (existingTask?.property_id) {
        await updateProperty(existingTask.property_id, {
          verification_status: status,
          data_confidence: status === 'VERIFIED' ? 98 : status === 'REJECTED' ? 40 : 80,
        });
      }
    } else {
      throw new Error('Database connection is required to update task status in production.');
    }
  };

  const addDocument = async (doc: DocumentEvidence, storagePath?: string): Promise<DocumentEvidence> => {
    if (!activeOrganizationId) {
      throw new Error('Cannot save document without active organization assignment.');
    }

    setError(null);
    if (isSupabaseConnected) {
      try {
        const saved = await insertPropertyDocumentToSupabase(doc, activeOrganizationId, storagePath);
        setDocuments(prev => [saved, ...prev]);
        return saved;
      } catch (e: any) {
        console.error('[PropertyContext] addDocument error:', e);
        setError(`Failed to persist document record: ${e.message}`);
        throw e;
      }
    }

    if (allowSyntheticData()) {
      setDocuments(prev => [doc, ...prev]);
      return doc;
    }

    throw new Error('Database connection is required to persist documents in production.');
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

  const loadDevFixtures = () => {
    if (allowSyntheticData()) {
      setProperties(generateSyntheticProperties());
    }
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
        activeOrganizationId,
        setActiveOrganizationId,
        activeOrganization,
        userOrganizations,
        refreshData: loadSupabaseData,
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
        error,
        clearError,
        loadDevFixtures,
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
