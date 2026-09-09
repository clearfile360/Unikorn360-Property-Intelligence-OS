import { getSupabaseClient, isSupabaseConfigured } from './supabase';
import { 
  Property, 
  VerificationTask, 
  DocumentEvidence, 
  Organization, 
  OrganizationMember,
  PropertyGISContextRecord,
  PropertyReviewRecord,
  TaskEvidenceRecord,
  AIReviewRecord,
  ReportRecord,
  AuditLogRecord,
  Role
} from '../types';
import { assertValidTaskTransition } from '../utils/taskTransitions';

// Helper to check if a PostgREST error is due to a table not existing yet in the Supabase schema cache
export function isTableMissingError(error: any): boolean {
  if (!error) return false;
  const code = String(error.code || '');
  const msg = String(error.message || '');
  const details = String(error.details || '');
  const hint = String(error.hint || '');
  return (
    code === 'PGRST205' || // Could not find the table in the schema cache
    code === '42P01' ||    // PostgreSQL: relation does not exist
    code === 'PGRST301' ||
    msg.includes('Could not find the table') ||
    (msg.includes('relation') && msg.includes('does not exist')) ||
    details.includes('does not exist') ||
    hint.includes('Perhaps you meant the table')
  );
}

// Helper to sanitize property for DB insertion
export function mapPropertyToDb(prop: Partial<Property>, orgId: string) {
  return {
    organization_id: orgId,
    unikorn_property_id: prop.unikorn_property_id || `UK360-TN-${Date.now()}`,
    assessment_number: prop.assessment_number || `ASMT-${Date.now()}`,
    door_number: prop.door_number || '',
    survey_number: prop.survey_number || '',
    owner_name: prop.owner_name || 'Unspecified Owner',
    occupier_name: prop.occupier_name || null,
    address: prop.address || 'Tamil Nadu Municipal Parcel',
    district_code: prop.district_code || '571',
    district_name: prop.district_name || 'Chennai',
    taluk_code: prop.taluk_code || '5543',
    taluk_name: prop.taluk_name || 'Mylapore',
    village_code: prop.village_code || 'V01',
    village_name: prop.village_name || 'Mylapore Town Ward 12',
    latitude: prop.latitude ?? 13.0360,
    longitude: prop.longitude ?? 80.2680,
    property_type: prop.property_type || 'COMMERCIAL',
    usage_type: prop.usage_type || 'RETAIL_SHOP',
    built_up_area_sqft: prop.built_up_area_sqft ?? 0,
    plot_area_sqft: prop.plot_area_sqft ?? 0,
    floors: prop.floors ?? 1,
    tax_assessment_annual: prop.tax_assessment_annual ?? 0,
    tax_amount_current: prop.tax_amount_current ?? 0,
    source: prop.source || 'IMPORTED_MUNICIPAL_RECORD',
    source_record_id: prop.source_record_id || null,
    data_confidence: prop.data_confidence ?? 85,
    record_match_score: prop.record_match_score ?? 80,
    intelligence_score: prop.intelligence_score ?? 40,
    verification_status: prop.verification_status || 'PENDING',
    anomalies: prop.anomalies || [],
    metadata: {},
  };
}

