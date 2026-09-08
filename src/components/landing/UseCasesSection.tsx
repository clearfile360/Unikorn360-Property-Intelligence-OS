import React from 'react';
import { 
  Building2, 
  Scale, 
  TrendingUp, 
  Map, 
  UserCheck, 
  Building,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const UseCasesSection: React.FC = () => {
  const { t } = useLanguage();
  const ucData = t.useCases;

  const roleIcons = [Building2, Scale, TrendingUp, Map, UserCheck, Building];

  return (
    <section id="use-cases" className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {ucData.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {ucData.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{ucData.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {ucData.description}
          </p>
        </div>

        {/* 6 Use Case Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {ucData.roles.map((uc, idx) => {
            const Icon = roleIcons[idx] || Building2;
            return (
              <div
                key={idx}
                className="p-6 sm:p-8 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] group-hover:scale-105 transition-transform shadow-2xs">
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] font-mono text-[#64748B] font-bold uppercase px-2.5 py-1 rounded-full bg-[#F1F5F9] border border-[#E2E8F0]">
                      {ucData.roleTailored}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-[#0F172A] mb-1 group-hover:text-[#0D9488] transition-colors">
                    {uc.title}
                  </h3>

                  <span className="text-[11px] text-[#0D9488] font-semibold block mb-3">
                    {uc.audience}
                  </span>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {uc.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E2E8F0] flex items-center justify-between text-[11px] text-[#64748B] font-medium">
                  <span>{ucData.operationalModule}</span>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
