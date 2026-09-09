-- ==============================================================================
-- UNIKORN360 GEOPROPERTY SAAS - CORE POSTGRESQL SCHEMA & MULTI-TENANCY MIGRATION
-- Migration: 20260908000001_geoproperty_core_schema.sql
-- ==============================================================================

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. ORGANIZATIONS TABLE
CREATE TABLE IF NOT EXISTS public.organizations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    slug TEXT NOT NULL UNIQUE,
    organization_type TEXT NOT NULL DEFAULT 'municipality' CHECK (
        organization_type IN ('municipality', 'corporation', 'panchayat', 'government_department', 'enterprise', 'pilot', 'other')
    ),
    state TEXT NOT NULL DEFAULT 'Tamil Nadu',
    district_codes TEXT[] NOT NULL DEFAULT ARRAY[]::TEXT[],
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'suspended', 'pilot_active', 'archived')),
    settings JSONB NOT NULL DEFAULT '{}'::JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- Index on organization slug & status
CREATE INDEX IF NOT EXISTS idx_organizations_slug ON public.organizations(slug);
CREATE INDEX IF NOT EXISTS idx_organizations_status ON public.organizations(status);

-- 2. PROFILES TABLE (Linked to auth.users)
CREATE TABLE IF NOT EXISTS public.profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    full_name TEXT NOT NULL DEFAULT '',
    email TEXT NOT NULL UNIQUE,
    avatar_url TEXT,
    phone TEXT,
    title TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_profiles_email ON public.profiles(email);

-- 3. ORGANIZATION MEMBERS TABLE (Multi-tenant membership with RBAC)
CREATE TABLE IF NOT EXISTS public.organization_members (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
    role TEXT NOT NULL CHECK (
        role IN ('owner', 'admin', 'supervisor', 'analyst', 'field_officer', 'viewer')
    ),
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'invited', 'suspended')),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(organization_id, user_id)
);

CREATE INDEX IF NOT EXISTS idx_org_members_user ON public.organization_members(user_id);
CREATE INDEX IF NOT EXISTS idx_org_members_org ON public.organization_members(organization_id);

-- 4. PROPERTIES TABLE
CREATE TABLE IF NOT EXISTS public.properties (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    unikorn_property_id TEXT NOT NULL,
    assessment_number TEXT NOT NULL,
    door_number TEXT NOT NULL DEFAULT '',
    survey_number TEXT NOT NULL DEFAULT '',
    owner_name TEXT NOT NULL,
    occupier_name TEXT,
    address TEXT NOT NULL,
    district_code TEXT NOT NULL DEFAULT '571',
    district_name TEXT NOT NULL DEFAULT 'Chennai',
    taluk_code TEXT NOT NULL DEFAULT '5543',
    taluk_name TEXT NOT NULL DEFAULT 'Mylapore',
    village_code TEXT NOT NULL DEFAULT 'V01',
    village_name TEXT NOT NULL DEFAULT 'Mylapore Town Ward 12',
    latitude DOUBLE PRECISION NOT NULL,
    longitude DOUBLE PRECISION NOT NULL,
    property_type TEXT NOT NULL DEFAULT 'COMMERCIAL',
    usage_type TEXT NOT NULL DEFAULT 'RETAIL_SHOP',
    built_up_area_sqft DOUBLE PRECISION NOT NULL DEFAULT 0,
    plot_area_sqft DOUBLE PRECISION NOT NULL DEFAULT 0,
    floors INT NOT NULL DEFAULT 1,
    tax_assessment_annual DOUBLE PRECISION NOT NULL DEFAULT 0,
    tax_amount_current DOUBLE PRECISION NOT NULL DEFAULT 0,
    source TEXT NOT NULL DEFAULT 'IMPORTED_MUNICIPAL_RECORD',
    source_record_id TEXT,
    data_confidence INT NOT NULL DEFAULT 85,
    record_match_score INT NOT NULL DEFAULT 80,
    intelligence_score INT NOT NULL DEFAULT 40,
    verification_status TEXT NOT NULL DEFAULT 'PENDING' CHECK (
        verification_status IN ('PENDING', 'ASSIGNED', 'IN_PROGRESS', 'VERIFIED', 'REJECTED', 'REQUIRES_REVIEW', 'CLOSED')
    ),
    anomalies JSONB NOT NULL DEFAULT '[]'::JSONB,
    metadata JSONB NOT NULL DEFAULT '{}'::JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(organization_id, assessment_number)
);