export function mapDbToProperty(dbRow: any): Property {
  return {
    id: dbRow.id,
    unikorn_property_id: dbRow.unikorn_property_id,
    assessment_number: dbRow.assessment_number,
    door_number: dbRow.door_number || '',
    survey_number: dbRow.survey_number || '',
    owner_name: dbRow.owner_name,
    occupier_name: dbRow.occupier_name || undefined,
    address: dbRow.address,
    district_code: dbRow.district_code,
    district_name: dbRow.district_name,
    taluk_code: dbRow.taluk_code,
    taluk_name: dbRow.taluk_name,
    village_code: dbRow.village_code,
    village_name: dbRow.village_name,
    latitude: Number(dbRow.latitude),
    longitude: Number(dbRow.longitude),
    property_type: dbRow.property_type,
    usage_type: dbRow.usage_type,
    built_up_area_sqft: Number(dbRow.built_up_area_sqft || 0),
    plot_area_sqft: Number(dbRow.plot_area_sqft || 0),
    floors: Number(dbRow.floors || 1),
    tax_assessment_annual: Number(dbRow.tax_assessment_annual || 0),
    tax_amount_current: Number(dbRow.tax_amount_current || 0),
    source: dbRow.source,
    source_record_id: dbRow.source_record_id || undefined,
    data_confidence: Number(dbRow.data_confidence || 85),
    record_match_score: Number(dbRow.record_match_score || 80),
    intelligence_score: Number(dbRow.intelligence_score || 40),
    verification_status: dbRow.verification_status,
    anomalies: Array.isArray(dbRow.anomalies) ? dbRow.anomalies : [],
    created_at: dbRow.created_at,
    updated_at: dbRow.updated_at,
    organization_id: dbRow.organization_id,
  };
}

// ----------------------------------------------------------------------
// 1. ORGANIZATIONS & MEMBERSHIPS
// ----------------------------------------------------------------------

/**
 * Fetch all valid, active organizations that the user is an assigned member of.
 * If user has no memberships, returns an empty array (awaiting organization assignment).
 */
export async function fetchUserOrganizations(userId: string): Promise<Organization[]> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured || !userId) {
    return [];
  }

  try {
    const { data: memberRows, error: memberError } = await client
      .from('organization_members')
      .select('organization_id, role, organizations(*)')
      .eq('user_id', userId)
      .eq('status', 'active');

    if (memberError) {
      if (isTableMissingError(memberError)) {
        return [];
      }
      throw new Error(`Failed to query organization memberships: ${memberError.message}`);
    }

    if (memberRows && memberRows.length > 0) {
      const orgs = memberRows
        .map((m: any) => m.organizations)
        .filter(Boolean) as Organization[];
      return orgs;
    }

    return [];
  } catch (err: any) {
    if (isTableMissingError(err)) {
      return [];
    }
    console.error('fetchUserOrganizations error:', err);
    throw err;
  }
}

/**
 * Fetch all active members in an organization (for assigning tasks to real field officers).
 */
export async function fetchOrganizationMembers(orgId: string): Promise<OrganizationMember[]> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured || !orgId) {
    return [];
  }

  try {
    const { data, error } = await client
      .from('organization_members')
      .select('id, organization_id, user_id, role, status, created_at, updated_at, profiles(full_name, email, avatar_url, phone)')
      .eq('organization_id', orgId)
      .eq('status', 'active');

    if (error) {
      if (isTableMissingError(error)) return [];
      throw new Error(`Failed to fetch organization members: ${error.message}`);
    }

    return (data || []).map((m: any) => ({
      id: m.id,
      organization_id: m.organization_id,
      user_id: m.user_id,
      role: m.role,
      status: m.status,
      created_at: m.created_at,
      updated_at: m.updated_at,
      profile: m.profiles ? {
        full_name: m.profiles.full_name || m.profiles.email?.split('@')[0] || 'Member',
        email: m.profiles.email || '',
        avatar_url: m.profiles.avatar_url,
      } : undefined,
    }));
  } catch (err) {
    if (isTableMissingError(err)) return [];
    console.error('fetchOrganizationMembers error:', err);
    throw err;
  }
}

// ----------------------------------------------------------------------
// 2. PROPERTIES CRUD
// ----------------------------------------------------------------------

export async function fetchPropertiesFromSupabase(orgId: string): Promise<Property[]> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured || !orgId) {
    return [];
  }

  try {
    const { data, error } = await client
      .from('properties')
      .select('*')
      .eq('organization_id', orgId)
      .order('created_at', { ascending: false });

    if (error) {
      if (isTableMissingError(error)) {
        return [];
      }
      throw new Error(`Database error fetching properties: ${error.message}`);
    }

    return (data || []).map(mapDbToProperty);
  } catch (err) {
    if (isTableMissingError(err)) return [];
    console.error('fetchPropertiesFromSupabase error:', err);
    throw err;
  }
}

