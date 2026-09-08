import React from 'react';
import { 
  BarChart3, 
  TrendingUp, 
  PieChart, 
  Layers, 
  CheckCircle2, 
  AlertTriangle, 
  Clock, 
  ShieldCheck,
  Building2,
  FileText
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export const AnalyticsSection: React.FC = () => {
  const { t } = useLanguage();
  const an = t.analytics;

  return (
    <section className="py-20 lg:py-28 bg-[#F8FAFC] border-b border-[#E2E8F0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F0FDFA] border border-[#CCFBF1] text-[10px] font-bold text-[#0F766E] uppercase tracking-[0.2em] mb-4 shadow-2xs">
            {an.eyebrow}
          </div>
          
          <h2 
            className="text-3xl sm:text-5xl font-serif text-[#0F172A] tracking-tight leading-tight mb-6"
            style={{ fontFamily: 'Georgia, serif' }}
          >
            {an.headlinePart1}{' '}
            <span className="italic text-[#0D9488]">{an.headlineAccent}</span>
          </h2>

          <p className="text-[#64748B] text-sm sm:text-base leading-relaxed font-normal">
            {an.description}
          </p>
        </div>

        {/* Analytics Dashboard Mockup Frame */}
        <div className="max-w-6xl mx-auto rounded-3xl bg-white border border-[#E2E8F0] p-6 sm:p-8 shadow-sm space-y-8">
          
          {/* Header Bar */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between pb-4 border-b border-[#E2E8F0] gap-3">
            <div>
              <h3 className="text-base font-bold text-[#0F172A] flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#0D9488]" />
                {an.dashboardTitle}
              </h3>
              <span className="text-xs text-[#64748B]">
                {an.circleSub}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="px-3 py-1 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1] text-[10px] font-mono font-bold shadow-2xs">
                {an.demoPreviewTag}
              </span>
            </div>
          </div>

          {/* 4 Core KPI Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* KPI 1 */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 shadow-2xs">
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="text-xs font-semibold">{an.kpis.kpi1Title}</span>
                <Building2 className="w-4 h-4 text-[#64748B]" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0F172A] font-mono">1,248</div>
              <div className="text-[11px] text-[#0D9488] flex items-center gap-1 font-semibold">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>{an.kpis.kpi1Sub}</span>
              </div>
            </div>

            {/* KPI 2 */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 shadow-2xs">
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="text-xs font-semibold">{an.kpis.kpi2Title}</span>
                <Layers className="w-4 h-4 text-[#0D9488]" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0D9488] font-mono">1,180</div>
              <div className="text-[11px] text-[#64748B] font-medium">
                {an.kpis.kpi2Sub}
              </div>
            </div>

            {/* KPI 3 */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 shadow-2xs">
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="text-xs font-semibold">{an.kpis.kpi3Title}</span>
                <AlertTriangle className="w-4 h-4 text-[#D97706]" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-[#D97706] font-mono">214</div>
              <div className="text-[11px] text-[#B45309] font-medium">
                {an.kpis.kpi3Sub}
              </div>
            </div>

            {/* KPI 4 */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 shadow-2xs">
              <div className="flex items-center justify-between text-[#64748B]">
                <span className="text-xs font-semibold">{an.kpis.kpi4Title}</span>
                <Clock className="w-4 h-4 text-[#0284C7]" />
              </div>
              <div className="text-2xl sm:text-3xl font-bold text-[#0284C7] font-mono">86</div>
              <div className="text-[11px] text-[#64748B] font-medium">
                {an.kpis.kpi4Sub}
              </div>
            </div>

          </div>

          {/* 4 Detailed Breakdown Modules */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            
            {/* Module 1: Assessment Status */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
              <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider block">
                {an.modules.m1Title}
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m1Row1}</span>
                  <span className="font-mono text-[#0F172A] font-bold">964 (77%)</span>
                </div>
                <div className="w-full bg-[#E2E8F0] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#0D9488] h-full w-[77%]" />
                </div>

                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m1Row2}</span>
                  <span className="font-mono text-[#D97706] font-bold">214 (17%)</span>
                </div>
                <div className="w-full bg-[#E2E8F0] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#F59E0B] h-full w-[17%]" />
                </div>

                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m1Row3}</span>
                  <span className="font-mono text-[#0284C7] font-bold">70 (6%)</span>
                </div>
                <div className="w-full bg-[#E2E8F0] h-2 rounded-full overflow-hidden">
                  <div className="bg-[#38BDF8] h-full w-[6%]" />
                </div>
              </div>
            </div>

            {/* Module 2: Verification Status */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
              <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider block">
                {an.modules.m2Title}
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m2Row1}</span>
                  <span className="font-mono text-[#0D9488] font-bold">880</span>
                </div>
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m2Row2}</span>
                  <span className="font-mono text-[#0284C7] font-bold">86</span>
                </div>
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m2Row3}</span>
                  <span className="font-mono text-[#0F172A] font-bold">182</span>
                </div>
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m2Row4}</span>
                  <span className="font-mono text-[#64748B] font-bold">100</span>
                </div>
              </div>
            </div>

            {/* Module 3: GIS Coverage */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
              <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider block">
                {an.modules.m3Title}
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m3Row1}</span>
                  <span className="font-mono text-[#0D9488] font-bold">94.5%</span>
                </div>
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m3Row2}</span>
                  <span className="font-mono text-[#0F172A] font-bold">91.2%</span>
                </div>
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m3Row3}</span>
                  <span className="font-mono text-[#0F172A] font-bold">98.0%</span>
                </div>
                <div className="flex justify-between items-center text-[#475569]">
                  <span>{an.modules.m3Row4}</span>
                  <span className="font-mono text-[#0F172A] font-bold">100%</span>
                </div>
              </div>
            </div>

            {/* Module 4: Review Priority */}
            <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
              <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider block">
                {an.modules.m4Title}
              </span>
              <div className="space-y-2 text-xs">
                <div className="flex justify-between items-center text-[#DC2626]">
                  <span className="font-medium">{an.modules.m4Row1}</span>
                  <span className="font-mono font-bold">42</span>
                </div>
                <div className="flex justify-between items-center text-[#D97706]">
                  <span className="font-medium">{an.modules.m4Row2}</span>
                  <span className="font-mono font-bold">118</span>
                </div>
                <div className="flex justify-between items-center text-[#64748B]">
                  <span className="font-medium">{an.modules.m4Row3}</span>
                  <span className="font-mono font-bold">54</span>
                </div>
                <div className="flex justify-between items-center text-[#0D9488]">
                  <span className="font-medium">{an.modules.m4Row4}</span>
                  <span className="font-mono font-bold">1,034</span>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
