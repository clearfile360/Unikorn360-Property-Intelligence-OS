import React from 'react';
import { 
  Database, 
  MapPin, 
  Compass, 
  Sparkles, 
  UserCheck, 
  ArrowRight,
  CheckCircle2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const HowItWorksSection: React.FC = () => {
  const { t } = useLanguage();
  const hw = t.howItWorks;

  const stepIcons = [Database, MapPin, Compass, Sparkles, UserCheck];

  return (
    <section id="how-it-works" className="py-20 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {hw.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {hw.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{hw.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {hw.description}
          </p>
        </div>

        {/* 5-Step Process Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
          {hw.steps.map((st, idx) => {
            const Icon = stepIcons[idx] || Database;
            return (
              <div
                key={idx}
                className="p-6 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] hover:border-[#0D9488]/40 shadow-2xs hover:shadow-md transition-all flex flex-col justify-between group relative"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span 
                      className="text-3xl font-serif text-[#94A3B8] group-hover:text-[#0D9488] transition-colors font-bold"
                      style={{ fontFamily: 'Georgia, serif' }}
                    >
                      {st.num}
                    </span>
                    <div className="w-9 h-9 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] group-hover:scale-110 transition-transform shadow-xs">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <h3 className="text-base font-bold text-[#0F172A] mb-2 group-hover:text-[#0D9488] transition-colors">
                    {st.title}
                  </h3>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {st.desc}
                  </p>
                </div>

                <div className="mt-6 pt-3 border-t border-[#E2E8F0] text-[11px] font-mono text-[#64748B] flex items-center gap-1 font-semibold">
                  <span>{hw.phasePrefix} {st.num}</span>
                  <ArrowRight className="w-3 h-3 text-[#94A3B8] group-hover:text-[#0D9488] transition-colors ml-auto" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