export async function createPropertyInSupabase(property: Partial<Property>, orgId: string): Promise<Property> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase is not connected. Property creation requires active database connection.');
  }
  if (!orgId) {
    throw new Error('Organization ID is required to create a property.');
  }

  const payload = mapPropertyToDb(property, orgId);
  const { data, error } = await client
    .from('properties')
    .insert(payload)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to save property to database: ${error.message} (${error.code})`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'property_created',
    entity_type: 'property',
    entity_id: data.id,
    metadata: {
      unikorn_property_id: data.unikorn_property_id,
      assessment_number: data.assessment_number,
      source: data.source,
    },
  });

  return mapDbToProperty(data);
}

export async function updatePropertyInSupabase(id: string, updates: Partial<Property>, orgId: string): Promise<Property> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected. Property updates require active database connection.');
  }

  const dbUpdates: Record<string, any> = {
    updated_at: new Date().toISOString(),
  };

  if (updates.owner_name !== undefined) dbUpdates.owner_name = updates.owner_name;
  if (updates.occupier_name !== undefined) dbUpdates.occupier_name = updates.occupier_name;
  if (updates.address !== undefined) dbUpdates.address = updates.address;
  if (updates.latitude !== undefined) dbUpdates.latitude = updates.latitude;
  if (updates.longitude !== undefined) dbUpdates.longitude = updates.longitude;
  if (updates.property_type !== undefined) dbUpdates.property_type = updates.property_type;
  if (updates.usage_type !== undefined) dbUpdates.usage_type = updates.usage_type;
  if (updates.built_up_area_sqft !== undefined) dbUpdates.built_up_area_sqft = updates.built_up_area_sqft;
  if (updates.plot_area_sqft !== undefined) dbUpdates.plot_area_sqft = updates.plot_area_sqft;
  if (updates.floors !== undefined) dbUpdates.floors = updates.floors;
  if (updates.tax_assessment_annual !== undefined) dbUpdates.tax_assessment_annual = updates.tax_assessment_annual;
  if (updates.tax_amount_current !== undefined) dbUpdates.tax_amount_current = updates.tax_amount_current;
  if (updates.data_confidence !== undefined) dbUpdates.data_confidence = updates.data_confidence;
  if (updates.record_match_score !== undefined) dbUpdates.record_match_score = updates.record_match_score;
  if (updates.intelligence_score !== undefined) dbUpdates.intelligence_score = updates.intelligence_score;
  if (updates.verification_status !== undefined) dbUpdates.verification_status = updates.verification_status;
  if (updates.anomalies !== undefined) dbUpdates.anomalies = updates.anomalies;

  const { data, error } = await client
    .from('properties')
    .update(dbUpdates)
    .eq('id', id)
    .eq('organization_id', orgId)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to update property: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'property_updated',
    entity_type: 'property',
    entity_id: id,
    metadata: {
      fields_updated: Object.keys(updates),
    },
  });

  return mapDbToProperty(data);
}

export async function deletePropertyFromSupabase(id: string, orgId: string): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected');
  }

  const { error } = await client
    .from('properties')
    .delete()
    .eq('id', id)
    .eq('organization_id', orgId);

  if (error) {
    throw new Error(`Failed to delete property: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'property_deleted',
    entity_type: 'property',
    entity_id: id,
    metadata: {},
  });

  return true;
}

export async function bulkInsertPropertiesToSupabase(
  properties: Partial<Property>[],
  orgId: string
): Promise<{ inserted: number; errors: number; duplicates: number }> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected for bulk property ingestion.');
  }

  let inserted = 0;
  let duplicates = 0;
  let errors = 0;

  for (const prop of properties) {
    try {
      const payload = mapPropertyToDb(prop, orgId);
      const { error } = await client
        .from('properties')
        .insert(payload);

      if (error) {
        if (error.code === '23505') {
          duplicates++;
        } else {
          errors++;
        }
      } else {
        inserted++;
      }
    } catch (e) {
      errors++;
    }
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'properties_bulk_imported',
    entity_type: 'property',
    metadata: { inserted, duplicates, errors, total: properties.length },
  });

  return { inserted, duplicates, errors };
}

