import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Role } from '../types';
import { getSupabaseClient, isSupabaseConfigured, signInWithGoogle, signOutSupabase } from '../services/supabase';

export interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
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

function getInitialUser(): User | null {
  // 1. Check demo session in localStorage
  const demoSessionStr = typeof window !== 'undefined' ? localStorage.getItem(DEMO_SESSION_KEY) : null;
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

  // 2. Check legacy auth user in localStorage
  const authUserStr = typeof window !== 'undefined' ? localStorage.getItem(AUTH_USER_KEY) : null;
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
  const [user, setUser] = useState<User | null>(() => getInitialUser());
  const [loading, setLoading] = useState(false);
  const isSupabase = isSupabaseConfigured;

  const isAuthenticated = Boolean(user);

  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) return;

    client.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const u: User = {
          id: session.user.id,
          email: session.user.email || 'user@supabase.io',
          name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Authenticated User',
          full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Authenticated User',
          role: 'SUPER_ADMIN',
          organizationId: 'org-tn-municipal-01',
          avatarUrl: session.user.user_metadata?.avatar_url,
          avatar_url: session.user.user_metadata?.avatar_url,
        };
        setUser(u);
        const sessionPayload = {
          authenticated: true,
          role: u.role,
          user: u,
        };
        localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sessionPayload));
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(u));
      }
    });

    const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const u: User = {
          id: session.user.id,
          email: session.user.email || 'user@supabase.io',
          name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Authenticated User',
          full_name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Authenticated User',
          role: 'SUPER_ADMIN',
          organizationId: 'org-tn-municipal-01',
          avatarUrl: session.user.user_metadata?.avatar_url,
          avatar_url: session.user.user_metadata?.avatar_url,
        };
        setUser(u);
        const sessionPayload = {
          authenticated: true,
          role: u.role,
          user: u,
        };
        localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sessionPayload));
        localStorage.setItem(AUTH_USER_KEY, JSON.stringify(u));
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  const loginWithGoogleHandler = async () => {
    setLoading(true);
    try {
      if (isSupabaseConfigured) {
        await signInWithGoogle();
      } else {
        throw new Error('Google OAuth requires active Supabase credentials (VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY). Please select one of the instant Demo Roles below.');
      }
    } finally {
      setLoading(false);
    }
  };

  const loginAsDemoRole = (role: Role) => {
    const target = DEMO_USERS[role] || DEMO_USERS.SUPER_ADMIN;
    setUser(target);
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
      name: `${(user?.name || 'Demo User').split(' (')[0]} (${role})`,
      full_name: `${(user?.name || 'Demo User').split(' (')[0]} (${role})`,
    };
    setUser(updated);
    const sessionPayload = {
      authenticated: true,
      role: updated.role,
      user: updated,
      login_time: new Date().toISOString(),
    };
    localStorage.setItem(DEMO_SESSION_KEY, JSON.stringify(sessionPayload));
    localStorage.setItem(AUTH_USER_KEY, JSON.stringify(updated));
  };

  const logout = async () => {
    setLoading(true);
    try {
      if (isSupabaseConfigured) {
        await signOutSupabase();
      }
      setUser(null);
      localStorage.removeItem(DEMO_SESSION_KEY);
      localStorage.removeItem(AUTH_USER_KEY);
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        isSupabaseConnected: isSupabase,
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