CREATE INDEX IF NOT EXISTS idx_properties_org_id ON public.properties(organization_id);
CREATE INDEX IF NOT EXISTS idx_properties_asmt_no ON public.properties(assessment_number);
CREATE INDEX IF NOT EXISTS idx_properties_status ON public.properties(verification_status);
CREATE INDEX IF NOT EXISTS idx_properties_geo ON public.properties(latitude, longitude);

-- 5. PROPERTY GIS CONTEXT TABLE (Normalized TNGIS and Spatial Analytics)
CREATE TABLE IF NOT EXISTS public.property_gis_context (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    district TEXT NOT NULL,
    taluk TEXT NOT NULL,
    village TEXT NOT NULL,
    boundary_status TEXT NOT NULL DEFAULT 'INSIDE',
    gis_attributes JSONB NOT NULL DEFAULT '{}'::JSONB,
    buffer_analysis JSONB NOT NULL DEFAULT '{}'::JSONB,
    nearest_features JSONB NOT NULL DEFAULT '[]'::JSONB,
    raw_response JSONB NOT NULL DEFAULT '{}'::JSONB,
    last_checked_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(property_id)
);

CREATE INDEX IF NOT EXISTS idx_property_gis_org ON public.property_gis_context(organization_id);
CREATE INDEX IF NOT EXISTS idx_property_gis_prop ON public.property_gis_context(property_id);

-- 6. PROPERTY DOCUMENTS TABLE
CREATE TABLE IF NOT EXISTS public.property_documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    property_id UUID REFERENCES public.properties(id) ON DELETE SET NULL,
    file_name TEXT NOT NULL,
    file_type TEXT NOT NULL DEFAULT 'application/pdf',
    file_size_kb INT NOT NULL DEFAULT 0,
    storage_path TEXT,
    document_type TEXT NOT NULL DEFAULT 'TAX_DEMAND_NOTICE',
    ocr_status TEXT NOT NULL DEFAULT 'PENDING' CHECK (
        ocr_status IN ('PENDING', 'PROCESSED', 'FAILED', 'REVIEW_REQUIRED')
    ),
    extracted_data JSONB NOT NULL DEFAULT '{}'::JSONB,
    uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_property_docs_org ON public.property_documents(organization_id);
CREATE INDEX IF NOT EXISTS idx_property_docs_prop ON public.property_documents(property_id);

-- 7. PROPERTY REVIEWS TABLE (Human Reconciliation & Decision History)
CREATE TABLE IF NOT EXISTS public.property_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    reviewer_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    review_type TEXT NOT NULL DEFAULT 'MANUAL_RECONCILIATION',
    status TEXT NOT NULL DEFAULT 'PENDING' CHECK (
        status IN ('PENDING', 'APPROVED', 'REJECTED', 'FLAGGED_FOR_INSPECTION')
    ),
    notes TEXT,
    decision_factors JSONB NOT NULL DEFAULT '[]'::JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_property_reviews_org ON public.property_reviews(organization_id);
CREATE INDEX IF NOT EXISTS idx_property_reviews_prop ON public.property_reviews(property_id);

-- 8. VERIFICATION TASKS TABLE
CREATE TABLE IF NOT EXISTS public.verification_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    task_number TEXT NOT NULL,
    assigned_to UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    priority TEXT NOT NULL DEFAULT 'MEDIUM' CHECK (priority IN ('LOW', 'MEDIUM', 'HIGH', 'URGENT')),
    status TEXT NOT NULL DEFAULT 'ASSIGNED' CHECK (
        status IN ('PENDING', 'ASSIGNED', 'IN_PROGRESS', 'VERIFIED', 'REJECTED', 'REQUIRES_REVIEW', 'CLOSED', 'CANCELLED')
    ),
    due_date DATE,
    notes TEXT,
    field_observations JSONB NOT NULL DEFAULT '{}'::JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_tasks_org ON public.verification_tasks(organization_id);
