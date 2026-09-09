import React, { useState, useEffect } from 'react';
import { useAuth } from './context/AuthContext';
import { useProperties } from './context/PropertyContext';
import { LoginPage } from './components/auth/LoginPage';
import { PendingAccessView } from './components/auth/PendingAccessView';
import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { PropertiesPage } from './pages/PropertiesPage';
import { GISIntelligencePage } from './pages/GISIntelligencePage';
import { DataPage } from './pages/DataPage';
import { FieldOperationsPage } from './pages/FieldOperationsPage';
import { ReportsPage } from './pages/ReportsPage';
import { AdminPage } from './pages/AdminPage';
import { PropertyIntelligenceCard } from './components/property/PropertyIntelligenceCard';
import { PropertyAIAssistant } from './components/ai/PropertyAIAssistant';
import { Property } from './types';
import { getTNGISConfig } from './services/tngis/tngisConfig';
import { 
  Building2, 
  LayoutDashboard, 
  Map, 
  Layers, 
  Database, 
  UserCheck, 
  FileText, 
  Settings, 
  LogOut, 
  ShieldCheck, 
  Sparkles,
  ExternalLink,
  ChevronDown,
  Activity,
  Loader2,
  Globe2,
  AlertTriangle,
  X
} from 'lucide-react';

