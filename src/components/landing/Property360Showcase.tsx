import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Building2, 
  Map, 
  Layers, 
  Sparkles, 
  Compass, 
  ShieldAlert, 
  ExternalLink, 
  CheckCircle2, 
  AlertTriangle,
  Info,
  Navigation,
  Eye,
  FileText
} from 'lucide-react';

export const Property360Showcase: React.FC = () => {
  const { t } = useLanguage();
  const p360 = t.property360;
  const [activeTab, setActiveTab] = useState<'overview' | 'spatial' | 'ai'>('overview');

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {p360.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-4"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {p360.title}
          </h2>

          <p className="text-lg sm:text-xl text-[#334155] font-semibold mb-3">
            {p360.subtitle}
          </p>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {p360.description}
          </p>
        </div>

        {/* Major Showcase Mockup Container */}
        <div className="max-w-6xl mx-auto rounded-2xl bg-white border border-[#E2E8F0] shadow-2xl shadow-slate-200/80 overflow-hidden">
          
          {/* Mockup Header Ribbon */}
          <div className="bg-[#F8FAFC] px-6 py-3.5 border-b border-[#E2E8F0] flex items-center justify-between flex-wrap gap-3">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-[#0D9488] flex items-center justify-center font-bold text-white text-xs shadow-xs">
                360
              </div>
              <div>
                <span className="text-xs font-bold text-[#0F172A] block">
                  {p360.dossierLabel}: UK360-TN-CHN-MYL-W12-00482
                </span>
                <span className="text-[10px] font-mono text-[#64748B] font-medium">
                  Assessment Record: TN-CHN-MYL-2024-0048 • Survey No. 408/2A
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#FEF3C7] text-[#92400E] border border-[#FDE68A] text-[10px] font-mono font-bold flex items-center gap-1.5 shadow-2xs">
                <AlertTriangle className="w-3.5 h-3.5 text-[#D97706]" />
                {p360.reviewRecommended}
              </span>
              <span className="px-2.5 py-1 rounded-full bg-[#F1F5F9] text-[10px] font-mono text-[#475569] border border-[#CBD5E1] font-semibold">
                {p360.demoTag}
              </span>
            </div>
          </div>

          {/* Split 360 View */}
          <div className="grid grid-cols-1 lg:grid-cols-12 min-h-[520px]">
            
            {/* LEFT: GIS Map Canvas with Overlays */}
            <div className="lg:col-span-6 bg-[#EDF3F8] p-5 relative flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E2E8F0]">
              
              {/* GIS Map Layer Visual */}
              <div className="absolute inset-0 bg-[#EDF3F8] overflow-hidden">
                <svg className="w-full h-full opacity-60" xmlns="http://www.w3.org/2000/svg">
                  <defs>
                    <pattern id="grid360-light" width="50" height="50" patternUnits="userSpaceOnUse">
                      <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#CBD5E1" strokeWidth="0.8"/>
                    </pattern>
                  </defs>
                  <rect width="100%" height="100%" fill="url(#grid360-light)" />

                  {/* Registered Parcel Outline */}
                  <polygon points="140,110 320,80 390,260 210,290" fill="#0D9488" fillOpacity="0.18" stroke="#0D9488" strokeWidth="2" />
                  
                  {/* Built-up Observable Extension (Discrepancy) */}
                  <polygon points="210,290 390,260 430,360 250,390" fill="#F59E0B" fillOpacity="0.22" stroke="#D97706" strokeWidth="1.8" strokeDasharray="4 3" />
                  
                  {/* Adjacent Road network */}
                  <path d="M 60,380 Q 280,360 520,400" fill="none" stroke="#94A3B8" strokeWidth="8" opacity="0.6" />
                  <path d="M 60,380 Q 280,360 520,400" fill="none" stroke="#FFFFFF" strokeWidth="1.5" strokeDasharray="6 6" />
                </svg>

                {/* Spatial Pin & Indicators */}
                <div className="absolute top-[38%] left-[45%] -translate-x-1/2 -translate-y-1/2 z-10 flex flex-col items-center">
                  <div className="w-6 h-6 rounded-full bg-[#0D9488] text-white font-black text-xs flex items-center justify-center shadow-lg border-2 border-white">
                    ★
                  </div>
                  <div className="mt-1 px-2.5 py-0.5 rounded-md bg-white border border-[#0D9488] text-[10px] font-mono font-bold text-[#0F172A] shadow-xs">
                    Parcel 408/2A
                  </div>
                </div>

                {/* Unassessed Wing Indicator Tag */}
                <div className="absolute top-[62%] left-[58%] -translate-x-1/2 -translate-y-1/2 z-10">
                  <div className="px-2.5 py-1 rounded-lg bg-[#FFFBEB] border border-[#F59E0B] text-[10px] font-mono font-bold text-[#B45309] flex items-center gap-1.5 shadow-md">
                    <span className="w-2 h-2 rounded-full bg-[#F59E0B] animate-ping" />
                    +5,650 sq.ft Spatial Extension
                  </div>
                </div>
              </div>

              {/* Top Controls */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-[#CBD5E1] text-[11px] font-mono font-semibold text-[#334155] flex items-center gap-1.5 shadow-xs">
                  <Layers className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{p360.cadastralBuffer}</span>
                </div>
                <div className="px-3 py-1.5 rounded-lg bg-white/95 backdrop-blur-md border border-[#CBD5E1] text-[11px] font-mono font-bold text-[#0F766E] shadow-xs">
                  Ward 12, Zone 9
                </div>
              </div>

              {/* Bottom GIS Context Indicators */}
              <div className="relative z-10 mt-auto pt-32 space-y-2">
                <div className="p-3.5 rounded-xl bg-white/95 backdrop-blur-md border border-[#CBD5E1] text-xs space-y-1.5 shadow-sm">
                  <div className="flex items-center justify-between text-[#64748B]">
                    <span className="font-medium">{p360.nearestArterialRoad}</span>
                    <span className="text-[#0F172A] font-semibold">{p360.nearestArterialRoadVal}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#64748B]">
                    <span className="font-medium">{p360.waterbodyBuffer}</span>
                    <span className="text-[#0D9488] font-bold">{p360.waterbodyBufferVal}</span>
                  </div>
                  <div className="flex items-center justify-between text-[#64748B]">
                    <span className="font-medium">{p360.masterPlanZoning}</span>
                    <span className="text-[#0F172A] font-semibold">{p360.masterPlanZoningVal}</span>
                  </div>
                </div>
              </div>

            </div>

            {/* RIGHT: Structured Property Intelligence Dossier */}
            <div className="lg:col-span-6 bg-white p-6 flex flex-col justify-between space-y-6">
              
              {/* Property Details Grid */}
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-3">
                  <h4 className="text-sm font-bold text-[#0F172A] uppercase tracking-wider">
                    {p360.identityHeading}
                  </h4>
                  <span className="text-[10px] font-mono text-[#64748B] font-semibold">
                    Ward 12 • Mylapore
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <span className="text-[10px] text-[#64748B] uppercase block font-bold">{p360.assessmentNoLabel}</span>
                    <span className="font-mono text-[#0F172A] font-bold text-xs mt-0.5 block">TN-CHN-MYL-2024-0048</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <span className="text-[10px] text-[#64748B] uppercase block font-bold">{p360.surveyRefLabel}</span>
                    <span className="font-mono text-[#0F172A] font-bold text-xs mt-0.5 block">Survey No. 408/2A</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <span className="text-[10px] text-[#64748B] uppercase block font-bold">{p360.propertyUsageLabel}</span>
                    <span className="text-[#0F172A] font-semibold text-xs mt-0.5 block">{p360.propertyUsageVal}</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                    <span className="text-[10px] text-[#64748B] uppercase block font-bold">{p360.registeredFloorsLabel}</span>
                    <span className="text-[#0F172A] font-semibold text-xs mt-0.5 block">{p360.registeredFloorsVal}</span>
                  </div>
                </div>

                {/* Area Comparison */}
                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#64748B] font-medium">{p360.registeredBuiltUpArea}:</span>
                    <span className="font-mono font-bold text-[#0F172A]">14,200 sq.ft</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-[#64748B] font-medium">{p360.observedSpatialFootprint}:</span>
                    <span className="font-mono font-bold text-[#0D9488]">19,850 sq.ft</span>
                  </div>
                  <div className="w-full bg-[#E2E8F0] h-2 rounded-full overflow-hidden">
                    <div className="bg-[#0D9488] h-full w-[71%] rounded-full" />
                  </div>
                  <div className="text-[11px] text-[#B45309] font-bold flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#F59E0B]" />
                    {p360.areaVarianceAlert}
                  </div>
                </div>
              </div>

              {/* AI Review Card */}
              <div className="p-4 rounded-xl bg-[#EEF2FF] border border-[#C7D2FE] space-y-2.5">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#4F46E5]" />
                    <span className="text-xs font-bold text-[#3730A3]">{p360.aiReviewHeading}</span>
                  </div>
                  <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-md bg-white text-[#4338CA] border border-[#C7D2FE] font-bold">
                    {p360.reviewRecommended}
                  </span>
                </div>

                <p className="text-xs text-[#312E81] font-normal leading-relaxed">
                  "{p360.aiReviewFinding}"
                </p>

                <div className="flex items-center justify-between pt-2 border-t border-[#E0E7FF] text-[11px] text-[#4338CA]">
                  <span>{p360.synthesizedEvidence}</span>
                  <span className="text-[#4338CA] font-bold">{p360.assessorAction}</span>
                </div>
              </div>

              {/* Footer Note */}
              <div className="pt-2 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#64748B]">
                <div className="flex items-center gap-1.5">
                  <Info className="w-3.5 h-3.5 text-[#64748B]" />
                  <span>{p360.uiDemoNotice}</span>
                </div>
                <span className="font-mono text-[#0D9488] font-bold">v2.4 GeoProperty</span>
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