CREATE INDEX IF NOT EXISTS idx_tasks_prop ON public.verification_tasks(property_id);
CREATE INDEX IF NOT EXISTS idx_tasks_assigned_to ON public.verification_tasks(assigned_to);
CREATE INDEX IF NOT EXISTS idx_tasks_status ON public.verification_tasks(status);

-- 9. TASK EVIDENCE TABLE (Field Photos, GPS Readings, Inspection Documents)
CREATE TABLE IF NOT EXISTS public.task_evidence (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    task_id UUID NOT NULL REFERENCES public.verification_tasks(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    uploaded_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    evidence_type TEXT NOT NULL CHECK (
        evidence_type IN ('PHOTO', 'DOCUMENT', 'FIELD_NOTE', 'GPS_READING', 'MEASUREMENT')
    ),
    storage_path TEXT,
    notes TEXT,
    latitude DOUBLE PRECISION,
    longitude DOUBLE PRECISION,
    accuracy_meters DOUBLE PRECISION,
    captured_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_task_evidence_org ON public.task_evidence(organization_id);
CREATE INDEX IF NOT EXISTS idx_task_evidence_task ON public.task_evidence(task_id);

-- 10. AI REVIEWS TABLE (Advisory AI Assessments)
CREATE TABLE IF NOT EXISTS public.ai_reviews (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    property_id UUID NOT NULL REFERENCES public.properties(id) ON DELETE CASCADE,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    input_context JSONB NOT NULL DEFAULT '{}'::JSONB,
    result JSONB NOT NULL DEFAULT '{}'::JSONB,
    confidence INT NOT NULL DEFAULT 85,
    status TEXT NOT NULL DEFAULT 'COMPLETED' CHECK (status IN ('PENDING', 'COMPLETED', 'FAILED')),
    disclaimer TEXT NOT NULL DEFAULT 'AI output is advisory only and must not be used as the sole statutory basis for tax assessment decisions.',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_ai_reviews_org ON public.ai_reviews(organization_id);
CREATE INDEX IF NOT EXISTS idx_ai_reviews_prop ON public.ai_reviews(property_id);

-- 11. REPORTS TABLE
CREATE TABLE IF NOT EXISTS public.reports (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    property_id UUID REFERENCES public.properties(id) ON DELETE SET NULL,
    created_by UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    report_type TEXT NOT NULL DEFAULT 'PROPERTY_INTELLIGENCE_DOSSIER',
    title TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'GENERATED' CHECK (status IN ('PENDING', 'GENERATING', 'GENERATED', 'FAILED')),
    storage_path TEXT,
    summary JSONB NOT NULL DEFAULT '{}'::JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_reports_org ON public.reports(organization_id);
CREATE INDEX IF NOT EXISTS idx_reports_prop ON public.reports(property_id);

-- 12. AUDIT LOGS TABLE
CREATE TABLE IF NOT EXISTS public.audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    organization_id UUID NOT NULL REFERENCES public.organizations(id) ON DELETE CASCADE,
    user_id UUID REFERENCES public.profiles(id) ON DELETE SET NULL,
    user_email TEXT,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT,
    metadata JSONB NOT NULL DEFAULT '{}'::JSONB,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_audit_logs_org ON public.audit_logs(organization_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_user ON public.audit_logs(user_id);
CREATE INDEX IF NOT EXISTS idx_audit_logs_created ON public.audit_logs(created_at DESC);

-- ==============================================================================
-- RLS SECURITY FUNCTIONS
-- ==============================================================================

-- Check if current authenticated user belongs to an organization
CREATE OR REPLACE FUNCTION public.is_org_member(org_id UUID)
RETURNS BOOLEAN AS $$
BEGIN
    RETURN EXISTS (
        SELECT 1 
        FROM public.organization_members
        WHERE organization_id = org_id
          AND user_id = auth.uid()
          AND status = 'active'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Get user's role in a specific organization
CREATE OR REPLACE FUNCTION public.get_user_org_role(org_id UUID)
RETURNS TEXT AS $$
DECLARE
    user_role TEXT;
BEGIN
    SELECT role INTO user_role
    FROM public.organization_members
    WHERE organization_id = org_id
      AND user_id = auth.uid()
      AND status = 'active'
    LIMIT 1;

    RETURN user_role;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Check if user has one of the allowed roles in the organization
CREATE OR REPLACE FUNCTION public.has_org_permission(org_id UUID, allowed_roles TEXT[])
RETURNS BOOLEAN AS $$
DECLARE
    user_role TEXT;
BEGIN
    user_role := public.get_user_org_role(org_id);
    IF user_role IS NULL THEN
        RETURN FALSE;
    END IF;
    RETURN user_role = ANY(allowed_roles);
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Auto create profile on user signup (WITHOUT automatic assignment to any organization)
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS TRIGGER AS $$
DECLARE
    user_name TEXT;
BEGIN
    user_name := COALESCE(
        NEW.raw_user_meta_data->>'full_name',
        NEW.raw_user_meta_data->>'name',
        split_part(NEW.email, '@', 1)
    );

    -- Insert or update profile ONLY. New users must await explicit organization invitation or assignment.
    INSERT INTO public.profiles (id, full_name, email, avatar_url, created_at, updated_at)
    VALUES (
        NEW.id,
        user_name,
        NEW.email,
        NEW.raw_user_meta_data->>'avatar_url',
        NOW(),
        NOW()
    )
    ON CONFLICT (id) DO UPDATE SET
        full_name = EXCLUDED.full_name,
        avatar_url = EXCLUDED.avatar_url,
        updated_at = NOW();

    RETURN NEW;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- Trigger on auth.users for profile creation
DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
    AFTER INSERT ON auth.users
    FOR EACH ROW EXECUTE FUNCTION public.handle_new_user();

-- ==============================================================================
-- ENABLE ROW LEVEL SECURITY (RLS) ON ALL TABLES
-- ==============================================================================

ALTER TABLE public.organizations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.organization_members ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.properties ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_gis_context ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_documents ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.property_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.verification_tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.task_evidence ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_reviews ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.reports ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.audit_logs ENABLE ROW LEVEL SECURITY;

-- ------------------------------------------------------------------------------
-- POLICIES: ORGANIZATIONS
-- ------------------------------------------------------------------------------
CREATE POLICY "org_select_policy" ON public.organizations
    FOR SELECT TO authenticated
    USING (public.is_org_member(id));

CREATE POLICY "org_insert_policy" ON public.organizations
    FOR INSERT TO authenticated
    WITH CHECK (auth.uid() IS NOT NULL);

CREATE POLICY "org_update_policy" ON public.organizations
    FOR UPDATE TO authenticated
    USING (public.has_org_permission(id, ARRAY['owner', 'admin']));

-- ------------------------------------------------------------------------------
-- POLICIES: PROFILES (Strict Privacy: view own profile or org colleagues only)
-- ------------------------------------------------------------------------------
CREATE POLICY "profiles_select_policy" ON public.profiles
    FOR SELECT TO authenticated
    USING (
        id = auth.uid() OR 
        id IN (
            SELECT user_id FROM public.organization_members 
            WHERE organization_id IN (
                SELECT organization_id FROM public.organization_members WHERE user_id = auth.uid()
            )
        )
    );

CREATE POLICY "profiles_update_policy" ON public.profiles
    FOR UPDATE TO authenticated
    USING (id = auth.uid());

-- ------------------------------------------------------------------------------
-- POLICIES: ORGANIZATION MEMBERS
-- ------------------------------------------------------------------------------
CREATE POLICY "org_members_select_policy" ON public.organization_members
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id) OR user_id = auth.uid());

CREATE POLICY "org_members_insert_policy" ON public.organization_members
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin']));

CREATE POLICY "org_members_update_policy" ON public.organization_members
    FOR UPDATE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin']));

CREATE POLICY "org_members_delete_policy" ON public.organization_members
    FOR DELETE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin']));

-- ------------------------------------------------------------------------------
-- POLICIES: PROPERTIES
-- ------------------------------------------------------------------------------
CREATE POLICY "properties_select_policy" ON public.properties
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id));

CREATE POLICY "properties_insert_policy" ON public.properties
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

CREATE POLICY "properties_update_policy" ON public.properties
    FOR UPDATE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst', 'field_officer']));

CREATE POLICY "properties_delete_policy" ON public.properties
    FOR DELETE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin']));

-- ------------------------------------------------------------------------------
-- POLICIES: PROPERTY GIS CONTEXT
-- ------------------------------------------------------------------------------
CREATE POLICY "gis_context_select_policy" ON public.property_gis_context
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id));

