-- ==============================================================================
-- UNIKORN360 GEOPROPERTY SAAS - PRODUCTION HARDENING PHASE 1
-- Migration: 20260908000003_production_hardening.sql
-- ==============================================================================

-- 1. Ensure user trigger does NOT auto-assign new Google users to default org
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

-- 2. Restrict profiles select policy to own profile or same-organization members
DROP POLICY IF EXISTS "profiles_select_policy" ON public.profiles;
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

-- 3. Restrict organization insertion to authenticated users
DROP POLICY IF EXISTS "org_insert_policy" ON public.organizations;
CREATE POLICY "org_insert_policy" ON public.organizations
    FOR INSERT TO authenticated
    WITH CHECK (auth.uid() IS NOT NULL);

-- 4. Additional constraint on properties to ensure unikorn_property_id uniqueness per organization
CREATE UNIQUE INDEX IF NOT EXISTS idx_properties_org_unikorn_id 
    ON public.properties(organization_id, unikorn_property_id);
