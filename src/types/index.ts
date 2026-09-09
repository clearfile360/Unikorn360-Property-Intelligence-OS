export type Role = 'SUPER_ADMIN' | 'ORG_ADMIN' | 'ANALYST' | 'FIELD_OFFICER' | 'VIEWER' | 'PENDING' | 'owner' | 'admin' | 'supervisor';

export interface User {
  id: string;
  email: string;
  name: string;
  full_name?: string;
  role: Role;
  organizationId: string | null;
  hasPendingOrgAccess?: boolean;
  avatarUrl?: string;
  avatar_url?: string;
}

export interface Organization {
  id: string;
  name: string;
  slug?: string;
  code?: string;
  organization_type?: 'municipality' | 'corporation' | 'panchayat' | 'government_department' | 'enterprise' | 'pilot' | 'other';
  state: string;
  districtCodes?: string[];
  district_codes?: string[];
  status?: 'active' | 'suspended' | 'pilot_active' | 'archived';
  settings?: Record<string, any>;
  created_at?: string;
  updated_at?: string;
}

export interface OrganizationMember {
  id: string;
  organization_id: string;
  user_id: string;
  role: 'owner' | 'admin' | 'supervisor' | 'analyst' | 'field_officer' | 'viewer';
  status: 'active' | 'invited' | 'suspended';
  created_at?: string;
  updated_at?: string;
  profile?: {
    full_name: string;
    email: string;
    avatar_url?: string;
  };
}

export interface PropertyGISContextRecord {
  id?: string;
  organization_id: string;
  property_id: string;
  district: string;
  taluk: string;
  village: string;
  boundary_status: string;
  gis_attributes: Record<string, any>;
  buffer_analysis: Record<string, any>;
  nearest_features: Array<any>;
  raw_response?: Record<string, any>;
  last_checked_at: string;
  created_at?: string;
}

export interface PropertyReviewRecord {
  id: string;
  organization_id: string;
  property_id: string;
  reviewer_id?: string;
  review_type: string;
  status: 'PENDING' | 'APPROVED' | 'REJECTED' | 'FLAGGED_FOR_INSPECTION';
  notes?: string;
  decision_factors?: string[];
  created_at: string;
  updated_at?: string;
}

export interface TaskEvidenceRecord {
  id: string;
  organization_id: string;
  task_id: string;
  property_id: string;
  uploaded_by?: string;
  evidence_type: 'PHOTO' | 'DOCUMENT' | 'FIELD_NOTE' | 'GPS_READING' | 'MEASUREMENT';
  storage_path?: string;
  notes?: string;
  latitude?: number;
  longitude?: number;
  accuracy_meters?: number;
  captured_at: string;
  created_at?: string;
}

export interface AIReviewRecord {
  id: string;
  organization_id: string;
  property_id: string;
  created_by?: string;
  input_context: Record<string, any>;
  result: Record<string, any>;
  confidence: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  disclaimer?: string;
  created_at: string;
}

export interface ReportRecord {
  id: string;
  organization_id: string;
  property_id?: string;
  created_by?: string;
  report_type: string;
  title: string;
  status: 'PENDING' | 'GENERATING' | 'GENERATED' | 'FAILED';
  storage_path?: string;
  summary: Record<string, any>;
  created_at: string;
}

export interface AuditLogRecord {
  id: string;
  organization_id: string;
  user_id?: string;
  user_email?: string;
  action: string;
  entity_type: string;
  entity_id?: string;
  metadata: Record<string, any>;
  created_at: string;
}

export type PropertyType = 'RESIDENTIAL' | 'COMMERCIAL' | 'INDUSTRIAL' | 'AGRICULTURAL' | 'INSTITUTIONAL' | 'VACANT_LAND' | 'MIXED_USE';
export type UsageType = 'RESIDENTIAL_OWNED' | 'RESIDENTIAL_RENTAL' | 'RETAIL_SHOP' | 'OFFICE_COMPLEX' | 'WAREHOUSE' | 'MANUFACTURING' | 'HOSPITALITY' | 'VACANT';