CREATE POLICY "gis_context_insert_policy" ON public.property_gis_context
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

CREATE POLICY "gis_context_update_policy" ON public.property_gis_context
    FOR UPDATE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

-- ------------------------------------------------------------------------------
-- POLICIES: PROPERTY DOCUMENTS
-- ------------------------------------------------------------------------------
CREATE POLICY "docs_select_policy" ON public.property_documents
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id));

CREATE POLICY "docs_insert_policy" ON public.property_documents
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst', 'field_officer']));

CREATE POLICY "docs_update_policy" ON public.property_documents
    FOR UPDATE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

CREATE POLICY "docs_delete_policy" ON public.property_documents
    FOR DELETE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin']));

-- ------------------------------------------------------------------------------
-- POLICIES: PROPERTY REVIEWS
-- ------------------------------------------------------------------------------
CREATE POLICY "reviews_select_policy" ON public.property_reviews
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id));

CREATE POLICY "reviews_insert_policy" ON public.property_reviews
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

CREATE POLICY "reviews_update_policy" ON public.property_reviews
    FOR UPDATE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

-- ------------------------------------------------------------------------------
-- POLICIES: VERIFICATION TASKS
-- ------------------------------------------------------------------------------
CREATE POLICY "tasks_select_policy" ON public.verification_tasks
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id));