// ----------------------------------------------------------------------
// 3. PROPERTY GIS CONTEXT
// ----------------------------------------------------------------------

export async function savePropertyGISContext(context: PropertyGISContextRecord): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) return false;

  try {
    const { error } = await client
      .from('property_gis_context')
      .upsert({
        organization_id: context.organization_id,
        property_id: context.property_id,
        district: context.district,
        taluk: context.taluk,
        village: context.village,
        boundary_status: context.boundary_status,
        gis_attributes: context.gis_attributes || {},
        buffer_analysis: context.buffer_analysis || {},
        nearest_features: context.nearest_features || [],
        raw_response: context.raw_response || {},
        last_checked_at: new Date().toISOString(),
      }, { onConflict: 'property_id' });

    if (error) {
      if (!isTableMissingError(error)) {
        console.warn('GIS context saving notice:', error.message);
      }
      return false;
    }
    return true;
  } catch (err) {
    return false;
  }
}

// ----------------------------------------------------------------------
// 4. VERIFICATION TASKS & FIELD ASSIGNMENTS
// ----------------------------------------------------------------------

export async function fetchVerificationTasksFromSupabase(
  orgId: string,
  userRole?: Role,
  userId?: string
): Promise<VerificationTask[]> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured || !orgId) {
    return [];
  }

  try {
    let query = client
      .from('verification_tasks')
      .select('*, properties(address, unikorn_property_id), profiles!assigned_to(full_name, email)')
      .eq('organization_id', orgId);

    // If logged in user is a FIELD_OFFICER, filter tasks to those assigned specifically to them
    if (userRole === 'FIELD_OFFICER' && userId) {
      query = query.eq('assigned_to', userId);
    }

    const { data, error } = await query.order('created_at', { ascending: false });

    if (error) {
      if (isTableMissingError(error)) {
        return [];
      }
      throw new Error(`Database error fetching verification tasks: ${error.message}`);
    }

    return (data || []).map((row: any) => ({
      id: row.id,
      task_number: row.task_number,
      property_id: row.property_id,
      property_address: row.properties?.address || 'Tamil Nadu Municipal Parcel',
      assigned_to_user_id: row.assigned_to,
      assigned_to_name: row.profiles?.full_name || (row.assigned_to ? 'Assigned Field Officer' : 'Unassigned'),
      due_date: row.due_date || new Date().toISOString().substring(0, 10),
      priority: row.priority,
      status: row.status,
      notes: row.notes,
      field_observations: row.field_observations || {},
      created_at: row.created_at,
      updated_at: row.updated_at,
    }));
  } catch (err) {
    if (isTableMissingError(err)) return [];
    console.error('fetchVerificationTasksFromSupabase error:', err);
    throw err;
  }
}

