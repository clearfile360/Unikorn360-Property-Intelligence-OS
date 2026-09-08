import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Building2, 
  Map, 
  Layers, 
  Sparkles, 
  ArrowRight, 
  ShieldAlert, 
  ShieldCheck, 
  Compass, 
  CheckCircle2, 
  Eye, 
  Navigation,
  Database,
  ExternalLink,
  ChevronRight,
  TrendingUp,
  SlidersHorizontal,
  Info
} from 'lucide-react';

interface HeroSectionProps {
  onExplore: () => void;
  onRequestPilot: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onExplore, onRequestPilot }) => {
  const { t } = useLanguage();
  const [selectedParcelKey, setSelectedParcelKey] = useState<'p1' | 'p2' | 'p3'>('p1');
  const [activeLayer, setActiveLayer] = useState<'cadastral' | 'satellite' | 'zoning'>('cadastral');

  const selectedParcel = t.hero.demoParcels[selectedParcelKey];

  const surveyNumbers: Record<'p1' | 'p2' | 'p3', { surveyNo: string; assessmentNo: string }> = {
    p1: { surveyNo: '408/2A', assessmentNo: 'TN-CHN-MYL-2024-0089' },
    p2: { surveyNo: '112/4C', assessmentNo: 'TN-CHN-ADY-2024-0412' },
    p3: { surveyNo: '89/1B', assessmentNo: 'TN-KPM-AMB-2024-1102' }
  };

  return (
    <section className="relative pt-12 pb-20 lg:pt-20 lg:pb-28 overflow-hidden border-b border-[#E2E8F0] geo-contour-bg">
      
      {/* Background Spatial Grid Pattern */}
      <div className="absolute inset-0 pointer-events-none geo-grid-pattern opacity-60" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main Hero Copy Box */}
        <div className="text-center max-w-4xl mx-auto mb-12 lg:mb-16">
          
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[11px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-[#0D9488] animate-pulse" />
            {t.hero.eyebrow}
          </div>

          {/* Main Headline */}
          <h1 
            className="text-4xl sm:text-6xl lg:text-7xl font-serif text-[#0F172A] leading-[1.08] tracking-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {t.hero.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{t.hero.headlineAccent}</span>
          </h1>

          {/* Secondary Subtitle */}
          <p className="text-lg sm:text-xl font-semibold text-[#334155] mb-4">
            {t.hero.subtitle}
          </p>

          {/* Descriptive Scope */}
          <p className="text-sm sm:text-base text-[#64748B] font-normal max-w-3xl mx-auto leading-relaxed mb-8">
            {t.hero.description}
          </p>

          {/* Action CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              id="hero-explore-btn"
              onClick={onExplore}
              className="w-full sm:w-auto px-8 py-3.5 bg-[#0D9488] hover:bg-[#0F766E] text-white font-bold text-sm rounded-xl shadow-md shadow-[#0D9488]/20 hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer group"
            >
              <span>{t.hero.ctaExplore}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              id="hero-pilot-btn"
              onClick={onRequestPilot}
              className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-[#F8FAFC] text-[#0F172A] font-semibold text-sm rounded-xl border border-[#CBD5E1] hover:border-[#0D9488] shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{t.hero.ctaPilot}</span>
              <ChevronRight className="w-4 h-4 text-[#64748B]" />
            </button>
          </div>

        </div>

        {/* Realistic GIS Application Representation */}
        <div className="relative max-w-6xl mx-auto rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl shadow-slate-200/80 overflow-hidden">
          
          {/* Mockup Window Control Bar */}
          <div className="bg-[#F8FAFC] px-4 py-3 border-b border-[#E2E8F0] flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#EF4444]/80" />
              <div className="w-3 h-3 rounded-full bg-[#F59E0B]/80" />
              <div className="w-3 h-3 rounded-full bg-[#10B981]/80" />
              <span className="text-[11px] font-mono text-[#64748B] ml-2 font-medium">
                app.unikorn360.com/geoproperty/spatial-reconciliation
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px] font-mono text-[#475569]">
              <span className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#0D9488]" />
                {t.hero.tngisConnectorsActive}
              </span>
              <span className="hidden md:inline px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1] text-[10px] font-bold">
                {t.hero.demoSimulation}
              </span>
            </div>
          </div>

          {/* Interactive Parcel Picker Pill Bar */}
          <div className="bg-[#FFFFFF] px-4 py-2.5 border-b border-[#E2E8F0] flex items-center justify-between flex-wrap gap-2">
            <div className="flex items-center gap-1.5 text-xs text-[#475569]">
              <Compass className="w-3.5 h-3.5 text-[#0D9488]" />
              <span className="font-semibold text-[#0F172A]">{t.hero.selectDemoParcel}</span>
            </div>
            
            <div className="flex items-center gap-1.5">
              {(['p1', 'p2', 'p3'] as const).map((key) => {
                const item = t.hero.demoParcels[key];
                const meta = surveyNumbers[key];
                return (
                  <button
                    key={key}
                    onClick={() => setSelectedParcelKey(key)}
                    className={`px-3 py-1 rounded-lg text-xs font-semibold transition cursor-pointer ${
                      selectedParcelKey === key
                        ? 'bg-[#0D9488] text-white shadow-sm'
                        : 'bg-[#F1F5F9] text-[#475569] hover:text-[#0F172A] border border-[#E2E8F0]'
                    }`}
                  >
                    {meta.surveyNo} • {item.name.split(' (')[0]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Split Workspace View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[480px]">
            
            {/* Left Column: Simulated GIS Map Canvas */}
            <div className="lg:col-span-7 bg-[#F1F5F9] p-4 relative flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
              
              {/* GIS Map Layer Overlays */}
              <div className="absolute inset-0 bg-[#EDF3F8] overflow-hidden">
                {/* Cadastral Vector Grid Lines */}
                <svg className="w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid-light" width="60" height="60" patternUnits="userSpaceOnUse">
                      <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#CBD5E1" strokeWidth="0.8"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid-light)" />
                  
                  {/* Cadastral Parcels Boundaries */}
                  <polygon points="120,80 280,60 340,220 180,260" fill="#0D9488" fillOpacity="0.18" stroke="#0D9488" strokeWidth="2" />
                  <polygon points="280,60 480,40 520,180 340,220" fill="#3B82F6" fillOpacity="0.12" stroke="#2563EB" strokeWidth="1.5" strokeDasharray="4 2" />
                  <polygon points="180,260 340,220 310,380 140,360" fill="#F59E0B" fillOpacity="0.12" stroke="#D97706" strokeWidth="1.5" />
                  
                  {/* Road Network Corridor */}
                  <path d="M 40,320 Q 240,300 560,340" fill="none" stroke="#94A3B8" strokeWidth="8" opacity="0.6" />
                  <path d="M 40,320 Q 240,300 560,340" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 6" />
                </svg>

                {/* Pulsing Active Property Marker */}
                <div className="absolute top-[42%] left-[40%] -translate-x-1/2 -translate-y-1/2 z-20 flex flex-col items-center pointer-events-none">
                  <div className="relative flex items-center justify-center">
                    <div className="w-8 h-8 rounded-full bg-[#0D9488]/30 animate-ping absolute" />
                    <div className="w-6 h-6 rounded-full bg-[#0D9488] border-2 border-white flex items-center justify-center shadow-lg text-white font-black text-[10px]">
                      ★
                    </div>
                  </div>
                  <div className="mt-1.5 px-3 py-1 rounded-lg bg-white/95 border border-[#0D9488] text-[10px] font-mono font-bold text-[#0F172A] whitespace-nowrap shadow-md">
                    Survey {surveyNumbers[selectedParcelKey].surveyNo} • {selectedParcel.variance}
                  </div>
                </div>
              </div>

              {/* Map Canvas Floating Controls */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="flex items-center gap-1.5 bg-white/95 backdrop-blur-md px-3 py-1 rounded-lg border border-[#CBD5E1] text-[11px] font-mono font-semibold text-[#334155] shadow-xs">
                  <Layers className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{t.hero.cadastralOverlay}</span>
                </div>

                <div className="flex items-center gap-1 bg-white/95 backdrop-blur-md p-1 rounded-lg border border-[#CBD5E1] shadow-xs">
                  <button 
                    onClick={() => setActiveLayer('cadastral')}
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold transition ${activeLayer === 'cadastral' ? 'bg-[#0D9488] text-white' : 'text-[#64748B] hover:text-[#0F172A]'}`}
                  >
                    {t.hero.cadastral}
                  </button>
                  <button 
                    onClick={() => setActiveLayer('satellite')}
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold transition ${activeLayer === 'satellite' ? 'bg-[#0D9488] text-white' : 'text-[#64748B] hover:text-[#0F172A]'}`}
                  >
                    {t.hero.satellite}
                  </button>
                  <button 
                    onClick={() => setActiveLayer('zoning')}
                    className={`px-2.5 py-0.5 rounded text-[10px] font-mono font-bold transition ${activeLayer === 'zoning' ? 'bg-[#0D9488] text-white' : 'text-[#64748B] hover:text-[#0F172A]'}`}
                  >
                    {t.hero.zoning}
                  </button>
                </div>
              </div>

              {/* Map Bottom Metadata Overlay */}
              <div className="relative z-10 mt-auto pt-20">
                <div className="p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-[#CBD5E1] text-xs space-y-1.5 shadow-sm">
                  <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                    <span className="font-medium">{t.hero.spatialCoordinates}</span>
                    <span className="font-mono font-bold text-[#0F172A]">13.0338° N, 80.2678° E</span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-[#64748B]">
                    <span className="font-medium">{t.hero.administrativeBoundary}</span>
                    <span className="text-[#0D9488] font-bold">{selectedParcel.location}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column: Property 360 & AI Intelligence Panel */}
            <div className="lg:col-span-5 bg-white p-6 flex flex-col justify-between space-y-5">
              
              {/* Property Header */}
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-mono font-bold text-[#0D9488] uppercase tracking-wider block mb-1">
                      {t.hero.assessmentRecord} #{surveyNumbers[selectedParcelKey].assessmentNo}
                    </span>
                    <h3 className="text-base font-bold text-[#0F172A] leading-snug">
                      {selectedParcel.name}
                    </h3>
                  </div>
                  <span className="text-[10px] px-2.5 py-0.5 rounded-full bg-[#F1F5F9] border border-[#CBD5E1] text-[#475569] font-mono font-semibold">
                    UK360-ID
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 mt-3 pt-3 border-t border-[#E2E8F0] text-xs">
                  <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <div className="text-[10px] text-[#64748B] uppercase font-bold">{t.hero.registeredArea}</div>
                    <div className="text-[#0F172A] font-mono font-bold text-sm mt-0.5">{selectedParcel.builtUpSqft}</div>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1]">
                    <div className="text-[10px] text-[#0F766E] uppercase font-bold">{t.hero.gisFootprint}</div>
                    <div className="text-[#0D9488] font-mono font-bold text-sm mt-0.5">{selectedParcel.gisFootprintSqft}</div>
                  </div>
                </div>
              </div>

              {/* AI Review Card */}
              <div className="p-4 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#4F46E5]" />
                    <span className="text-xs font-bold text-[#3730A3]">{t.hero.aiAssessmentReview}</span>
                  </div>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-md bg-white text-[#4338CA] border border-[#C7D2FE]">
                    {selectedParcel.aiStatus}
                  </span>
                </div>

                <p className="text-xs text-[#312E81] font-normal leading-relaxed">
                  {selectedParcel.finding}
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#E0E7FF] text-[11px] text-[#4338CA]">
                  <span>{t.hero.aiConfidence} <strong className="text-[#1E1B4B]">{selectedParcel.aiConfidence}</strong></span>
                  <span className="text-[#4338CA] font-bold">{t.hero.recommended} {t.hero.fieldVerification}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2 pt-2 border-t border-[#E2E8F0]">
                <button
                  onClick={onExplore}
                  className="w-full py-2.5 bg-[#0F172A] hover:bg-[#0D9488] text-white font-bold text-xs rounded-xl transition-colors flex items-center justify-center gap-2 cursor-pointer group shadow-sm"
                >
                  <span>{t.hero.launchDossier}</span>
                  <ExternalLink className="w-3.5 h-3.5 group-hover:scale-110 transition-transform" />
                </button>
                <div className="text-center text-[10px] text-[#64748B]">
                  {t.hero.simulationNotice}
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