CREATE POLICY "tasks_insert_policy" ON public.verification_tasks
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor']));

CREATE POLICY "tasks_update_policy" ON public.verification_tasks
    FOR UPDATE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst', 'field_officer']));

CREATE POLICY "tasks_delete_policy" ON public.verification_tasks
    FOR DELETE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor']));

-- ------------------------------------------------------------------------------
-- POLICIES: TASK EVIDENCE
-- ------------------------------------------------------------------------------
CREATE POLICY "evidence_select_policy" ON public.task_evidence
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id));

CREATE POLICY "evidence_insert_policy" ON public.task_evidence
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'field_officer', 'analyst']));

CREATE POLICY "evidence_update_policy" ON public.task_evidence
    FOR UPDATE TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'field_officer']));

-- ------------------------------------------------------------------------------
-- POLICIES: AI REVIEWS
-- ------------------------------------------------------------------------------
CREATE POLICY "ai_reviews_select_policy" ON public.ai_reviews
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id));

CREATE POLICY "ai_reviews_insert_policy" ON public.ai_reviews
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

-- ------------------------------------------------------------------------------
-- POLICIES: REPORTS
-- ------------------------------------------------------------------------------
CREATE POLICY "reports_select_policy" ON public.reports
    FOR SELECT TO authenticated
    USING (public.is_org_member(organization_id));

CREATE POLICY "reports_insert_policy" ON public.reports
    FOR INSERT TO authenticated
    WITH CHECK (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

-- ------------------------------------------------------------------------------
-- POLICIES: AUDIT LOGS
-- ------------------------------------------------------------------------------
CREATE POLICY "audit_logs_select_policy" ON public.audit_logs
    FOR SELECT TO authenticated
    USING (public.has_org_permission(organization_id, ARRAY['owner', 'admin', 'supervisor', 'analyst']));

CREATE POLICY "audit_logs_insert_policy" ON public.audit_logs
    FOR INSERT TO authenticated
    WITH CHECK (public.is_org_member(organization_id));