export async function createVerificationTaskInSupabase(
  task: Partial<VerificationTask>,
  orgId: string
): Promise<VerificationTask> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected. Task creation requires active database connection.');
  }

  const payload = {
    organization_id: orgId,
    property_id: task.property_id,
    task_number: task.task_number || `TSK-${new Date().getFullYear()}-${Date.now().toString().slice(-4)}`,
    assigned_to: task.assigned_to_user_id || null,
    priority: task.priority || 'MEDIUM',
    status: task.status || 'ASSIGNED',
    due_date: task.due_date || new Date(Date.now() + 7 * 86400000).toISOString().substring(0, 10),
    notes: task.notes || '',
    field_observations: task.field_observations || {},
  };

  const { data, error } = await client
    .from('verification_tasks')
    .insert(payload)
    .select('*, profiles!assigned_to(full_name)')
    .single();

  if (error) {
    throw new Error(`Failed to create verification task: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'task_created',
    entity_type: 'verification_task',
    entity_id: data.id,
    metadata: { 
      task_number: data.task_number, 
      property_id: data.property_id, 
      priority: data.priority,
      assigned_to: data.assigned_to
    },
  });

  return {
    id: data.id,
    task_number: data.task_number,
    property_id: data.property_id,
    property_address: task.property_address || '',
    assigned_to_user_id: data.assigned_to,
    assigned_to_name: (data as any).profiles?.full_name || task.assigned_to_name || 'Assigned Officer',
    priority: data.priority,
    status: data.status,
    due_date: data.due_date,
    notes: data.notes,
    field_observations: data.field_observations,
    created_at: data.created_at,
    updated_at: data.updated_at,
  };
}

export async function updateVerificationTaskInSupabase(
  taskId: string,
  updates: Partial<VerificationTask>,
  orgId: string,
  currentStatus?: VerificationTask['status']
): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected. Task updates require active database connection.');
  }

  // Validate state transition if status changed
  if (updates.status && currentStatus && updates.status !== currentStatus) {
    assertValidTaskTransition(currentStatus, updates.status);
  }

  const dbUpdates: Record<string, any> = {
    updated_at: new Date().toISOString(),
  };

  if (updates.status !== undefined) dbUpdates.status = updates.status;
  if (updates.priority !== undefined) dbUpdates.priority = updates.priority;
  if (updates.notes !== undefined) dbUpdates.notes = updates.notes;
  if (updates.due_date !== undefined) dbUpdates.due_date = updates.due_date;
  if (updates.assigned_to_user_id !== undefined) dbUpdates.assigned_to = updates.assigned_to_user_id;
  if (updates.field_observations !== undefined) dbUpdates.field_observations = updates.field_observations;

  const { error } = await client
    .from('verification_tasks')
    .update(dbUpdates)
    .eq('id', taskId)
    .eq('organization_id', orgId);

  if (error) {
    throw new Error(`Failed to update verification task: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'task_updated',
    entity_type: 'verification_task',
    entity_id: taskId,
    metadata: { 
      status: updates.status, 
      assigned_to: updates.assigned_to_user_id,
      has_observations: Boolean(updates.field_observations) 
    },
  });

  return true;
}

// ----------------------------------------------------------------------
// 5. TASK EVIDENCE (Field Photos, GPS, Measurements)
// ----------------------------------------------------------------------

export async function createTaskEvidenceRecord(
  evidence: Partial<TaskEvidenceRecord>,
  orgId: string
): Promise<TaskEvidenceRecord> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected. Saving field evidence requires active database connection.');
  }

  const { data: userData } = await client.auth.getUser();
  const userId = userData?.user?.id || null;

  const payload = {
    organization_id: orgId,
    task_id: evidence.task_id,
    property_id: evidence.property_id,
    uploaded_by: userId,
    evidence_type: evidence.evidence_type || 'PHOTO',
    storage_path: evidence.storage_path || null,
    notes: evidence.notes || '',
    latitude: evidence.latitude || null,
    longitude: evidence.longitude || null,
    accuracy_meters: evidence.accuracy_meters || null,
    captured_at: evidence.captured_at || new Date().toISOString(),
  };

  const { data, error } = await client
    .from('task_evidence')
    .insert(payload)
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to save field evidence record: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'task_evidence_uploaded',
    entity_type: 'task_evidence',
    entity_id: data.id,
    metadata: { task_id: data.task_id, evidence_type: data.evidence_type, storage_path: data.storage_path },
  });

  return data as TaskEvidenceRecord;
}

export async function fetchTaskEvidence(taskId: string, orgId: string): Promise<TaskEvidenceRecord[]> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured || !taskId) return [];

  try {
    const { data, error } = await client
      .from('task_evidence')
      .select('*')
      .eq('task_id', taskId)
      .eq('organization_id', orgId)
      .order('captured_at', { ascending: false });

    if (error) {
      if (isTableMissingError(error)) return [];
      throw new Error(`Failed to fetch task evidence: ${error.message}`);
    }

    return (data as TaskEvidenceRecord[]) || [];
  } catch (err) {
    if (isTableMissingError(err)) return [];
    console.error('fetchTaskEvidence error:', err);
    throw err;
  }
}

