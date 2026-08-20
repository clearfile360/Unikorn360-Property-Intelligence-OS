import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Building2, 
  ShieldCheck, 
  Layers, 
  User, 
  AlertCircle, 
  CheckCircle2, 
  ArrowRight,
  Lock,
  Globe
} from 'lucide-react';

export const LoginPage: React.FC = () => {
  const { loginWithGoogle, loginDemoUser, loading } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const handleGoogleLogin = async () => {
    setError(null);
    try {
      await loginWithGoogle();
    } catch (err: any) {
      setError(err.message || 'Google Authentication failed. Please verify Supabase credentials.');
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
              Enter your secure municipal workspace or explore using role-based demo profiles.
            </p>
          </div>

          {error && (
            <div className="p-3.5 bg-[#1F1010] border border-[#3A1818] rounded-md text-xs text-red-300 flex items-start gap-2.5">
              <AlertCircle className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5" />
              <div className="leading-tight">{error}</div>
            </div>
          )}

          {/* Primary Action: Google OAuth with Supabase */}
          <div className="space-y-3">
            <button
              onClick={handleGoogleLogin}
              disabled={loading}
              className="w-full py-3.5 px-4 bg-[#111111] hover:bg-[#181818] border border-[#222222] rounded-md flex items-center justify-center gap-3 active:scale-[0.99] transition-all cursor-pointer text-white font-medium text-xs shadow-sm disabled:opacity-50"
            >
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
              <span>Sign in with Google (Supabase Auth)</span>
            </button>
          </div>

          {/* Elegant Divider */}
          <div className="flex items-center gap-4 py-2">
            <div className="h-[1px] flex-grow bg-[#1F1F1F]" />
            <span className="text-[9px] text-[#555555] uppercase tracking-[0.3em] font-bold">
              or instant demo roles
            </span>
            <div className="h-[1px] flex-grow bg-[#1F1F1F]" />
          </div>

          {/* Demo Roles Container */}
          <div className="space-y-2.5">
            <button
              onClick={() => loginDemoUser('SUPER_ADMIN')}
              className="w-full text-left p-3 bg-[#111111] hover:bg-[#161616] border border-[#1F1F1F] hover:border-[#3ECF8E]/40 rounded-md transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded bg-[#1A1A1A] flex items-center justify-center text-[#3ECF8E]">
                    <ShieldCheck className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#3ECF8E] transition-colors">
                      Super Admin
                    </div>
                    <div className="text-[10px] text-[#666666]">State IT & Revenue Commissioner</div>
                  </div>
                </div>
                <span className="text-[9px] font-mono text-[#555555] group-hover:text-white uppercase tracking-wider">
                  Select
                </span>
              </div>
            </button>

            <button
              onClick={() => loginDemoUser('GIS_ANALYST')}
              className="w-full text-left p-3 bg-[#111111] hover:bg-[#161616] border border-[#1F1F1F] hover:border-[#3ECF8E]/40 rounded-md transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded bg-[#1A1A1A] flex items-center justify-center text-blue-400">
                    <Layers className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#3ECF8E] transition-colors">
                      GIS Spatial Analyst
                    </div>
                    <div className="text-[10px] text-[#666666]">Mylapore & Chennai Central Division</div>
                  </div>
                </div>
                <span className="text-[9px] font-mono text-[#555555] group-hover:text-white uppercase tracking-wider">
                  Select
                </span>
              </div>
            </button>

            <button
              onClick={() => loginDemoUser('FIELD_OFFICER')}
              className="w-full text-left p-3 bg-[#111111] hover:bg-[#161616] border border-[#1F1F1F] hover:border-[#3ECF8E]/40 rounded-md transition-all group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-6 h-6 rounded bg-[#1A1A1A] flex items-center justify-center text-amber-400">
                    <User className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white group-hover:text-[#3ECF8E] transition-colors">
                      Field Surveyor Officer
                    </div>
                    <div className="text-[10px] text-[#666666]">Mobile GPS Ground Verification Unit</div>
                  </div>
                </div>
                <span className="text-[9px] font-mono text-[#555555] group-hover:text-white uppercase tracking-wider">
                  Select
                </span>
              </div>
            </button>
          </div>

          {/* Footer Security Badges */}
          <div className="pt-4 border-t border-[#1F1F1F] flex items-center justify-between text-[10px] text-[#666666]">
            <div className="flex items-center gap-1.5">
              <Lock className="w-3 h-3 text-[#555555]" />
              <span>TLS 1.3 End-to-End</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#3ECF8E]" />
              <span>Supabase RBAC Active</span>
            </div>
          </div>

        </div>
      </div>

    </div>
  );
};

