import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  FileText, 
  Map, 
  FolderArchive, 
  UserCheck, 
  AlertTriangle, 
  ArrowDown, 
  CheckCircle2, 
  Building2, 
  Sparkles,
  Layers
} from 'lucide-react';

export const ProblemSection: React.FC = () => {
  const { t } = useLanguage();
  const prob = t.problem;

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E2E8F0] text-[10px] font-bold text-[#64748B] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {prob.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {prob.headlinePart1}{' '}
            <span className="italic text-[#EA580C]">{prob.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {prob.description}
          </p>
        </div>

        {/* Fragmented Workflow Visual Comparison */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: The Fragmented Reality */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white border border-[#FED7AA] space-y-6 relative overflow-hidden shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#C2410C] uppercase tracking-wider flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4 text-[#EA580C]" />
                {prob.fragmentedTitle}
              </span>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#FFF7ED] text-[#C2410C] border border-[#FFEDD5] font-semibold">
                {prob.disconnected}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="p-3.5 rounded-xl bg-[#FFFBF7] border border-[#FFEDD5] space-y-1">
                <div className="flex items-center gap-2 text-[#7C2D12] font-semibold">
                  <FileText className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>{prob.propertyRecords}</span>
                </div>
                <p className="text-[11px] text-[#9A3412] leading-snug">{prob.propertyRecordsDesc}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFFBF7] border border-[#FFEDD5] space-y-1">
                <div className="flex items-center gap-2 text-[#7C2D12] font-semibold">
                  <Map className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>{prob.gisData}</span>
                </div>
                <p className="text-[11px] text-[#9A3412] leading-snug">{prob.gisDataDesc}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFFBF7] border border-[#FFEDD5] space-y-1">
                <div className="flex items-center gap-2 text-[#7C2D12] font-semibold">
                  <FolderArchive className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>{prob.documents}</span>
                </div>
                <p className="text-[11px] text-[#9A3412] leading-snug">{prob.documentsDesc}</p>
              </div>

              <div className="p-3.5 rounded-xl bg-[#FFFBF7] border border-[#FFEDD5] space-y-1">
                <div className="flex items-center gap-2 text-[#7C2D12] font-semibold">
                  <UserCheck className="w-3.5 h-3.5 text-[#EA580C]" />
                  <span>{prob.fieldNotes}</span>
                </div>
                <p className="text-[11px] text-[#9A3412] leading-snug">{prob.fieldNotesDesc}</p>
              </div>
            </div>

            <div className="pt-4 border-t border-[#FED7AA] text-center">
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#FFF7ED] border border-[#FED7AA] text-xs text-[#C2410C] font-mono font-medium">
                <span>{prob.fragmentedResult}</span>
              </div>
            </div>
          </div>

          {/* Center Connector / Transition */}
          <div className="lg:col-span-2 flex flex-col items-center justify-center text-center py-4 lg:py-0">
            <div className="w-11 h-11 rounded-full bg-white border border-[#CBD5E1] flex items-center justify-center text-[#0D9488] shadow-md">
              <ArrowDown className="w-5 h-5 lg:-rotate-90 text-[#0D9488]" />
            </div>
            <span className="text-[10px] font-mono uppercase text-[#64748B] font-bold tracking-widest mt-2">
              {t.problem.integratedBadge}
            </span>
          </div>

          {/* Right: The GeoProperty Solution */}
          <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-white border border-[#CCFBF1] space-y-6 relative overflow-hidden shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-mono font-bold text-[#0F766E] uppercase tracking-wider flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#0D9488]" />
                {t.problem.solutionTitle}
              </span>
              <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1] font-semibold">
                {t.problem.connectedBadge}
              </span>
            </div>

            <h3 
              className="text-xl sm:text-2xl font-serif text-[#0F172A] leading-snug"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {t.problem.solutionQuote}
            </h3>

            <p className="text-xs sm:text-sm text-[#475569] font-normal leading-relaxed">
              {t.problem.solutionDesc}
            </p>

            <div className="space-y-2.5 pt-2 border-t border-[#E2E8F0] text-xs">
              <div className="flex items-center gap-2.5 text-[#1E293B] font-medium">
                <div className="w-2 h-2 rounded-full bg-[#0D9488]" />
                <span>{t.problem.benefit1}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#1E293B] font-medium">
                <div className="w-2 h-2 rounded-full bg-[#0D9488]" />
                <span>{t.problem.benefit2}</span>
              </div>
              <div className="flex items-center gap-2.5 text-[#1E293B] font-medium">
                <div className="w-2 h-2 rounded-full bg-[#0D9488]" />
                <span>{t.problem.benefit3}</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};

