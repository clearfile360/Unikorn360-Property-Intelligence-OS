import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { User, Role } from '../types';
import { getSupabaseClient, isSupabaseConfigured, signInWithGoogle, signOutSupabase } from '../services/supabase';
import { Session } from '@supabase/supabase-js';
import { isTableMissingError } from '../services/supabaseService';

export interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAuthenticated: boolean;
  isSupabaseConnected: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  refreshAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ROLE_MAP: Record<string, Role> = {
  owner: 'ORG_ADMIN',
  admin: 'ORG_ADMIN',
  supervisor: 'ANALYST',
  analyst: 'ANALYST',
  field_officer: 'FIELD_OFFICER',
  viewer: 'VIEWER',
};

async function fetchOrMapUser(supabaseUser: any): Promise<User> {
  const metadata = supabaseUser.user_metadata || {};
  const fullName = metadata.full_name || metadata.name || supabaseUser.email?.split('@')[0] || 'Authenticated Officer';
  const avatar = metadata.avatar_url || metadata.picture || undefined;

  let assignedRole: Role = 'PENDING';
  let organizationId: string | null = null;
  let hasPendingOrgAccess = true;

  const client = getSupabaseClient();
  if (client && isSupabaseConfigured) {
    try {
      // 1. Ensure profile exists or is updated in profiles table
      try {
        await client
          .from('profiles')
          .upsert({
            id: supabaseUser.id,
            email: supabaseUser.email,
            full_name: fullName,
            avatar_url: avatar,
            updated_at: new Date().toISOString(),
          }, { onConflict: 'id' });
      } catch (profileErr) {
        // Non-blocking if table not ready
      }

      // 2. Authoritative check: Check organization_members for active membership
      const { data: memberData, error: memberError } = await client
        .from('organization_members')
        .select('organization_id, role, status')
        .eq('user_id', supabaseUser.id)
        .eq('status', 'active')
        .limit(1)
        .maybeSingle();

      if (memberError && !isTableMissingError(memberError)) {
        console.warn('[Auth] organization_members query warning:', memberError.message);
      }

      if (memberData && memberData.organization_id) {
        organizationId = memberData.organization_id;
        hasPendingOrgAccess = false;
        assignedRole = ROLE_MAP[memberData.role] || 'ANALYST';
      } else {
        // If table doesn't exist yet (initial setup before migrations), allow default org in dev mode
        if (memberError && isTableMissingError(memberError)) {
          // Schema not initialized yet; allow fallback
          organizationId = 'a0000000-0000-0000-0000-000000000002';
          assignedRole = 'ANALYST';
          hasPendingOrgAccess = false;
        } else {
          // User is authenticated but not assigned to any organization yet
          organizationId = null;
          assignedRole = 'PENDING';
          hasPendingOrgAccess = true;
        }
      }
    } catch (e) {
      console.warn('[Auth] Membership lookup notice:', e);
    }
  }

  return {
    id: supabaseUser.id,
    email: supabaseUser.email || '',
    name: fullName,
    full_name: fullName,
    role: assignedRole,
    organizationId,
    hasPendingOrgAccess,
    avatarUrl: avatar,
    avatar_url: avatar,
  };
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const isSupabaseConnected = isSupabaseConfigured;

  const isAuthenticated = Boolean(user && session);

  const refreshAuth = useCallback(async () => {
    const client = getSupabaseClient();
    if (!client) return;
    try {
      const { data: { session: currentSession } } = await client.auth.getSession();
      if (currentSession?.user) {
        const appUser = await fetchOrMapUser(currentSession.user);
        setUser(appUser);
      }
    } catch (e) {
      console.error('Error refreshing auth:', e);
    }
  }, []);

  useEffect(() => {
    let isMounted = true;
    const client = getSupabaseClient();

    const initializeAuth = async () => {
      try {
        if (client) {
          const { data: { session: existingSession }, error } = await client.auth.getSession();
          if (error) {
            console.error('Supabase getSession error:', error);
          }

          if (existingSession?.user && isMounted) {
            setSession(existingSession);
            const appUser = await fetchOrMapUser(existingSession.user);
            if (isMounted) {
              setUser(appUser);
              setLoading(false);
              return;
            }
          }
        }
      } catch (err) {
        console.error('Session restoration error:', err);
      }

      if (isMounted) {
        setUser(null);
        setSession(null);
        setLoading(false);
      }
    };

    initializeAuth();

    let authSubscription: { unsubscribe: () => void } | null = null;
    if (client) {
      const { data: { subscription } } = client.auth.onAuthStateChange(async (event, currentSession) => {
        if (!isMounted) return;

        if (currentSession?.user && (event === 'SIGNED_IN' || event === 'TOKEN_REFRESHED' || event === 'USER_UPDATED' || event === 'INITIAL_SESSION')) {
          setSession(currentSession);
          const appUser = await fetchOrMapUser(currentSession.user);
          if (isMounted) {
            setUser(appUser);
            setLoading(false);
          }
        } else if (event === 'SIGNED_OUT') {
          if (isMounted) {
            setSession(null);
            setUser(null);
            setLoading(false);
          }
        }
      });
      authSubscription = subscription;
    }

    return () => {
      isMounted = false;
      if (authSubscription) {
        authSubscription.unsubscribe();
      }
    };
  }, []);

  const loginWithGoogleHandler = async () => {
    setLoading(true);
    try {
      if (isSupabaseConfigured) {
        await signInWithGoogle();
      } else {
        throw new Error('Google Sign-In requires active Supabase configuration (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY).');
      }
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const logout = async () => {
    setLoading(true);
    try {
      const client = getSupabaseClient();
      if (client && session) {
        await signOutSupabase();
      }
    } catch (err) {
      console.error('Error during Supabase sign-out:', err);
    } finally {
      setUser(null);
      setSession(null);
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        loading,
        isAuthenticated,
        isSupabaseConnected,
        loginWithGoogle: loginWithGoogleHandler,
        logout,
        refreshAuth,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
