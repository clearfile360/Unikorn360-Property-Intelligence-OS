import React from 'react';
import { 
  Server, 
  Layers, 
  Database, 
  Sparkles, 
  ShieldCheck, 
  Smartphone, 
  BarChart3, 
  ArrowDown, 
  Lock, 
  Globe2,
  Workflow
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const ArchitectureSection: React.FC = () => {
  const { t } = useLanguage();
  const arch = t.architecture;

  const layerIcons = [
    [Database, Globe2, Server],
    [Workflow, Layers],
    [Sparkles, ShieldCheck],
    [Smartphone, BarChart3, Lock]
  ];

  const layerColors = [
    { text: 'text-[#0D9488]', border: 'border-[#E2E8F0]', bg: 'bg-[#F8FAFC]', subCardBorder: 'border-[#E2E8F0]' },
    { text: 'text-[#0284C7]', border: 'border-[#E2E8F0]', bg: 'bg-[#F8FAFC]', subCardBorder: 'border-[#E2E8F0]' },
    { text: 'text-[#4F46E5]', border: 'border-[#C7D2FE]', bg: 'bg-[#EEF2FF]', subCardBorder: 'border-[#C7D2FE]' },
    { text: 'text-[#0F766E]', border: 'border-[#CCFBF1]', bg: 'bg-[#F0FDFA]', subCardBorder: 'border-[#CCFBF1]' }
  ];

  return (
    <section id="architecture" className="py-20 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {arch.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {arch.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{arch.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {arch.description}
          </p>
        </div>

        {/* Technical Architecture Stack Diagram */}
        <div className="max-w-5xl mx-auto space-y-3">
          {arch.layers.map((layer, layerIdx) => {
            const color = layerColors[layerIdx] || layerColors[0];
            const icons = layerIcons[layerIdx] || [Server, Database, Workflow];
            
            return (
              <React.Fragment key={layerIdx}>
                {layerIdx > 0 && (
                  <div className="flex justify-center py-1">
                    <ArrowDown className="w-4 h-4 text-[#94A3B8]" />
                  </div>
                )}

                <div className={`p-6 rounded-2xl border ${color.bg} ${color.border} shadow-xs`}>
                  <div className="flex items-center justify-between mb-4">
                    <span className={`text-xs font-mono font-bold uppercase tracking-wider ${color.text}`}>
                      {layer.layerTag}
                    </span>
                    <span className="text-[10px] font-mono text-[#475569] font-bold px-3 py-1 rounded-full bg-white border border-[#E2E8F0] shadow-2xs">
                      {layer.badge}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                    {layer.cards.map((card, cardIdx) => {
                      const Icon = icons[cardIdx] || Server;
                      return (
                        <div key={cardIdx} className={`p-4 rounded-xl bg-white border ${color.subCardBorder} shadow-2xs space-y-1`}>
                          <div className="font-bold text-[#0F172A] flex items-center gap-2">
                            <Icon className={`w-4 h-4 ${color.text}`} />
                            <span>{card.title}</span>
                          </div>
                          <div className="text-[11px] text-[#64748B] leading-relaxed">{card.desc}</div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </React.Fragment>
            );
          })}
        </div>

      </div>
    </section>
  );
};
