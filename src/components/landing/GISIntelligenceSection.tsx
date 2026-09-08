import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Map, 
  Layers, 
  Compass, 
  Navigation, 
  Search, 
  SlidersHorizontal, 
  Eye, 
  CheckCircle2, 
  Activity,
  Globe2,
  Maximize2
} from 'lucide-react';

export const GISIntelligenceSection: React.FC = () => {
  const { t } = useLanguage();
  const gis = t.gisIntelligence;

  const gisIcons = [
    Globe2,
    Layers,
    Maximize2,
    Compass,
    Navigation,
    Search,
    SlidersHorizontal
  ];

  return (
    <section id="capabilities" className="py-20 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {gis.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {gis.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{gis.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal mb-6">
            {gis.description}
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#334155] shadow-xs">
            <Map className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>{gis.tngisIntegrationNote}</span>
          </div>
        </div>

        {/* Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {gis.features.map((feat, idx) => {
            const Icon = gisIcons[idx] || Layers;
            return (
              <div 
                key={idx}
                className="p-6 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] transition-all flex flex-col justify-between group shadow-2xs hover:shadow-sm"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] mb-4 group-hover:scale-105 transition-transform shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  
                  <h3 className="text-base font-bold text-[#0F172A] mb-2 group-hover:text-[#0D9488] transition-colors">
                    {feat.title}
                  </h3>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {feat.desc}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#64748B] font-medium">
                  <span>{gis.spatialConnector}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
                </div>
              </div>
            );
          })}

          {/* TNGIS Integration Card */}
          <div className="p-6 rounded-2xl bg-[#F0FDFA] border border-[#CCFBF1] flex flex-col justify-between shadow-xs">
            <div>
              <div className="w-10 h-10 rounded-xl bg-white border border-[#99F6E4] flex items-center justify-center text-[#0D9488] mb-4 shadow-2xs">
                <Globe2 className="w-5 h-5" />
              </div>

              <h3 className="text-base font-bold text-[#0F172A] mb-2">
                {gis.tngisCardTitle}
              </h3>

              <p className="text-xs text-[#115E59] leading-relaxed font-normal">
                {gis.tngisCardDesc}
              </p>
            </div>

            <div className="mt-4 pt-3 border-t border-[#CCFBF1] text-[10px] text-[#0F766E] font-mono font-semibold">
              {gis.tngisCardFootnote}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