export function App() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const { selectedProperty, setSelectedProperty, error, clearError, refreshData } = useProperties();

  // Primary view routing: 'landing' | 'login' | 'app'
  const [view, setView] = useState<'landing' | 'login' | 'app'>(() => {
    if (window.location.hash === '#login') return 'login';
    if (window.location.hash === '#landing') return 'landing';
    return 'landing'; // Default public landing page
  });

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [inspectingProperty, setInspectingProperty] = useState<Property | null>(null);
  const [reportsTargetProperty, setReportsTargetProperty] = useState<Property | null>(null);

  // Sync hash changes if user navigates
  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#login') setView('login');
      else if (window.location.hash === '#landing') setView('landing');
      else if (window.location.hash === '#app' && isAuthenticated) setView('app');
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, [isAuthenticated]);

  // When user authenticates, take them into the workspace app unless they explicitly request landing page
  useEffect(() => {
    if (isAuthenticated && view === 'login') {
      setView('app');
    }
  }, [isAuthenticated, view]);

  // While restoring session from Supabase, show clean loading indicator
  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#F5F7FA] text-[#172033] flex flex-col items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4 bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <div className="w-12 h-12 bg-teal-600 rounded-xl flex items-center justify-center shadow-md shadow-teal-600/20 text-white">
            <Building2 className="w-6 h-6 text-white animate-pulse" />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-slate-600">
            <Loader2 className="w-4 h-4 animate-spin text-teal-600" />
            <span>Restoring GIS360 workspace session...</span>
          </div>
        </div>
      </div>
    );
  }

  // 1. If user explicitly requests login or clicks Sign In when unauthenticated
  if (!isAuthenticated && view === 'login') {
    return <LoginPage onBackToLanding={() => setView('landing')} />;
  }

  // 2. If user is unauthenticated OR authenticated user requested landing page
  if (!isAuthenticated || view === 'landing') {
    return (
      <LandingPage
        onSignIn={() => {
          if (isAuthenticated) {
            setView('app');
          } else {
            setView('login');
          }
        }}
        onExplore={() => {
          if (isAuthenticated) {
            setView('app');
          } else {
            setView('login');
          }
        }}
        isAuthenticated={isAuthenticated}
      />
    );
  }

  // 3. Authenticated user awaiting organization access / role assignment
  if (isAuthenticated && (user?.hasPendingOrgAccess || user?.role === 'PENDING' || !user?.organizationId)) {
    return <PendingAccessView />;
  }

  // 4. Authenticated workspace view
  const tngisConfig = getTNGISConfig();

  const handleOpenPropertyCard = (prop: Property) => {
    setSelectedProperty(prop);
    setInspectingProperty(prop);
  };

  const handleNavigateFromCardToTask = (propId: string) => {
    setInspectingProperty(null);
    setActiveTab('field');
  };

  const handleNavigateFromCardToReport = (prop: Property) => {
    setInspectingProperty(null);
    setReportsTargetProperty(prop);
    setActiveTab('reports');
  };

  return (
    <div className="min-h-screen bg-[#F5F7FA] text-[#172033] flex flex-col font-sans selection:bg-teal-500/20 selection:text-teal-900">
      
      {/* Top Application Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md text-slate-800 border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          {/* Brand Left */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-9 h-9 rounded-lg bg-teal-600 flex items-center justify-center font-bold text-white shadow-sm">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-slate-900">GIS360</span>
                <span className="text-[9px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-teal-50 text-teal-700 border border-teal-200">
                  GeoProperty
                </span>
              </div>
              <div className="text-[10px] text-slate-500 tracking-wider uppercase font-medium">
                TNGIS Spatial Platform
              </div>
            </div>
          </div>

          {/* Center Navigation Bar */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/80 p-1 rounded-xl border border-slate-200/80">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'dashboard'
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('properties')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'properties'
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Properties</span>
            </button>

            <button
              onClick={() => setActiveTab('gis')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'gis'
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>GIS Hub</span>
            </button>

            <button
              onClick={() => setActiveTab('data')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'data'
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Data & Import</span>
            </button>

            <button
              onClick={() => setActiveTab('field')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'field'
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Field Tasks</span>
            </button>

            <button
              onClick={() => setActiveTab('reports')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'reports'
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Reports</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                activeTab === 'admin'
                  ? 'bg-white text-teal-700 shadow-sm border border-slate-200/60'
                  : 'text-slate-600 hover:text-slate-900 hover:bg-white/60'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin & APIs</span>
            </button>
          </nav>

          {/* Right User & Live Status */}
          <div className="flex items-center gap-3">
            {/* View Product Overview Button */}
            <button
              onClick={() => setView('landing')}
              title="View Public Product Landing Page"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 border border-slate-200 text-xs font-semibold text-slate-700 hover:text-slate-900 transition cursor-pointer"
            >
              <Globe2 className="w-3.5 h-3.5 text-teal-600" />
              <span>Overview</span>
            </button>

            {/* TNGIS Mode Indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-600">
              <span className={`w-1.5 h-1.5 rounded-full ${tngisConfig.mode === 'LIVE' ? 'bg-blue-500' : 'bg-teal-600'}`} />
              <span>TNGIS: {tngisConfig.mode}</span>
            </div>

            {/* User Profile Pill */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-slate-200">
              {(user?.avatar_url || user?.avatarUrl) ? (
                <img 
                  src={user.avatar_url || user.avatarUrl} 
                  alt={user?.full_name || user?.name || 'User'} 
                  className="w-7 h-7 rounded-full border border-slate-300 object-cover" 
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-slate-200 border border-slate-300 flex items-center justify-center font-bold text-xs text-slate-700">
                  {(user?.full_name || user?.name || 'U').charAt(0)}
                </div>
              )}

              <div className="hidden md:block text-left">
                <div className="text-xs font-bold text-slate-900 truncate max-w-[120px]">{user?.full_name || user?.name || 'Officer'}</div>
                <div className="text-[9px] font-mono text-slate-500 uppercase tracking-wider">{user?.role || 'VIEWER'}</div>
              </div>

              <button
                onClick={logout}
                title="Sign Out"
                className="p-1.5 text-slate-400 hover:text-red-600 rounded-lg hover:bg-slate-100 transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Mobile Navigation Row */}
        <div className="lg:hidden flex items-center gap-1 px-4 py-2 overflow-x-auto border-t border-slate-200 bg-white scrollbar-none text-xs font-semibold">
          <button
            onClick={() => setView('landing')}
            className="px-3 py-1 rounded-lg text-teal-700 bg-teal-50 border border-teal-200 whitespace-nowrap"
          >
            Product Overview
          </button>
          {['dashboard', 'properties', 'gis', 'data', 'field', 'reports', 'admin'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-lg capitalize whitespace-nowrap transition ${
                activeTab === tab ? 'bg-slate-100 text-teal-800 border border-slate-200 font-bold' : 'text-slate-600'
              }`}
            >
              {tab === 'gis' ? 'GIS Hub' : tab}
            </button>
          ))}
        </div>
      </header>

      {/* Global Error Banner */}
      {error && (
        <div className="bg-red-50 border-b border-red-200 px-4 py-2.5 text-xs text-red-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-600 shrink-0" />
            <span className="font-medium">{error}</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => refreshData()}
              className="text-xs font-bold text-red-900 underline hover:no-underline cursor-pointer"
            >
              Retry
            </button>
            <button
              onClick={clearError}
              className="p-1 hover:bg-red-100 rounded text-red-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}

      {/* Main App Content Viewport */}
      <main className="flex-1 pb-16">
        {activeTab === 'dashboard' && (
          <DashboardPage
            onNavigate={(dest) => {
              if (dest === 'gis-explorer') setActiveTab('gis');
              else if (dest === 'data-reconciliation') setActiveTab('data');
              else if (dest === 'properties-high-priority' || dest === 'properties-all') setActiveTab('properties');
            }}
            onSelectProperty={handleOpenPropertyCard}
          />
        )}

        {activeTab === 'properties' && (
          <PropertiesPage
            onSelectProperty={handleOpenPropertyCard}
          />
        )}

        {activeTab === 'gis' && (
          <GISIntelligencePage
            onSelectProperty={handleOpenPropertyCard}
          />
        )}

        {activeTab === 'data' && (
          <DataPage
            onSelectProperty={handleOpenPropertyCard}
          />
        )}

        {activeTab === 'field' && (
          <FieldOperationsPage
            onSelectProperty={handleOpenPropertyCard}
          />
        )}

        {activeTab === 'reports' && (
          <ReportsPage
            initialProperty={reportsTargetProperty || selectedProperty}
            onSelectProperty={handleOpenPropertyCard}
          />
        )}

        {activeTab === 'admin' && (
          <AdminPage />
        )}
      </main>

      {/* 12-Section Property Intelligence Modal */}
      {inspectingProperty && (
        <PropertyIntelligenceCard
          property={inspectingProperty}
          onClose={() => setInspectingProperty(null)}
          onNavigateToFieldTask={handleNavigateFromCardToTask}
          onGenerateReport={handleNavigateFromCardToReport}
        />
      )}

      {/* Persistent AI Copilot Assistant Button & Panel */}
      <PropertyAIAssistant selectedProperty={selectedProperty} />

    </div>
  );
}
export default App;

