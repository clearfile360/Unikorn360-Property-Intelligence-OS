import React from 'react';
import { Info, ShieldAlert, FileText, CheckCircle2 } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const DataDisclaimer: React.FC = () => {
  const { t } = useLanguage();
  const disc = t.dataDisclaimer;

  return (
    <section className="bg-white border-b border-[#E2E8F0] py-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="p-6 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] shrink-0 mt-0.5 shadow-2xs">
              <Info className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-[#0F172A] mb-1">
                {disc.title}
              </h4>
              <p className="text-xs text-[#64748B] leading-relaxed max-w-4xl">
                {disc.description}
              </p>
            </div>
          </div>

          <div className="shrink-0 flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#E2E8F0] text-[11px] font-mono font-semibold text-[#0F766E] shadow-2xs">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#0D9488]" />
            <span>{disc.badge}</span>
          </div>

        </div>

      </div>
    </section>
  );
};