// ----------------------------------------------------------------------
// 6. DOCUMENTS
// ----------------------------------------------------------------------

export async function fetchPropertyDocumentsFromSupabase(orgId: string, propertyId?: string): Promise<DocumentEvidence[]> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured || !orgId) return [];

  try {
    let query = client.from('property_documents').select('*').eq('organization_id', orgId);
    if (propertyId) {
      query = query.eq('property_id', propertyId);
    }

    const { data, error } = await query.order('created_at', { ascending: false });
    if (error) {
      if (isTableMissingError(error)) return [];
      throw new Error(`Failed to fetch property documents: ${error.message}`);
    }

    return (data || []).map((d: any) => ({
      id: d.id,
      property_id: d.property_id,
      file_name: d.file_name,
      file_type: d.file_type,
      file_size_kb: d.file_size_kb,
      upload_timestamp: d.created_at,
      extracted_data: d.extracted_data || {},
      ocr_status: d.ocr_status,
    }));
  } catch (err) {
    if (isTableMissingError(err)) return [];
    console.error('fetchPropertyDocumentsFromSupabase error:', err);
    throw err;
  }
}

export async function insertPropertyDocumentToSupabase(
  doc: DocumentEvidence,
  orgId: string,
  storagePath?: string
): Promise<DocumentEvidence> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase is not connected. Document saving requires active database connection.');
  }

  const { data: userData } = await client.auth.getUser();
  const userId = userData?.user?.id || null;

  const { data, error } = await client
    .from('property_documents')
    .insert({
      organization_id: orgId,
      property_id: doc.property_id || null,
      file_name: doc.file_name,
      file_type: doc.file_type || 'application/pdf',
      file_size_kb: doc.file_size_kb || 0,
      storage_path: storagePath || null,
      document_type: 'TAX_DEMAND_NOTICE',
      ocr_status: doc.ocr_status || 'PENDING',
      extracted_data: doc.extracted_data || {},
      uploaded_by: userId,
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to save document metadata: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'document_uploaded',
    entity_type: 'property_document',
    entity_id: data.id,
    metadata: { file_name: data.file_name, property_id: data.property_id, storage_path: data.storage_path },
  });

  return {
    ...doc,
    id: data.id,
    upload_timestamp: data.created_at,
  };
}

// ----------------------------------------------------------------------
// 7. PROPERTY REVIEWS & RECONCILIATION
// ----------------------------------------------------------------------

export async function createPropertyReviewInSupabase(
  review: Partial<PropertyReviewRecord>,
  orgId: string
): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected. Saving review requires active database connection.');
  }

  const { data: userData } = await client.auth.getUser();
  const reviewerId = userData?.user?.id || null;

  const { error } = await client
    .from('property_reviews')
    .insert({
      organization_id: orgId,
      property_id: review.property_id,
      reviewer_id: reviewerId,
      review_type: review.review_type || 'MANUAL_RECONCILIATION',
      status: review.status || 'APPROVED',
      notes: review.notes || '',
      decision_factors: review.decision_factors || [],
    });

  if (error) {
    throw new Error(`Failed to record property review: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'property_reviewed',
    entity_type: 'property_review',
    entity_id: review.property_id,
    metadata: { status: review.status, notes: review.notes },
  });

  return true;
}

// ----------------------------------------------------------------------
// 8. AI REVIEWS (ADVISORY ONLY)
// ----------------------------------------------------------------------

export async function saveAIReviewToSupabase(
  aiReview: Partial<AIReviewRecord>,
  orgId: string
): Promise<boolean> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected. Saving AI review requires active database connection.');
  }

  const { data: userData } = await client.auth.getUser();
  const userId = userData?.user?.id || null;

  const { error } = await client
    .from('ai_reviews')
    .insert({
      organization_id: orgId,
      property_id: aiReview.property_id,
      created_by: userId,
      input_context: aiReview.input_context || {},
      result: aiReview.result || {},
      confidence: aiReview.confidence || 85,
      status: aiReview.status || 'COMPLETED',
      disclaimer: 'AI output is advisory only and must not be used as the sole statutory basis for tax assessment decisions.',
    });

  if (error) {
    throw new Error(`Failed to persist advisory AI review: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'ai_review_created',
    entity_type: 'ai_review',
    entity_id: aiReview.property_id,
    metadata: { confidence: aiReview.confidence },
  });

  return true;
}

