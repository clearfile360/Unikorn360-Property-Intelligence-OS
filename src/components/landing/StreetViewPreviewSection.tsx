import React from 'react';
import { 
  Eye, 
  MapPin, 
  Compass, 
  Layers, 
  Info, 
  CheckCircle2, 
  Camera, 
  ShieldAlert,
  Building
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const StreetViewPreviewSection: React.FC = () => {
  const { t } = useLanguage();
  const sv = t.streetView;

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {sv.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {sv.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{sv.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal mb-6">
            {sv.description}
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#334155] shadow-xs">
            <Info className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>{sv.disclaimerNote}</span>
          </div>
        </div>

        {/* 3-Way Context Visual: GIS Location + Street View + Property Dossier */}
        <div className="max-w-6xl mx-auto rounded-3xl bg-[#F8FAFC] border border-[#E2E8F0] p-6 sm:p-8 shadow-sm">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            
            {/* 1. GIS Location Card */}
            <div className="lg:col-span-4 p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex flex-col justify-between space-y-4">
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-mono text-[#0F766E] uppercase font-bold flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#0D9488]" />
                    {sv.card1.tag}
                  </span>
                  <span className="text-[10px] font-mono text-[#64748B] font-semibold bg-[#F1F5F9] px-2 py-0.5 rounded">Ward 12</span>
                </div>
                
                <h4 className="text-sm font-bold text-[#0F172A] mb-2">
                  {sv.card1.title}
                </h4>
                
                <p className="text-xs text-[#64748B] leading-relaxed">
                  {sv.card1.desc}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] text-[#475569] space-y-1.5">
                <div className="flex justify-between">
                  <span>{sv.card1.matchLabel}</span>
                  <span className="text-[#0D9488] font-bold">{sv.card1.matchVal}</span>
                </div>
                <div className="flex justify-between">
                  <span>{sv.card1.streetTypeLabel}</span>
                  <span className="text-[#0F172A] font-semibold">{sv.card1.streetTypeVal}</span>
                </div>
              </div>
            </div>

            {/* 2. Street View Imagery Simulation */}
            <div className="lg:col-span-5 rounded-2xl bg-[#0F172A] border border-[#334155] p-4 relative overflow-hidden flex flex-col justify-between min-h-[250px] shadow-md">
              
              {/* Simulated Street View Backdrop */}
              <div className="absolute inset-0 opacity-30 bg-[radial-gradient(#38BDF8_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
              
              <div className="relative z-10 flex items-center justify-between">
                <span className="text-xs font-mono text-[#2DD4BF] uppercase font-bold flex items-center gap-1.5 bg-[#1E293B]/90 px-3 py-1 rounded-full border border-[#334155] shadow-xs">
                  <Camera className="w-3.5 h-3.5" />
                  {sv.card2.tag}
                </span>
                <span className="text-[10px] font-mono bg-[#1E293B]/90 px-2.5 py-1 rounded text-[#94A3B8] border border-[#334155]">
                  {sv.card2.panTilt}
                </span>
              </div>

              {/* Center Inspection HUD Crosshair */}
              <div className="relative z-10 my-auto text-center py-6">
                <div className="inline-block p-4 rounded-2xl bg-[#1E293B]/90 border border-[#2DD4BF]/40 backdrop-blur-sm shadow-md">
                  <Building className="w-8 h-8 text-[#2DD4BF]" />
                </div>
                <div className="mt-2 text-xs font-mono text-white bg-[#1E293B]/90 px-3 py-1 rounded-full inline-block border border-[#334155]">
                  {sv.card2.hudLabel}
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between text-[10px] font-mono text-[#94A3B8] bg-[#1E293B]/95 p-2.5 rounded-xl border border-[#334155]">
                <span>{sv.card2.heading}</span>
                <span>{sv.card2.pitch}</span>
                <span className="text-[#2DD4BF] font-bold">{sv.card2.subjectStatus}</span>
              </div>

            </div>

            {/* 3. Property Dossier Synthesis */}
            <div className="lg:col-span-3 p-5 rounded-2xl bg-white border border-[#E2E8F0] shadow-2xs flex flex-col justify-between space-y-4">
              <div>
                <span className="text-xs font-mono text-[#D97706] uppercase font-bold flex items-center gap-1.5 mb-3">
                  <Eye className="w-3.5 h-3.5" />
                  {sv.card3.tag}
                </span>
                
                <h4 className="text-sm font-bold text-[#0F172A] mb-2">
                  {sv.card3.title}
                </h4>

                <p className="text-xs text-[#64748B] leading-relaxed">
                  {sv.card3.desc}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-[11px] text-[#475569] space-y-1.5">
                <div className="flex justify-between">
                  <span>{sv.card3.auditStatusLabel}</span>
                  <span className="text-[#D97706] font-bold">{sv.card3.auditStatusVal}</span>
                </div>
                <div className="flex justify-between">
                  <span>{sv.card3.routeLabel}</span>
                  <span className="text-[#0F172A] font-semibold">{sv.card3.routeVal}</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
