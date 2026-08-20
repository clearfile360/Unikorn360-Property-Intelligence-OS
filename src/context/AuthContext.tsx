import React, { createContext, useContext, useEffect, useState } from 'react';
import { User, Role } from '../types';
import { getSupabaseClient, isSupabaseConfigured, signInWithGoogle, signOutSupabase } from '../services/supabase';

interface AuthContextType {
  user: User | null;
  loading: boolean;
  isSupabaseConnected: boolean;
  loginWithGoogle: () => Promise<void>;
  loginAsDemoRole: (role: Role) => void;
  logout: () => Promise<void>;
  switchRole: (role: Role) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const DEMO_USERS: Record<Role, User> = {
  SUPER_ADMIN: {
    id: 'usr-superadmin-01',
    email: 'raj.asusrog@gmail.com',
    name: 'Raj Sekhar (Super Admin)',
    role: 'SUPER_ADMIN',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
  },
  ORG_ADMIN: {
    id: 'usr-orgadmin-02',
    email: 'kavitha.director@chennaicorp.gov.in',
    name: 'Kavitha R. (Director of Revenue)',
    role: 'ORG_ADMIN',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&auto=format&fit=crop&q=80',
  },
  ANALYST: {
    id: 'usr-analyst-03',
    email: 'senthil.gis@tnega.org',
    name: 'Senthil Kumar (Sr. GIS Specialist)',
    role: 'ANALYST',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
  },
  FIELD_OFFICER: {
    id: 'usr-field-04',
    email: 'muthu.field@chennaicorp.gov.in',
    name: 'Muthuvel P. (Zone 5 Field Surveyor)',
    role: 'FIELD_OFFICER',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=80',
  },
  VIEWER: {
    id: 'usr-viewer-05',
    email: 'audit.officer@tn.gov.in',
    name: 'Ananya S. (State Auditor)',
    role: 'VIEWER',
    organizationId: 'org-tn-municipal-01',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&auto=format&fit=crop&q=80',
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('unikorn360_auth_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return DEMO_USERS.SUPER_ADMIN;
      }
    }
    return DEMO_USERS.SUPER_ADMIN;
  });
  
  const [loading, setLoading] = useState(false);
  const isSupabase = isSupabaseConfigured;

  useEffect(() => {
    const client = getSupabaseClient();
    if (!client) return;

    client.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        const u: User = {
          id: session.user.id,
          email: session.user.email || 'user@supabase.io',
          name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Authenticated User',
          role: 'SUPER_ADMIN',
          organizationId: 'org-tn-municipal-01',
          avatarUrl: session.user.user_metadata?.avatar_url,
        };
        setUser(u);
        localStorage.setItem('unikorn360_auth_user', JSON.stringify(u));
      }
    });

    const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
      if (session?.user) {
        const u: User = {
          id: session.user.id,
          email: session.user.email || 'user@supabase.io',
          name: session.user.user_metadata?.full_name || session.user.email?.split('@')[0] || 'Authenticated User',
          role: 'SUPER_ADMIN',
          organizationId: 'org-tn-municipal-01',
          avatarUrl: session.user.user_metadata?.avatar_url,
        };
        setUser(u);
        localStorage.setItem('unikorn360_auth_user', JSON.stringify(u));
      } else {
        // If logged out from supabase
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
        // Fallback demo Google user with requester's email
        const demoGoogleUser: User = {
          id: 'usr-google-raj-01',
          email: 'raj.asusrog@gmail.com',
          name: 'Raj Sekhar (Google Verified)',
          role: 'SUPER_ADMIN',
          organizationId: 'org-tn-municipal-01',
          avatarUrl: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
        };
        setUser(demoGoogleUser);
        localStorage.setItem('unikorn360_auth_user', JSON.stringify(demoGoogleUser));
      }
    } finally {
      setLoading(false);
    }
  };

  const loginAsDemoRole = (role: Role) => {
    const u = DEMO_USERS[role];
    setUser(u);
    localStorage.setItem('unikorn360_auth_user', JSON.stringify(u));
  };

  const switchRole = (role: Role) => {
    if (!user) return;
    const updated = { ...user, role, name: `${user.name.split(' (')[0]} (${role})` };
    setUser(updated);
    localStorage.setItem('unikorn360_auth_user', JSON.stringify(updated));
  };

  const logout = async () => {
    setLoading(true);
    try {
      await signOutSupabase();
      setUser(null);
      localStorage.removeItem('unikorn360_auth_user');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        isSupabaseConnected: isSupabase,
        loginWithGoogle: loginWithGoogleHandler,
        loginAsDemoRole,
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
