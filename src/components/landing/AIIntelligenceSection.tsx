import React from 'react';
import { 
  Sparkles, 
  ShieldCheck, 
  UserCheck, 
  AlertCircle, 
  CheckCircle2, 
  FileText, 
  Scale,
  BrainCircuit,
  Eye,
  Info
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const AIIntelligenceSection: React.FC = () => {
  const { t } = useLanguage();
  const ai = t.aiIntelligence;

  const principleIcons = [BrainCircuit, Eye, UserCheck];
  const principleColors = ['text-[#0D9488]', 'text-[#4F46E5]', 'text-[#0284C7]'];

  return (
    <section className="py-20 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#EEF2FF] border border-[#C7D2FE] text-[10px] font-bold text-[#4338CA] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {ai.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {ai.headlinePart1}{' '}
            <span className="italic text-[#4F46E5]">{ai.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal mb-6">
            {ai.description}
          </p>

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#334155] shadow-xs">
            <Scale className="w-3.5 h-3.5 text-[#4F46E5]" />
            <span>{ai.statutoryDisclaimer}</span>
          </div>
        </div>

        {/* 2-Column Presentation: Principles on Left, Authentic AI Card on Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: AI Operational Principles */}
          <div className="lg:col-span-6 space-y-4">
            {ai.principles.map((pr, idx) => {
              const Icon = principleIcons[idx] || BrainCircuit;
              const color = principleColors[idx] || 'text-[#0D9488]';
              return (
                <div key={idx} className="p-6 rounded-2xl bg-[#F8FAFC] hover:bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] transition-all space-y-3 shadow-2xs hover:shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className={`w-9 h-9 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-center ${color} shadow-2xs`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <h3 className="text-base font-bold text-[#0F172A]">
                      {pr.title}
                    </h3>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {pr.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right: Authentic Example AI Card */}
          <div className="lg:col-span-6 p-6 sm:p-8 rounded-2xl bg-[#EEF2FF] border border-[#C7D2FE] shadow-lg shadow-indigo-100/70 space-y-6">
            
            <div className="flex items-center justify-between border-b border-[#E0E7FF] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-white border border-[#C7D2FE] flex items-center justify-center text-[#4F46E5] shadow-2xs">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#1E1B4B] block">{ai.cardHeading}</span>
                  <span className="text-[10px] font-mono text-[#4338CA] font-medium">{ai.cardSub}</span>
                </div>
              </div>

              <span className="text-[10px] font-mono font-bold px-3 py-1 rounded-full bg-white text-[#4338CA] border border-[#C7D2FE] shadow-2xs">
                {ai.statusBadge}
              </span>
            </div>

            {/* Finding */}
            <div className="space-y-1.5">
              <div className="text-[10px] font-mono text-[#4338CA] uppercase font-bold tracking-wider">
                {ai.findingLabel}
              </div>
              <p className="text-xs sm:text-sm text-[#312E81] font-normal leading-relaxed">
                {ai.findingText}
              </p>
            </div>

            {/* Evidence Breakdown */}
            <div className="space-y-2 pt-2 border-t border-[#E0E7FF]">
              <div className="text-[10px] font-mono text-[#4338CA] uppercase font-bold tracking-wider">
                {ai.synthesizedEvidenceLabel}
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                <div className="p-3 rounded-xl bg-white border border-[#C7D2FE] space-y-1">
                  <span className="text-[10px] text-[#4338CA] block font-bold">{ai.ev1Title}</span>
                  <span className="text-[#0F172A] text-[11px] font-mono font-semibold">{ai.ev1Val}</span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-[#C7D2FE] space-y-1">
                  <span className="text-[10px] text-[#4338CA] block font-bold">{ai.ev2Title}</span>
                  <span className="text-[#0F172A] text-[11px] font-mono font-semibold">{ai.ev2Val}</span>
                </div>

                <div className="p-3 rounded-xl bg-white border border-[#C7D2FE] space-y-1">
                  <span className="text-[10px] text-[#4338CA] block font-bold">{ai.ev3Title}</span>
                  <span className="text-[#0F172A] text-[11px] font-mono font-semibold">{ai.ev3Val}</span>
                </div>
              </div>
            </div>

            {/* Confidence & Action */}
            <div className="grid grid-cols-2 gap-3 pt-2 border-t border-[#E0E7FF] text-xs">
              <div className="p-3 rounded-xl bg-white border border-[#C7D2FE]">
                <span className="text-[10px] text-[#64748B] uppercase font-bold block">{ai.assessorConfidence}</span>
                <span className="text-[#0F172A] font-mono font-bold text-sm mt-0.5 block">{ai.assessorConfidenceVal}</span>
              </div>

              <div className="p-3 rounded-xl bg-white border border-[#C7D2FE]">
                <span className="text-[10px] text-[#64748B] uppercase font-bold block">{ai.recommendedAction}</span>
                <span className="text-[#4338CA] font-bold text-xs mt-0.5 block">{ai.recommendedActionVal}</span>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-[#4338CA] flex items-center gap-1.5 font-medium">
              <Info className="w-3.5 h-3.5 text-[#4F46E5]" />
              <span>{ai.advisoryNotice}</span>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
