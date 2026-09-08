import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Role } from '../types';
import { getSupabaseClient, isSupabaseConfigured, signInWithGoogle, signOutSupabase } from '../services/supabase';
import { Session } from '@supabase/supabase-js';

export interface AuthContextType {
  user: User | null;
  session: Session | null;
  loading: boolean;
  isAuthenticated: boolean;
  isSupabaseConnected: boolean;
  loginWithGoogle: () => Promise<void>;
  logout: () => Promise<void>;
  switchRole?: (role: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const VALID_ROLES: Role[] = ['SUPER_ADMIN', 'ORG_ADMIN', 'ANALYST', 'FIELD_OFFICER', 'VIEWER'];

function mapSupabaseUserToAppUser(supabaseUser: any, roleOverride?: Role): User {
  const metadata = supabaseUser.user_metadata || {};
  const appMetadata = supabaseUser.app_metadata || {};

  // Default to VIEWER for all authenticated Google users unless explicitly configured
  let userRole: Role = 'VIEWER';

  // Priority:
  // 1. profiles table role
  // 2. user metadata role
  // 3. app metadata role
  // 4. Default: VIEWER
  if (roleOverride && VALID_ROLES.includes(roleOverride)) {
    userRole = roleOverride;
  } else if (metadata.role && VALID_ROLES.includes(metadata.role as Role)) {
    userRole = metadata.role as Role;
  } else if (appMetadata.role && VALID_ROLES.includes(appMetadata.role as Role)) {
    userRole = appMetadata.role as Role;
  }

  const fullName = metadata.full_name || metadata.name || supabaseUser.email?.split('@')[0] || 'Authenticated User';
  const avatar = metadata.avatar_url || metadata.picture || undefined;

  return {
    id: supabaseUser.id,
    email: supabaseUser.email || '',
    name: fullName,
    full_name: fullName,
    role: userRole,
    organizationId: metadata.organization_id || metadata.organizationId || 'org-tn-municipal-01',
    avatarUrl: avatar,
    avatar_url: avatar,
  };
}

async function fetchOrMapUser(supabaseUser: any): Promise<User> {
  let roleOverride: Role | undefined = undefined;
  let organizationId = 'org-tn-municipal-01';

  const client = getSupabaseClient();
  if (client) {
    try {
      const { data, error } = await client
        .from('profiles')
        .select('*')
        .eq('id', supabaseUser.id)
        .maybeSingle();

      if (!error && data) {
        if (data.role && VALID_ROLES.includes(data.role as Role)) {
          roleOverride = data.role as Role;
        }
        if (data.organization_id || data.organizationId) {
          organizationId = data.organization_id || data.organizationId;
        }
      }
    } catch (e) {
      console.debug('Profiles lookup skipped or table not present:', e);
    }
  }

  const mapped = mapSupabaseUserToAppUser(supabaseUser, roleOverride);
  if (organizationId) {
    mapped.organizationId = organizationId;
  }
  return mapped;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const isSupabaseConnected = isSupabaseConfigured;

  const isAuthenticated = Boolean(user && session);

  useEffect(() => {
    let isMounted = true;
    const client = getSupabaseClient();

    // Clean up any legacy demo keys
    localStorage.removeItem('unikorn360_demo_session');
    localStorage.removeItem('auth_user');

    const initializeAuth = async () => {
      try {
        if (client) {
          // 1. Check active Supabase session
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

    // 2. Listen to auth state changes strictly via Supabase client
    let authSubscription: { unsubscribe: () => void } | null = null;
    if (client) {
      const { data: { subscription } } = client.auth.onAuthStateChange(async (event, currentSession) => {
        console.log(`[Supabase Auth] onAuthStateChange event: ${event}`);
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

  const switchRole = (role: Role) => {
    if (!user) return;
    setUser(prev => prev ? { ...prev, role } : null);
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
      localStorage.removeItem('unikorn360_demo_session');
      localStorage.removeItem('auth_user');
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
        switchRole,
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
