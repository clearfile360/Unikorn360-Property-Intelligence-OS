import React from 'react';
import { 
  Smartphone, 
  MapPin, 
  Camera, 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck, 
  UserCheck, 
  FileCheck2, 
  Clock, 
  WifiOff, 
  Navigation 
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const FieldVerificationSection: React.FC = () => {
  const { t } = useLanguage();
  const fv = t.fieldVerification;

  const stepIcons = [ShieldCheck, UserCheck, Navigation, Camera, CheckCircle2, Smartphone, FileCheck2];

  const capIcons = [Camera, WifiOff, FileCheck2];
  const capColors = ['text-[#0284C7]', 'text-[#D97706]', 'text-[#0D9488]'];

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {fv.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {fv.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{fv.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {fv.description}
          </p>
        </div>

        {/* 7-Stage Workflow Pipeline */}
        <div className="p-6 rounded-2xl bg-white border border-[#E2E8F0] shadow-sm mb-12 overflow-x-auto">
          <div className="flex items-center justify-between min-w-[720px] gap-2">
            {fv.workflowSteps.map((st, idx) => {
              const Icon = stepIcons[idx] || ShieldCheck;
              return (
                <React.Fragment key={idx}>
                  <div className="flex flex-col items-center text-center p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex-1 shadow-2xs">
                    <div className="w-8 h-8 rounded-lg bg-[#F0FDFA] border border-[#CCFBF1] flex items-center justify-center text-[#0D9488] mb-2 shadow-2xs">
                      <Icon className="w-4 h-4" />
                    </div>
                    <span className="text-xs font-bold text-[#0F172A] whitespace-nowrap">{st.label}</span>
                    <span className="text-[10px] text-[#64748B] mt-0.5">{st.desc}</span>
                  </div>
                  {idx < fv.workflowSteps.length - 1 && (
                    <ArrowRight className="w-4 h-4 text-[#CBD5E1] shrink-0" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

        {/* Mobile Field Survey Device Simulation */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left: Key Mobile Capabilities */}
          <div className="lg:col-span-6 space-y-4">
            {fv.capabilities.map((cap, idx) => {
              const Icon = capIcons[idx] || Camera;
              const color = capColors[idx] || 'text-[#0284C7]';
              return (
                <div key={idx} className="p-5 rounded-2xl bg-white border border-[#E2E8F0] hover:border-[#CBD5E1] shadow-2xs hover:shadow-xs transition-all space-y-2">
                  <div className="flex items-center gap-2 text-sm font-bold text-[#0F172A]">
                    <Icon className={`w-4 h-4 ${color}`} />
                    <span>{cap.title}</span>
                  </div>
                  <p className="text-xs text-[#64748B] leading-relaxed">
                    {cap.desc}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Right: Mobile Screen Simulation */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="w-full max-w-sm rounded-[36px] bg-[#0F172A] p-3 border-4 border-[#334155] shadow-2xl shadow-slate-300">
              
              {/* Phone Screen Notch & Status */}
              <div className="rounded-[28px] bg-white p-5 border border-[#E2E8F0] space-y-4">
                
                <div className="flex items-center justify-between text-[11px] font-mono text-[#64748B] border-b border-[#E2E8F0] pb-2 font-medium">
                  <span>{fv.mobileScreen.taskHeader}</span>
                  <span className="text-[#0D9488] font-bold">{fv.mobileScreen.gpsLock}</span>
                </div>

                <div>
                  <span className="text-[10px] text-[#64748B] uppercase font-bold">{fv.mobileScreen.assignedProperty}</span>
                  <div className="text-xs font-bold text-[#0F172A]">{fv.mobileScreen.address}</div>
                  <div className="text-[10px] font-mono text-[#0D9488] font-semibold">{fv.mobileScreen.surveyWard}</div>
                </div>

                {/* Field Checkpoints Checklist */}
                <div className="space-y-2 text-xs">
                  <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between text-[#1E293B]">
                    <span>{fv.mobileScreen.chk1Label}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-[10px] font-mono font-bold">{fv.mobileScreen.chk1Val}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between text-[#1E293B]">
                    <span>{fv.mobileScreen.chk2Label}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] text-[10px] font-mono font-bold">{fv.mobileScreen.chk2Val}</span>
                  </div>
                  <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] flex items-center justify-between text-[#1E293B]">
                    <span>{fv.mobileScreen.chk3Label}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1] text-[10px] font-mono font-bold">{fv.mobileScreen.chk3Val}</span>
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-[#F0FDFA] border border-[#CCFBF1] text-center shadow-xs">
                  <span className="text-xs font-bold text-[#0F766E] block">{fv.mobileScreen.submitBtn}</span>
                  <div className="text-[10px] text-[#115E59] font-medium mt-0.5">{fv.mobileScreen.officerSign}</div>
                </div>

              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
