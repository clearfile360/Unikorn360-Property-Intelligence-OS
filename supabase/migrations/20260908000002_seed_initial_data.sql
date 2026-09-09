-- ==============================================================================
-- UNIKORN360 GEOPROPERTY SAAS - SEED INITIAL ORGANIZATIONS MIGRATION
-- Migration: 20260908000002_seed_initial_data.sql
-- ==============================================================================

-- Seed Default Municipal & Corporation Organizations
INSERT INTO public.organizations (id, name, slug, organization_type, state, district_codes, status, settings)
VALUES 
    (
        'a0000000-0000-0000-0000-000000000001'::UUID,
        'Greater Chennai Corporation - Spatial Revenue Wing',
        'greater-chennai-corp',
        'corporation',
        'Tamil Nadu',
        ARRAY['571'],
        'active',
        '{"tax_reconciliation_threshold": 0.15, "gis_buffer_default_meters": 250, "auto_flag_unregistered_parcels": true}'::JSONB
    ),
    (
        'a0000000-0000-0000-0000-000000000002'::UUID,
        'Tamil Nadu Municipal Administration & Water Supply Dept',
        'tamil-nadu-municipal',
        'government_department',
        'Tamil Nadu',
        ARRAY['571', '589', '590', '591', '592'],
        'active',
        '{"pilot_wards": ["638101", "638102"], "strict_audit_mode": true}'::JSONB
    ),
    (
        'a0000000-0000-0000-0000-000000000003'::UUID,
        'Coimbatore City Municipal Corporation - Revenue Zone',
        'coimbatore-city-corp',
        'corporation',
        'Tamil Nadu',
        ARRAY['589'],
        'active',
        '{"gis_layers_enabled": ["tn_cadastral_parcels", "tn_water_bodies_crz", "tn_highways_major_roads"]}'::JSONB
    )
ON CONFLICT (slug) DO UPDATE SET
    name = EXCLUDED.name,
    district_codes = EXCLUDED.district_codes,
    updated_at = NOW();
