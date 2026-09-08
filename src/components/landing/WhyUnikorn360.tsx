import React from 'react';
import { 
  Map, 
  Sparkles, 
  UserCheck, 
  CheckCircle2, 
  ShieldCheck, 
  Building2,
  Award
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const WhyUnikorn360: React.FC = () => {
  const { t } = useLanguage();
  const why = t.whyUnikorn360;

  const pilIcons = [Map, Sparkles, UserCheck];
  const pilColors = ['text-[#0D9488]', 'text-[#4F46E5]', 'text-[#0284C7]'];

  return (
    <section id="about" className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {why.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {why.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{why.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {why.description}
          </p>
        </div>

        {/* 3 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {why.pillars.map((pil, idx) => {
            const Icon = pilIcons[idx] || Map;
            const color = pilColors[idx] || 'text-[#0D9488]';
            return (
              <div
                key={idx}
                className="p-8 rounded-3xl bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between space-y-6 relative overflow-hidden group"
              >
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span 
                      className="text-4xl font-serif text-[#CBD5E1] group-hover:text-[#0D9488] transition-colors font-bold"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      {pil.num}
                    </span>
                    <div className="w-12 h-12 rounded-2xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center shadow-xs">
                      <Icon className={`w-6 h-6 ${color}`} />
                    </div>
                  </div>

                  <h3 className="text-xl font-bold text-[#0F172A] mb-1">
                    {pil.title}
                  </h3>

                  <div className={`text-xs font-bold ${color} mb-4`}>
                    {pil.subtitle}
                  </div>

                  <p className="text-xs sm:text-sm text-[#64748B] leading-relaxed">
                    {pil.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-[#E2E8F0] flex items-center justify-between text-xs text-[#64748B] font-medium">
                  <span>{why.corePrinciple}</span>
                  <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