// ----------------------------------------------------------------------
// 9. REPORTS
// ----------------------------------------------------------------------

export async function saveReportRecordToSupabase(
  report: Partial<ReportRecord>,
  orgId: string
): Promise<ReportRecord> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) {
    throw new Error('Supabase client not connected. Saving report dossier requires active database connection.');
  }

  const { data: userData } = await client.auth.getUser();
  const userId = userData?.user?.id || null;

  const { data, error } = await client
    .from('reports')
    .insert({
      organization_id: orgId,
      property_id: report.property_id || null,
      created_by: userId,
      report_type: report.report_type || 'PROPERTY_INTELLIGENCE_DOSSIER',
      title: report.title || 'Municipal Spatial Assessment Dossier',
      status: report.status || 'GENERATED',
      storage_path: report.storage_path || null,
      summary: report.summary || {},
    })
    .select()
    .single();

  if (error) {
    throw new Error(`Failed to persist report record: ${error.message}`);
  }

  await logSupabaseAudit({
    organization_id: orgId,
    action: 'report_created',
    entity_type: 'report',
    entity_id: data.id,
    metadata: { title: data.title, report_type: data.report_type, status: data.status },
  });

  return data as ReportRecord;
}

// ----------------------------------------------------------------------
// 10. AUDIT LOGS
// ----------------------------------------------------------------------

export async function logSupabaseAudit(audit: Partial<AuditLogRecord>): Promise<void> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured) return;

  try {
    const { data: userData } = await client.auth.getUser();
    const user = userData?.user;

    await client
      .from('audit_logs')
      .insert({
        organization_id: audit.organization_id || null,
        user_id: user?.id || null,
        user_email: user?.email || null,
        action: audit.action || 'system_event',
        entity_type: audit.entity_type || 'system',
        entity_id: audit.entity_id || null,
        metadata: audit.metadata || {},
      });
  } catch (err) {
    // Non-blocking for UI
  }
}

export async function fetchSupabaseAuditLogs(orgId: string, limit = 50): Promise<AuditLogRecord[]> {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured || !orgId) return [];

  try {
    const { data, error } = await client
      .from('audit_logs')
      .select('*')
      .eq('organization_id', orgId)
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error) {
      if (isTableMissingError(error)) return [];
      throw new Error(`Failed to fetch audit logs: ${error.message}`);
    }

    return (data as AuditLogRecord[]) || [];
  } catch (err) {
    if (isTableMissingError(err)) return [];
    console.error('fetchSupabaseAuditLogs error:', err);
    throw err;
  }
}

// ----------------------------------------------------------------------
// 11. REALTIME SUBSCRIPTIONS
// ----------------------------------------------------------------------

export function subscribeToVerificationTasks(
  orgId: string,
  onTaskChanged: (payload: any) => void
) {
  const client = getSupabaseClient();
  if (!client || !isSupabaseConfigured || !orgId) return { unsubscribe: () => {} };

  try {
    const channel = client
      .channel(`org-tasks-${orgId}`)
      .on(
        'postgres_changes',
        {
          event: '*',
          schema: 'public',
          table: 'verification_tasks',
          filter: `organization_id=eq.${orgId}`,
        },
        (payload) => {
          onTaskChanged(payload);
        }
      )
      .subscribe((status) => {
        if (status === 'CHANNEL_ERROR') {
          console.warn(`[Realtime Channel] Error subscribing to tasks for org ${orgId}`);
        }
      });

    return {
      unsubscribe: () => {
        try {
          client.removeChannel(channel);
        } catch (e) {}
      },
    };
  } catch (e) {
    return { unsubscribe: () => {} };
  }
}