export type VerificationStatus = 'PENDING' | 'ASSIGNED' | 'IN_PROGRESS' | 'VERIFIED' | 'REJECTED' | 'REQUIRES_REVIEW' | 'CLOSED';
export type MatchStatus = 'MATCHED' | 'PROBABLE_MATCH' | 'POSSIBLE_MATCH' | 'UNMATCHED' | 'DUPLICATE_CANDIDATE';
export type DataSourceType = 'TNGIS_API' | 'IMPORTED_MUNICIPAL_RECORD' | 'USER_ENTERED' | 'AI_DERIVED' | 'FIELD_VERIFIED' | 'DEMO_SYNTHETIC';

export interface Property {
  id: string; // Database ID
  unikorn_property_id: string; // UK360 permanent ID e.g., UK360-TN-CHN-MYL-W12-0004821
  assessment_number: string;
  door_number: string;
  survey_number: string;
  owner_name: string;
  occupier_name?: string;
  address: string;
  district_code: string;
  district_name: string;
  taluk_code: string;
  taluk_name: string;
  village_code: string;
  village_name: string;
  latitude: number;
  longitude: number;
  property_type: PropertyType;
  usage_type: UsageType;
  built_up_area_sqft: number;
  plot_area_sqft: number;
  floors: number;
  tax_assessment_annual: number;
  tax_amount_current: number;
  source: DataSourceType;
  source_record_id?: string;
  data_confidence: number; // 0 - 100
  record_match_score: number; // 0 - 100
  intelligence_score: number; // 0 - 100 Priority/Risk score
  verification_status: VerificationStatus;
  anomalies: PropertyAnomaly[];
  created_at: string;
  updated_at: string;
  organization_id: string;
}

export type AnomalyType = 
  | 'AREA_MISMATCH' 
  | 'RECORD_MISMATCH' 
  | 'ADMINISTRATIVE_MISMATCH' 
  | 'DUPLICATE_CANDIDATE' 
  | 'USAGE_DATA_QUALITY_ISSUE' 
  | 'BOUNDARY_ISSUE' 
  | 'SPATIAL_CONTEXT_ALERT';

export type AnomalySeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export interface PropertyAnomaly {
  id: string;
  type: AnomalyType;
  severity: AnomalySeverity;
  title: string;
  description: string;
  confidence: number;
  detected_at: string;
  status: 'ACTIVE' | 'ACKNOWLEDGED' | 'RESOLVED' | 'DISMISSED';
  contributing_points: number;
  rule_reference?: string;
}

export interface PropertySpatialSnapshot {
  id: string;
  property_id: string;
  timestamp: string;
  api_called: string;
  parameters: Record<string, any>;
  response: Record<string, any>;
  normalized_result: {
    gis_attributes?: Record<string, any>;
    surroundings_count?: number;
    nearest_features?: Array<{
      name: string;
      distance_meters: number;
      layer_id: string;
      object_id: string;
      lat?: number;
      lon?: number;
    }>;
    boundary_status?: 'INSIDE' | 'NOT_INSIDE' | 'UNABLE_TO_VERIFY';
  };
  source: DataSourceType;
  status: 'SUCCESS' | 'ERROR' | 'TIMEOUT' | 'DEMO_DATA';
}

export interface PropertyRecord {
  id: string;
  assessment_number: string;
  door_number: string;
  survey_number: string;
  owner_name: string;
  address: string;
  district_name: string;
  taluk_name: string;
  village_name: string;
  latitude?: number;
  longitude?: number;
  built_up_area_sqft?: number;
  usage_type?: string;
  tax_amount?: number;
  import_batch_id: string;
  matched_property_id?: string;
  match_status: MatchStatus;
  match_score?: number;
  match_factors?: string[];
  conflict_factors?: string[];
  created_at: string;
}

