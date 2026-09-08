import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Database, 
  FileSpreadsheet, 
  Network, 
  Layers, 
  ArrowRight, 
  CheckCircle2, 
  Sparkles, 
  ShieldCheck, 
  Server
} from 'lucide-react';

export const PropertyDataSection: React.FC = () => {
  const { t } = useLanguage();
  const pd = t.propertyData;

  const sourceIcons = [
    Network,
    FileSpreadsheet,
    Database,
    Server
  ];

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {pd.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {pd.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{pd.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {pd.description}
          </p>
        </div>

        {/* 4 Ingestion Vectors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {pd.sources.map((src, idx) => {
            const Icon = sourceIcons[idx] || Database;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] shadow-2xs hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] mb-4 shadow-2xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-sm font-bold text-[#0F172A] mb-2">{src.title}</h3>
                  <p className="text-xs text-[#64748B] leading-relaxed">{src.desc}</p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] text-[#64748B] flex items-center gap-1.5 font-medium">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#0D9488]" />
                  <span>{pd.authorizedIngestion}</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Visual Pipeline Bar: Property Dataset -> Data Normalization -> GIS Matching -> Property Intelligence */}
        <div className="p-8 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm">
          <div className="text-center mb-8">
            <span className="text-[11px] font-mono text-[#64748B] font-bold uppercase tracking-widest block">
              {pd.pipelineTag}
            </span>
            <h3 className="text-lg font-bold text-[#0F172A] mt-1">
              {pd.pipelineTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
            {pd.stages.map((stg, idx) => {
              const isLast = idx === pd.stages.length - 1;
              return (
                <div 
                  key={idx} 
                  className={`p-4 rounded-xl border text-center space-y-2 relative transition-all ${
                    isLast 
                      ? 'bg-[#F0FDFA] border-2 border-[#0D9488] shadow-xs' 
                      : 'bg-[#F8FAFC] border-[#E2E8F0]'
                  }`}
                >
                  <div className={`text-[10px] font-mono uppercase font-bold ${isLast ? 'text-[#0F766E]' : 'text-[#64748B]'}`}>
                    {stg.stage}
                  </div>
                  <div className={`font-bold text-sm ${isLast ? 'text-[#0D9488]' : 'text-[#0F172A]'}`}>
                    {stg.title}
                  </div>
                  <div className={`text-[11px] ${isLast ? 'text-[#115E59]' : 'text-[#64748B]'}`}>
                    {stg.desc}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};

