import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Building2, 
  ShieldCheck, 
  Layers, 
  AlertCircle, 
  Lock,
  Loader2,
  ArrowLeft,
  CheckCircle2,
  Database,
  Globe2,
  FileCheck
} from 'lucide-react';

interface LoginPageProps {
  onBackToLanding?: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onBackToLanding }) => {
  const { loginWithGoogle, loading: authLoading, isSupabaseConnected } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [isGoogleConnecting, setIsGoogleConnecting] = useState(false);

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
    <div className="min-h-screen w-full bg-[#F5F7FA] text-[#172033] font-sans flex flex-col lg:flex-row overflow-hidden selection:bg-[#0D9488]/20 selection:text-[#0F766E]">
      
      {/* Left Brand & GovTech Showcase Panel */}
      <div className="relative w-full lg:w-7/12 flex flex-col justify-between p-8 sm:p-12 lg:p-16 border-b lg:border-b-0 lg:border-r border-slate-200 bg-white overflow-hidden">
        
        {/* Subtle Watermark Pattern */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden select-none opacity-5">
          <div className="absolute -top-24 -left-20 text-[32rem] font-serif text-slate-900 leading-none italic font-black">
            TN
          </div>
        </div>

        {/* Top Header */}
        <div className="relative z-10">
          <div className="flex items-center justify-between mb-10 lg:mb-16">
            <div className="flex items-center gap-3.5">
              <div className="w-11 h-11 bg-teal-600 rounded-xl flex items-center justify-center shadow-md shadow-teal-600/20 text-white font-black">
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-bold tracking-tight text-slate-900">GIS360<span className="font-medium text-teal-600"> Intelligence</span></span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
                    GOVTECH
                  </span>
                </div>
                <div className="text-[11px] text-slate-500 font-medium tracking-wide">
                  Tamil Nadu Cadastral & Municipal Spatial Platform
                </div>
              </div>
            </div>

            {onBackToLanding && (
              <button
                onClick={onBackToLanding}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 transition cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-teal-600" />
                <span>Portal Overview</span>
              </button>
            )}
          </div>

          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200 text-[11px] font-bold text-teal-800 tracking-wide mb-6">
              <span className="w-2 h-2 rounded-full bg-teal-500 animate-pulse" />
              State Geospatial Data Infrastructure Portal
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] mb-6 text-slate-900 tracking-tight">
              Spatial Intelligence.<br />
              Cadastral Integrity.<br />
              <span className="text-teal-600">Enterprise Verified.</span>
            </h1>

            <p className="text-slate-600 text-sm sm:text-base max-w-lg leading-relaxed mb-8">
              Official municipal spatial assessment and property reconciliation system integrating TNGIS 10-point cadastral services, drone and satellite footprint matching, and field audit workflows.
            </p>

            {/* Platform Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
                <CheckCircle2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span>Official TNGIS WFS/WMS Integration</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
                <Layers className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span>Cadastral Boundary Reconciliation</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
                <Globe2 className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span>Google Street View & Satellite Layers</span>
              </div>
              <div className="flex items-center gap-2.5 p-3 rounded-lg bg-slate-50 border border-slate-200 text-xs text-slate-700 font-medium">
                <FileCheck className="w-4 h-4 text-teal-600 flex-shrink-0" />
                <span>Field Verification & Audit Trails</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Metrics Bar */}
        <div className="relative z-10 space-y-4 mt-10 lg:mt-0 pt-6 border-t border-slate-200">
          <div className="flex items-center gap-2 text-slate-500 text-xs font-semibold uppercase tracking-wider">
            <Database className="w-3.5 h-3.5 text-teal-600" />
            <span>Operational System Status: Active</span>
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-10">
            <div className="flex flex-col gap-0.5">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                99.8<span className="text-sm align-top ml-0.5 text-teal-600">%</span>
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                Cadastral Match Rate
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                10<span className="text-sm align-top ml-0.5 text-teal-600">APIs</span>
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                TNGIS Services
              </span>
            </div>

            <div className="flex flex-col gap-0.5">
              <span className="text-2xl sm:text-3xl font-bold text-slate-900">
                ₹48.6<span className="text-sm align-top ml-0.5 text-teal-600">L</span>
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                Identified Revenue Gap
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* Right Authentication Container */}
      <div className="w-full lg:w-5/12 min-h-full flex items-center justify-center bg-[#F8FAFC] p-6 sm:p-12 relative">
        <div className="w-full max-w-sm space-y-6">
          
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 space-y-6">
            <div className="space-y-2 text-center sm:text-left">
              <div className="inline-flex p-2.5 rounded-xl bg-teal-50 text-teal-700 border border-teal-100 mb-2">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Official Sign In
              </h2>
              <p className="text-xs text-slate-500 leading-relaxed">
                Sign in with your verified organization Google account via Supabase enterprise authentication.
              </p>
            </div>

            {error && (
              <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-700 flex items-start gap-2.5 animate-in fade-in">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
                <div className="leading-tight">{error}</div>
              </div>
            )}

            {/* Primary Action: Google OAuth Button */}
            <div className="space-y-3">
              <button
                onClick={handleGoogleLogin}
                disabled={authLoading || isGoogleConnecting}
                className="w-full py-3 px-4 bg-slate-900 hover:bg-slate-800 active:bg-black text-white rounded-xl flex items-center justify-center gap-3 transition-all cursor-pointer font-semibold text-xs shadow-md shadow-slate-900/10 disabled:opacity-50"
              >
                {isGoogleConnecting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin text-teal-400" />
                    <span>Connecting to Google OAuth...</span>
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
                    <span>Sign in with Google Account</span>
                  </>
                )}
              </button>
            </div>

            {/* Auth Information Card */}
            <div className="p-3.5 bg-slate-50 rounded-xl border border-slate-200 text-slate-600 text-xs space-y-1.5">
              <div className="flex items-center justify-between font-semibold text-slate-800 text-[11px]">
                <span>Authentication Provider</span>
                <span className={`inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded font-bold ${
                  isSupabaseConnected ? 'bg-emerald-100 text-emerald-800' : 'bg-amber-100 text-amber-800'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${isSupabaseConnected ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                  {isSupabaseConnected ? 'Supabase Auth Ready' : 'Config Required'}
                </span>
              </div>
              <p className="text-[11px] text-slate-500 leading-normal">
                Access is restricted to authorized government personnel, spatial analysts, and ULB revenue officers.
              </p>
            </div>

            {/* Footer Security Badges */}
            <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-1.5">
                <Lock className="w-3 h-3 text-slate-400" />
                <span>TLS 1.3 / OAuth 2.0</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                <span>RBAC Governed</span>
              </div>
            </div>
          </div>

          <div className="text-center text-xs text-slate-400">
            Government of Tamil Nadu • TNGIS GeoProperty Intelligence
          </div>

        </div>
      </div>

    </div>
  );
};


