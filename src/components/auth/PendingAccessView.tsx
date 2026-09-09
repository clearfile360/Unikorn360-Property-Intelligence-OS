import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  Building2, 
  ShieldAlert, 
  RefreshCw, 
  LogOut, 
  UserCheck, 
  AlertCircle,
  Clock,
  Mail,
  HelpCircle
} from 'lucide-react';

export const PendingAccessView: React.FC = () => {
  const { user, logout, refreshAuth } = useAuth();
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [refreshMessage, setRefreshMessage] = useState<string | null>(null);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    setRefreshMessage(null);
    try {
      if (refreshAuth) {
        await refreshAuth();
      }
      setRefreshMessage('Checked access status. If you were recently added to an organization, please refresh the page.');
    } catch (e: any) {
      setRefreshMessage('Could not verify updated status. Please try again in a moment.');
    } finally {
      setIsRefreshing(false);
    }
  };

  return (
    <div className="min-h-screen w-full bg-[#F5F7FA] text-[#172033] font-sans flex flex-col justify-center items-center p-4 sm:p-6 lg:p-8 selection:bg-[#0D9488]/20 selection:text-[#0F766E]">
      
      {/* Brand Header */}
      <div className="flex items-center gap-3.5 mb-8">
        <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center shadow-md shadow-teal-600/20 text-white font-black">
          <Building2 className="w-6 h-6 text-white" />
        </div>
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Unikorn360 <span className="font-medium text-teal-600">GeoProperty</span>
            </span>
            <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200">
              ENTERPRISE SAAS
            </span>
          </div>
          <div className="text-[12px] text-slate-500 font-medium tracking-wide">
            Tamil Nadu Municipal Spatial Intelligence System
          </div>
        </div>
      </div>

      {/* Main Card */}
      <div className="w-full max-w-xl bg-white border border-slate-200 rounded-2xl shadow-xl shadow-slate-200/50 p-6 sm:p-8">
        
        {/* Status Header */}
        <div className="flex items-start gap-4 mb-6 pb-6 border-b border-slate-100">
          <div className="w-12 h-12 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center shrink-0">
            <Clock className="w-6 h-6 text-amber-600" />
          </div>
          <div>
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-1">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-pulse" />
              Awaiting Organization Assignment
            </div>
            <h1 className="text-lg font-bold text-slate-900">
              Account Authenticated — Access Pending
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              Multi-tenant statutory data protection policy
            </p>
          </div>
        </div>

        {/* User Identity Display */}
        <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-4 mb-6">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">
            Authenticated Profile
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {user?.avatarUrl ? (
                <img 
                  src={user.avatarUrl} 
                  alt={user.name} 
                  className="w-10 h-10 rounded-full border border-slate-200" 
                />
              ) : (
                <div className="w-10 h-10 rounded-full bg-teal-100 text-teal-700 font-bold flex items-center justify-center text-sm">
                  {user?.name?.charAt(0) || 'U'}
                </div>
              )}
              <div>
                <div className="text-sm font-semibold text-slate-900">{user?.name}</div>
                <div className="text-xs text-slate-600 flex items-center gap-1">
                  <Mail className="w-3 h-3 text-slate-400" />
                  {user?.email}
                </div>
              </div>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded">
              Google Verified
            </span>
          </div>
        </div>

        {/* Explanation & Steps */}
        <div className="space-y-3 mb-6 text-xs text-slate-600 leading-relaxed">
          <p>
            Your Google authentication was successful. However, your account has not yet been linked to an active municipal jurisdiction (such as Chennai Corporation, Coimbatore Municipality, or Salem District Panchayat).
          </p>
          <div className="bg-blue-50/70 border border-blue-100 rounded-lg p-3.5 text-blue-900">
            <div className="flex items-start gap-2">
              <ShieldAlert className="w-4 h-4 text-blue-600 shrink-0 mt-0.5" />
              <div className="space-y-1">
                <span className="font-semibold text-blue-950">Next Steps:</span>
                <p className="text-[11px] text-blue-800">
                  Please notify your Municipal Administrator or Supervisor. They can provision your email into their organization via the <strong>Organization Members</strong> settings and assign you an authorized role (Analyst, Field Officer, or Administrator).
                </p>
              </div>
            </div>
          </div>
        </div>

        {refreshMessage && (
          <div className="mb-4 p-3 rounded-lg bg-slate-100 border border-slate-200 text-xs text-slate-700 flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-teal-600 shrink-0" />
            <span>{refreshMessage}</span>
          </div>
        )}

        {/* Actions */}
        <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
          <button
            onClick={handleRefresh}
            disabled={isRefreshing}
            className="w-full sm:flex-1 py-2.5 px-4 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-semibold flex items-center justify-center gap-2 shadow-sm transition disabled:opacity-50 cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Checking...' : 'Refresh Access Status'}</span>
          </button>

          <button
            onClick={() => logout()}
            className="w-full sm:w-auto py-2.5 px-4 rounded-xl bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center justify-center gap-2 transition cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5 text-slate-500" />
            <span>Sign Out</span>
          </button>
        </div>

      </div>

      {/* Footer Support Info */}
      <div className="mt-6 text-center text-xs text-slate-500 flex items-center gap-1.5">
        <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
        <span>Need assistance? Contact support at support@unikorn360.gov.in</span>
      </div>

    </div>
  );
};
