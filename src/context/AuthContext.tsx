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
  loginAsDemoRole: (role: Role) => void;
  loginDemoUser: (role: Role) => void;
  logout: () => Promise<void>;
  switchRole: (role: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const DEMO_USERS: Record<Role, User> = {
  SUPER_ADMIN: {
    id: 'demo-super-admin',
    email: 'raj.asusrog@gmail.com',
    name: 'Demo Super Admin',
    full_name: 'Demo Super Admin',
    role: 'SUPER_ADMIN',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  },
  ANALYST: {
    id: 'demo-analyst',
    email: 'senthil.gis@tnega.org',
    name: 'Demo Analyst',
    full_name: 'Demo Analyst',
    role: 'ANALYST',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  },
  FIELD_OFFICER: {
    id: 'demo-field-officer',
    email: 'muthu.field@chennaicorp.gov.in',
    name: 'Demo Field Officer',
    full_name: 'Demo Field Officer',
    role: 'FIELD_OFFICER',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
  },
  VIEWER: {
    id: 'demo-viewer',
    email: 'audit.officer@tn.gov.in',
    name: 'Demo Viewer',
    full_name: 'Demo Viewer',
    role: 'VIEWER',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
  },
  ORG_ADMIN: {
    id: 'demo-org-admin',
    email: 'kavitha.director@chennaicorp.gov.in',
    name: 'Demo Org Admin',
    full_name: 'Demo Org Admin',
    role: 'ORG_ADMIN',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
    avatar_url: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
  },
};

const DEMO_SESSION_KEY = 'unikorn360_demo_session';
const AUTH_USER_KEY = 'unikorn360_auth_user';

function mapSupabaseUserToAppUser(supabaseUser: any, roleOverride?: Role): User {
  const metadata = supabaseUser.user_metadata || {};
  const appMetadata = supabaseUser.app_metadata || {};

  let userRole: Role = 'ANALYST';
  const candidateRole = (roleOverride || metadata.role || appMetadata.role) as Role;
  if (['SUPER_ADMIN', 'ORG_ADMIN', 'ANALYST', 'FIELD_OFFICER', 'VIEWER'].includes(candidateRole)) {
    userRole = candidateRole;
  } else if (supabaseUser.email === 'raj.asusrog@gmail.com') {
    userRole = 'SUPER_ADMIN';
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
        if (data.role && ['SUPER_ADMIN', 'ORG_ADMIN', 'ANALYST', 'FIELD_OFFICER', 'VIEWER'].includes(data.role)) {
          roleOverride = data.role as Role;
        }
        if (data.organization_id || data.organizationId) {
          organizationId = data.organization_id || data.organizationId;
        }
      }
    } catch (e) {
      console.debug('Profiles query skipped or table not present:', e);
    }
  }

  const mapped = mapSupabaseUserToAppUser(supabaseUser, roleOverride);
  if (organizationId) {
    mapped.organizationId = organizationId;
  }
  return mapped;
}

function getInitialDemoUser(): User | null {
  if (typeof window === 'undefined') return null;

  // 1. Check demo session
  const demoSessionStr = localStorage.getItem(DEMO_SESSION_KEY);
  if (demoSessionStr) {
    try {
      const parsed = JSON.parse(demoSessionStr);
      if (parsed?.authenticated && parsed?.user) {
        return {
          ...parsed.user,
          full_name: parsed.user.full_name || parsed.user.name,
          avatar_url: parsed.user.avatar_url || parsed.user.avatarUrl,
        };
      }
    } catch (e) {
      console.warn('Error reading demo session from localStorage', e);
    }
  }

  // 2. Check auth user
  const authUserStr = localStorage.getItem(AUTH_USER_KEY);
  if (authUserStr) {
    try {
      const parsed = JSON.parse(authUserStr);
      if (parsed?.id) {
        return {
          ...parsed,
          full_name: parsed.full_name || parsed.name,
          avatar_url: parsed.avatar_url || parsed.avatarUrl,
        };
      }
    } catch (e) {
      console.warn('Error reading auth user from localStorage', e);
    }
  }

  return null;
}

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const isSupabaseConnected = isSupabaseConfigured;

  const isAuthenticated = Boolean(user);

  useEffect(() => {
    let isMounted = true;
    const client = getSupabaseClient();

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
              localStorage.removeItem(DEMO_SESSION_KEY);
              localStorage.setItem(AUTH_USER_KEY, JSON.stringify(appUser));
              setLoading(false);
              return;
            }
          }
        }
      } catch (err) {
        console.error('Session restoration error:', err);
      }

      // 2. If no active Supabase session, check persisted demo session
      if (isMounted) {
        const demoUser = getInitialDemoUser();
        if (demoUser) {
          setUser(demoUser);
        } else {
          setUser(null);
        }
        setSession(null);
        setLoading(false);
      }
    };

    initializeAuth();

    // 3. Listen to auth state changes if Supabase is configured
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
            localStorage.removeItem(DEMO_SESSION_KEY);
            localStorage.setItem(AUTH_USER_KEY, JSON.stringify(appUser));
            setLoading(false);
          }
        } else if (event === 'SIGNED_OUT') {
          if (isMounted) {
            setSession(null);
            setUser(null);
            localStorage.removeItem(DEMO_SESSION_KEY);
            localStorage.removeItem(AUTH_USER_KEY);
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
        throw new Error('Google Sign-in requires active Supabase credentials (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY). Please select an instant Demo Role below.');
      }
    } catch (error) {
      setLoading(false);
      throw error;
    }
  };

  const loginAsDemoRole = (role: Role) => {
    const target = DEMO_USERS[role] || DEMO_USERS.SUPER_ADMIN;
    setUser(target);
    setSession(null);
    const sessionPayload = {
      authenticated: true,
      role: target.role,
      user: target,
      login_time: new Date().toISOString(),
    };
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sessionPayload));
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(target));
  };

  const loginDemoUser = (role: Role) => {
    loginAsDemoRole(role);
  };

  const switchRole = (role: Role) => {
    const templateUser = DEMO_USERS[role];
    const updated: User = templateUser || {
      ...(user || DEMO_USERS.SUPER_ADMIN),
      role,
      name: `${(user?.name || 'User').split(' (')[0]} (${role})`,
      full_name: `${(user?.name || 'User').split(' (')[0]} (${role})`,
    };
    setUser(updated);
    if (!session) {
      const sessionPayload = {
        authenticated: true,
        role: updated.role,
        user: updated,
        login_time: new Date().toISOString(),
      };
      localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sessionPayload));
    }
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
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
      localStorage.removeItem(DEMO_SESSION_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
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
        loginAsDemoRole,
        loginDemoUser,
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
