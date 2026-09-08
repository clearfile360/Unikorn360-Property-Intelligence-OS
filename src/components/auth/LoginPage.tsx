import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { Role } from '../../types';
import { 
  Building2, 
  ShieldCheck, 
  Layers, 
  User, 
  AlertCircle, 
  Lock,
  Eye,
  Loader2,
  Check
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { loginAsDemoRole, loginWithGoogle, loading: authLoading } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [signingInRole, setSigningInRole] = useState<Role | null>(null);
  const [isGoogleConnecting, setIsGoogleConnecting] = useState(false);

  const handleDemoLogin = (role: Role) => {
    setError(null);
    setSigningInRole(role);
    try {
      loginAsDemoRole(role);
    } catch (err: any) {
      console.error('Demo authentication error:', err);
      setError(err?.message || 'Failed to authenticate demo user. Please try again.');
      setSigningInRole(null);
    }
  };

  const handleGoogleLogin = async () => {
    setError(null);
    setIsGoogleConnecting(true);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      console.error('Google OAuth error:', err);
      setError(err?.message || 'Google Authentication failed. Please verify your Supabase configuration.');
    } finally {
      setIsGoogleConnecting(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#080808] text-[#F0F0F0] font-sans flex flex-col lg:flex-row overflow-hidden selection:bg-[#3ECF8E]/30 selection:text-white">
      
      {/* Left Brand Showcase Panel */}
      <div className="relative w-full lg:w-7/12 flex flex-col justify-between p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-[#1F1F1F] bg-[#080808] overflow-hidden">
        
        {/* Subtle Watermark */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
          <div className="absolute -top-24 -left-20 text-[32rem] font-serif text-[#111111] leading-none opacity-40 italic">
            U
          </div>
        </div>

        {/* Top Header */}
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-10 lg:mb-16">
            <div className="w-10 h-10 bg-[#3ECF8E] rounded-lg flex items-center justify-center shadow-lg shadow-[#3ECF8E]/10 text-black font-black">
              <Building2 className="w-5 h-5 text-black" />
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight text-white">Unikorn360<span className="font-light text-[#888888]">OS</span></span>
              <div className="text-[10px] text-[#666666] tracking-[0.2em] uppercase font-semibold">TNGIS Spatial Reconciler</div>
            </div>
          </div>

          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111111] border border-[#1F1F1F] text-[10px] font-bold text-[#3ECF8E] uppercase tracking-[0.2em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3ECF8E] animate-pulse" />
              Tamil Nadu State Geospatial Intelligence
            </div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif leading-[1.05] mb-6 text-white tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Spatial.<br />
              Reconciled.<br />
              <span className="italic text-[#666666]">Authoritative.</span>
            </h1>

            <p className="text-[#888888] text-sm sm:text-base max-w-md font-light leading-relaxed">
              Enterprise spatial assessment engine integrating Tamil Nadu TNGIS 10-point APIs, cadastral parcel cross-matching, AI field verifications, and municipal tax reconciliation.
            </p>
          </div>
        </div>

        {/* Bottom Metrics Bar */}
        <div className="relative z-10 space-y-6 mt-12 lg:mt-0">
          <div className="flex items-center gap-4 text-[#444444]">
            <div className="h-[1px] w-12 bg-[#1F1F1F]" />
            <span className="text-[10px] uppercase tracking-[0.3em] font-medium text-[#666666]">
              TNGIS Infrastructure: Online
            </span>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            <div className="flex flex-col gap-1">
              <span className="text-2xl sm:text-3xl font-serif text-white" style={{ fontFamily: 'Georgia, serif' }}>
                99.8<span className="text-sm align-top ml-0.5 opacity-70 text-[#3ECF8E]">%</span>
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase text-[#666666] tracking-[0.2em] font-semibold">
                Boundary Accuracy
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-2xl sm:text-3xl font-serif text-white" style={{ fontFamily: 'Georgia, serif' }}>
                10<span className="text-sm align-top ml-0.5 opacity-70 text-[#3ECF8E]">APIs</span>
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase text-[#666666] tracking-[0.2em] font-semibold">
                TNGIS Endpoints
              </span>
            </div>

            <div className="flex flex-col gap-1">
              <span className="text-2xl sm:text-3xl font-serif text-white" style={{ fontFamily: 'Georgia, serif' }}>
                ₹48.6<span className="text-sm align-top ml-0.5 opacity-70 text-[#3ECF8E]">L</span>
              </span>
              <span className="text-[9px] sm:text-[10px] uppercase text-[#666666] tracking-[0.2em] font-semibold">
                Detected Leakage
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Right Authentication Container */}
      <div className="w-full lg:w-5/12 min-h-full flex items-center justify-center bg-[#0C0C0C] p-6 sm:p-12 relative">
        <div className="w-full max-w-sm space-y-6">
          
          <div className="space-y-2">
            <h2 className="text-2xl sm:text-3xl font-serif text-white tracking-tight" style={{ fontFamily: 'Georgia, serif' }}>
              Authenticate
            </h2>
            <p className="text-xs text-[#888888] font-light leading-relaxed">
              Select an instant demo role to enter the workspace immediately.
            </p>
          </div>

          {error && (
            <div className="p-3.5 bg-[#1F1010] border border-[#3A1818] rounded-md text-xs text-red-300 flex items-start gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <div className="leading-tight">{error}</div>
            </div>
          )}

          {/* Primary Action: Google OAuth Button */}
          <div className="space-y-3">
            <button
              onClick={handleGoogleLogin}
              disabled={authLoading || isGoogleConnecting}
              className="w-full py-3 px-4 bg-[#111111] hover:bg-[#181818] border border-[#222222] rounded-md flex items-center justify-center gap-3 active:scale-[0.99] transition-all cursor-pointer text-white font-medium text-xs shadow-sm disabled:opacity-50"
            >
              {isGoogleConnecting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-[#3ECF8E]" />
                  <span>Connecting to Google...</span>
                </>
              ) : (
                <>
                  <svg className="w-4 h-4" viewBox="0 0 24 24">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.66-5.17 3.66-9.17z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.1-6.72-4.93H1.25v3.15C3.26 21.36 7.34 24 12 24z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.27c-.25-.72-.38-1.49-.38-2.27s.13-1.55.38-2.27V6.58H1.25C.45 8.18 0 9.98 0 12s.45 3.82 1.25 5.42l4.03-3.15z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.34 0 3.26 2.64 1.25 6.58l4.03 3.15c.95-2.83 3.6-4.98 6.72-4.98z"
                    />
                  </svg>
                  <span>Continue with Google</span>
                </>
              )}
            </button>
          </div>

          {/* Elegant Divider */}
          <div className="flex items-center gap-4 py-1">
            <div className="h-[1px] flex-grow bg-[#1F1F1F]" />
            <span className="text-[9px] text-[#555555] uppercase tracking-[0.25em] font-bold">
              Instant Demo Access
            </span>
            <div className="h-[1px] flex-grow bg-[#1F1F1F]" />
          </div>

          {/* Demo Roles Container (4 Deterministic Roles) */}
          <div className="space-y-2">
            
            {/* 1. SUPER_ADMIN */}
            <button
              onClick={() => handleDemoLogin('SUPER_ADMIN')}
              disabled={Boolean(signingInRole)}
              className="w-full text-left p-3 bg-[#111111] hover:bg-[#161616] border border-[#1F1F1F] hover:border-[#3ECF8E]/40 rounded-md transition-all group cursor-pointer disabled:opacity-50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-[#1A1A1A] flex items-center justify-center text-[#3ECF8E] border border-[#262626]">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#3ECF8E] transition-colors">
                      Super Admin
                    </div>
                    <div className="text-[10px] text-[#666666]">State IT & Revenue Commissioner</div>
                  </div>
                </div>
                <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-[#161616] group-hover:bg-[#3ECF8E] text-[#888888] group-hover:text-black transition-colors uppercase tracking-wider">
                  {signingInRole === 'SUPER_ADMIN' ? 'Entering...' : 'Enter'}
                </span>
              </div>
            </button>

            {/* 2. ANALYST */}
            <button
              onClick={() => handleDemoLogin('ANALYST')}
              disabled={Boolean(signingInRole)}
              className="w-full text-left p-3 bg-[#111111] hover:bg-[#161616] border border-[#1F1F1F] hover:border-blue-500/40 rounded-md transition-all group cursor-pointer disabled:opacity-50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-[#1A1A1A] flex items-center justify-center text-blue-400 border border-[#262626]">
                    <Layers className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-blue-400 transition-colors">
                      GIS Analyst
                    </div>
                    <div className="text-[10px] text-[#666666]">Spatial Mismatch & Cadastral Reconciliation</div>
                  </div>
                </div>
                <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-[#161616] group-hover:bg-blue-500 text-[#888888] group-hover:text-white transition-colors uppercase tracking-wider">
                  {signingInRole === 'ANALYST' ? 'Entering...' : 'Enter'}
                </span>
              </div>
            </button>

            {/* 3. FIELD_OFFICER */}
            <button
              onClick={() => handleDemoLogin('FIELD_OFFICER')}
              disabled={Boolean(signingInRole)}
              className="w-full text-left p-3 bg-[#111111] hover:bg-[#161616] border border-[#1F1F1F] hover:border-amber-500/40 rounded-md transition-all group cursor-pointer disabled:opacity-50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-[#1A1A1A] flex items-center justify-center text-amber-400 border border-[#262626]">
                    <User className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-amber-400 transition-colors">
                      Field Officer
                    </div>
                    <div className="text-[10px] text-[#666666]">Mobile GPS Ground Verification Unit</div>
                  </div>
                </div>
                <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-[#161616] group-hover:bg-amber-500 text-[#888888] group-hover:text-black transition-colors uppercase tracking-wider">
                  {signingInRole === 'FIELD_OFFICER' ? 'Entering...' : 'Enter'}
                </span>
              </div>
            </button>

            {/* 4. VIEWER */}
            <button
              onClick={() => handleDemoLogin('VIEWER')}
              disabled={Boolean(signingInRole)}
              className="w-full text-left p-3 bg-[#111111] hover:bg-[#161616] border border-[#1F1F1F] hover:border-purple-500/40 rounded-md transition-all group cursor-pointer disabled:opacity-50"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-7 h-7 rounded bg-[#1A1A1A] flex items-center justify-center text-purple-400 border border-[#262626]">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-purple-400 transition-colors">
                      Viewer / Auditor
                    </div>
                    <div className="text-[10px] text-[#666666]">Read-Only Audits, Ledgers & Reports</div>
                  </div>
                </div>
                <span className="text-[9px] font-mono font-semibold px-2 py-0.5 rounded bg-[#161616] group-hover:bg-purple-500 text-[#888888] group-hover:text-white transition-colors uppercase tracking-wider">
                  {signingInRole === 'VIEWER' ? 'Entering...' : 'Enter'}
                </span>
              </div>
            </button>

          </div>

          {/* Footer Security Badges */}
          <div className="pt-3 border-t border-[#1F1F1F] flex items-center justify-between text-[10px] text-[#666666]">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-[#555555]" />
              <span>TLS 1.3 End-to-End</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3ECF8E]" />
              <span>RBAC Engine Active</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

