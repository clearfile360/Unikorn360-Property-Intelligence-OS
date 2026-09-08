import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { useProperties } from './context/PropertyContext';
import { LoginPage } from './components/auth/LoginPage';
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
  Loader2
} from 'lucide-react';

export function App() {
  const { user, isAuthenticated, loading, logout } = useAuth();
  const { selectedProperty, setSelectedProperty } = useProperties();

  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [inspectingProperty, setInspectingProperty] = useState<Property | null>(null);
  const [reportsTargetProperty, setReportsTargetProperty] = useState<Property | null>(null);

  // While restoring session from Supabase or localStorage, show loading indicator
  if (loading) {
    return (
      <div className="min-h-screen w-full bg-[#080808] text-[#F0F0F0] flex flex-col items-center justify-center font-sans">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 bg-[#3ECF8E] rounded-xl flex items-center justify-center shadow-lg shadow-[#3ECF8E]/20 text-black">
            <Building2 className="w-6 h-6 text-black animate-pulse" />
          </div>
          <div className="flex items-center gap-2 text-xs font-semibold text-[#888888]">
            <Loader2 className="w-4 h-4 animate-spin text-[#3ECF8E]" />
            <span>Restoring GIS360 workspace session...</span>
          </div>
        </div>
      </div>
    );
  }

  // If unauthenticated, show Google / Supabase Login
  if (!isAuthenticated || !user) {
    return <LoginPage />;
  }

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
    <div className="min-h-screen bg-[#080808] text-[#F0F0F0] flex flex-col font-sans selection:bg-[#3ECF8E]/30 selection:text-white">
      
      {/* Top Application Header */}
      <header className="sticky top-0 z-40 bg-[#0C0C0C]/95 backdrop-blur-md text-[#F0F0F0] border-b border-[#1F1F1F] shadow-lg shadow-black/40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          
          {/* Brand Left */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => setActiveTab('dashboard')}>
            <div className="w-9 h-9 rounded-lg bg-[#3ECF8E] flex items-center justify-center font-bold text-black shadow-md shadow-[#3ECF8E]/20">
              <Building2 className="w-5 h-5 text-black" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight text-white">Unikorn360</span>
                <span className="text-[9px] font-bold uppercase tracking-[0.15em] px-1.5 py-0.5 rounded bg-[#1A1A1A] text-[#3ECF8E] border border-[#2A2A2A]">
                  OS
                </span>
              </div>
              <div className="text-[10px] text-[#666666] tracking-wider uppercase font-medium">
                TNGIS Spatial Reconciler
              </div>
            </div>
          </div>

          {/* Center Navigation Bar */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#111111] p-1 rounded-lg border border-[#1F1F1F]">
            <button
              onClick={() => setActiveTab('dashboard')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === 'dashboard'
                  ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]'
                  : 'text-[#888888] hover:text-white hover:bg-[#161616]'
              }`}
            >
              <LayoutDashboard className="w-3.5 h-3.5" />
              <span>Dashboard</span>
            </button>

            <button
              onClick={() => setActiveTab('properties')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === 'properties'
                  ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]'
                  : 'text-[#888888] hover:text-white hover:bg-[#161616]'
              }`}
            >
              <Building2 className="w-3.5 h-3.5" />
              <span>Properties</span>
            </button>

            <button
              onClick={() => setActiveTab('gis')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === 'gis'
                  ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]'
                  : 'text-[#888888] hover:text-white hover:bg-[#161616]'
              }`}
            >
              <Map className="w-3.5 h-3.5" />
              <span>GIS Hub</span>
            </button>

            <button
              onClick={() => setActiveTab('data')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === 'data'
                  ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]'
                  : 'text-[#888888] hover:text-white hover:bg-[#161616]'
              }`}
            >
              <Database className="w-3.5 h-3.5" />
              <span>Data & Import</span>
            </button>

            <button
              onClick={() => setActiveTab('field')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === 'field'
                  ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]'
                  : 'text-[#888888] hover:text-white hover:bg-[#161616]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Field Tasks</span>
            </button>

            <button
              onClick={() => setActiveTab('reports')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === 'reports'
                  ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]'
                  : 'text-[#888888] hover:text-white hover:bg-[#161616]'
              }`}
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Reports</span>
            </button>

            <button
              onClick={() => setActiveTab('admin')}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs font-semibold transition ${
                activeTab === 'admin'
                  ? 'bg-[#1F1F1F] text-white shadow-sm border border-[#2A2A2A]'
                  : 'text-[#888888] hover:text-white hover:bg-[#161616]'
              }`}
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Admin & APIs</span>
            </button>
          </nav>

          {/* Right User & Live Status */}
          <div className="flex items-center gap-3">
            {/* TNGIS Mode Indicator */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#111111] border border-[#1F1F1F] text-[10px] font-mono text-[#888888]">
              <span className={`w-1.5 h-1.5 rounded-full ${tngisConfig.mode === 'LIVE' ? 'bg-blue-400' : 'bg-[#3ECF8E]'}`} />
              <span>TNGIS: {tngisConfig.mode}</span>
            </div>

            {/* User Profile Pill */}
            <div className="flex items-center gap-2.5 pl-2 border-l border-[#1F1F1F]">
              {(user.avatar_url || user.avatarUrl) ? (
                <img 
                  src={user.avatar_url || user.avatarUrl} 
                  alt={user.full_name || user.name || 'User'} 
                  className="w-7 h-7 rounded-full border border-[#222222] object-cover" 
                />
              ) : (
                <div className="w-7 h-7 rounded-full bg-[#1A1A1A] border border-[#2A2A2A] flex items-center justify-center font-bold text-xs text-white">
                  {(user.full_name || user.name || 'U').charAt(0)}
                </div>
              )}

              <div className="hidden md:block text-left">
                <div className="text-xs font-bold text-white truncate max-w-[120px]">{user.full_name || user.name}</div>
                <div className="text-[9px] font-mono text-[#666666] uppercase tracking-wider">{user.role}</div>
              </div>

              <button
                onClick={logout}
                title="Sign Out to Demo Login"
                className="p-1.5 text-[#666666] hover:text-red-400 rounded-md hover:bg-[#161616] transition cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>

        </div>

        {/* Mobile Navigation Row */}
        <div className="lg:hidden flex items-center gap-1 px-4 py-2 overflow-x-auto border-t border-[#1F1F1F] bg-[#0C0C0C] scrollbar-none text-xs font-semibold">
          {['dashboard', 'properties', 'gis', 'data', 'field', 'reports', 'admin'].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-3 py-1 rounded-md capitalize whitespace-nowrap ${
                activeTab === tab ? 'bg-[#1F1F1F] text-white border border-[#2A2A2A]' : 'text-[#888888]'
              }`}
            >
              {tab === 'gis' ? 'GIS Hub' : tab}
            </button>
          ))}
        </div>
      </header>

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