export interface DocumentEvidence {
  id: string;
  property_id?: string;
  file_name: string;
  file_type: string;
  file_size_kb: number;
  upload_timestamp: string;
  extracted_data: {
    assessment_number?: { value: string; confidence: number };
    door_number?: { value: string; confidence: number };
    survey_number?: { value: string; confidence: number };
    owner_name?: { value: string; confidence: number };
    address?: { value: string; confidence: number };
    area_sqft?: { value: number; confidence: number };
    usage_type?: { value: string; confidence: number };
    tax_amount?: { value: number; confidence: number };
    document_date?: { value: string; confidence: number };
  };
  ocr_status: 'PENDING' | 'PROCESSED' | 'FAILED';
  source_page?: number;
}

export interface VerificationTask {
  id: string;
  task_number: string;
  property_id: string;
  property_address: string;
  assigned_to_user_id?: string;
  assigned_to_name?: string;
  due_date: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT';
  status: VerificationStatus;
  notes?: string;
  field_observations?: {
    actual_usage?: string;
    actual_floors?: number;
    actual_condition?: 'GOOD' | 'FAIR' | 'POOR' | 'UNDER_CONSTRUCTION' | 'DEMOLISHED';
    gps_latitude?: number;
    gps_longitude?: number;
    gps_accuracy_meters?: number;
    officer_remarks?: string;
    photos?: string[];
    confirmed_anomalies?: string[];
    rejected_anomalies?: string[];
  };
  created_at: string;
  updated_at: string;
}

export type BasemapType = 'SATELLITE' | 'STREET' | 'TERRAIN' | 'DARK_CANVAS';

export interface BasemapProviderConfig {
  id: BasemapType | string;
  name: string;
  type: 'tile' | 'wms' | 'wmts';
  url: string;
  attribution: string;
  maxZoom: number;
  subdomains?: string | string[];
  description?: string;
  isDefault?: boolean;
  thumbnailUrl?: string;
}

export interface GISLayerConfig {
  layer_id: string;
  layer_name: string;
  category: 'ADMINISTRATIVE' | 'INFRASTRUCTURE' | 'ENVIRONMENTAL' | 'ZONING' | 'REVENUE' | 'UTILITIES';
  description: string;
  source?: string;
  last_updated?: string;
  status?: 'ACTIVE' | 'EXPERIMENTAL' | 'STANDBY';
  opacity?: number;
  enabled: boolean;
  visible?: boolean;
  supports_point_attributes: boolean;
  supports_buffer_analysis: boolean;
  supports_nearest_feature: boolean;
  supports_boundary_check: boolean;
  default_attribute_col?: string;
  tile_url?: string;
}

export interface TNGISConfig {
  generic_api_base_url: string;
  inside_boundary_base_url: string;
  app_name: string;
  mode: 'LIVE' | 'DEMO';
  timeout_ms: number;
  retry_count: number;
  rate_limit_per_minute: number;
}

export interface AuditEvent {
  id: string;
  timestamp: string;
  user_id: string;
  user_email: string;
  property_id?: string;
  api_endpoint?: string;
  action: string;
  parameters?: Record<string, any>;
  response_status: number;
  latency_ms: number;
  result_summary: string;
  error_message?: string;
}

export interface PriorityScoreBreakdown {
  total_score: number;
  factors: Array<{
    name: string;
    points: number;
    description: string;
    severity: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  }>;
}

export interface GroundTruthScenario {
  id: string;
  name: string;
  description: string;
  total_properties: number;
  known_mismatches: number;
  duplicate_candidates: number;
  unmatched_records: number;
  admin_conflicts: number;
  normal_properties: number;
  metrics: {
    precision: number;
    recall: number;
    f1_score: number;
    accuracy: number;
    false_positives: number;
    false_negatives: number;
  };
}
