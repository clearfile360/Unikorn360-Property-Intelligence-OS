import React, { useState } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  MapPin, 
  Layers, 
  Compass, 
  GitCompare, 
  Sparkles, 
  AlertCircle, 
  UserCheck, 
  FileCheck2,
  ChevronRight,
  ArrowRight
} from 'lucide-react';

export const PlatformWorkflow: React.FC = () => {
  const { t } = useLanguage();
  const wf = t.workflow;
  const [activeStep, setActiveStep] = useState<number>(0);

  const stepIcons = [
    MapPin,
    Layers,
    Compass,
    GitCompare,
    Sparkles,
    AlertCircle,
    UserCheck,
    FileCheck2
  ];

  return (
    <section id="platform" className="py-20 lg:py-28 bg-white border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4">
            {wf.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {wf.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{wf.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {wf.description}
          </p>
        </div>

        {/* 8-Step Grid Process Visualization */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {wf.steps.map((item, idx) => {
            const Icon = stepIcons[idx] || MapPin;
            const isSelected = activeStep === idx;
            return (
              <div
                key={idx}
                onClick={() => setActiveStep(idx)}
                className={`p-6 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between relative group ${
                  isSelected
                    ? 'bg-white border-2 border-[#0D9488] shadow-md ring-2 ring-[#0D9488]/10'
                    : 'bg-[#F8FAFC] hover:bg-white border-[#E2E8F0] hover:border-[#CBD5E1] shadow-2xs hover:shadow-xs'
                }`}
              >
                {/* Step Top Bar */}
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl font-serif font-bold text-[#94A3B8] group-hover:text-[#0D9488] transition-colors" style={{ fontFamily: 'Georgia, serif' }}>
                      {item.step}
                    </span>
                    <div className={`w-9 h-9 rounded-xl flex items-center justify-center border transition-colors ${
                      isSelected ? 'bg-[#0D9488] text-white border-[#0D9488]' : 'bg-white text-[#0D9488] border-[#E2E8F0] group-hover:border-[#CCFBF1]'
                    }`}>
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  <span className="text-[10px] font-mono font-bold text-[#0F766E] uppercase tracking-wider block mb-1">
                    {item.tag}
                  </span>

                  <h3 className="text-base font-bold text-[#0F172A] mb-2 group-hover:text-[#0D9488] transition-colors">
                    {item.title}
                  </h3>

                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {item.desc}
                  </p>
                </div>

                {/* Step Detail Footer */}
                <div className="mt-4 pt-3 border-t border-[#E2E8F0] text-[11px] text-[#64748B] font-medium">
                  {item.details}
                </div>
              </div>
            );
          })}
        </div>

        {/* Workflow Summary Strip */}
        <div className="mt-12 p-5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#475569]">
          <div className="flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-[#0D9488]" />
            <span className="font-semibold text-[#1E293B]">{wf.configurableAcross}</span>
          </div>
          <div className="flex items-center gap-2 font-mono text-[#0F172A] text-[11px] font-semibold">
            <span>{wf.continuousLifecycle}</span>
            <ChevronRight className="w-3.5 h-3.5 text-[#0D9488]" />
            <span className="text-[#0D9488] font-bold">{wf.auditableRecord}</span>
          </div>
        </div>

      </div>
    </section>
  );
};

