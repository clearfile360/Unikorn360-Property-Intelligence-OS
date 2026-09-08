import React from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Map, 
  Layers, 
  Sparkles, 
  Database, 
  UserCheck, 
  Compass, 
  Activity,
  CheckCircle2
} from 'lucide-react';

export const TrustStrip: React.FC = () => {
  const { t } = useLanguage();
  const caps = t.trustStrip.capabilities;

  const capabilities = [
    { label: caps.tngis, icon: Map, color: 'text-[#0D9488]', bg: 'bg-[#F0FDFA]', border: 'border-[#CCFBF1]' },
    { label: caps.gisLayers, icon: Layers, color: 'text-[#0284C7]', bg: 'bg-[#F0F9FF]', border: 'border-[#BAE6FD]' },
    { label: caps.spatialAnalysis, icon: Compass, color: 'text-[#0F766E]', bg: 'bg-[#F0FDFA]', border: 'border-[#CCFBF1]' },
    { label: caps.propertyData, icon: Database, color: 'text-[#059669]', bg: 'bg-[#ECFDF5]', border: 'border-[#A7F3D0]' },
    { label: caps.aiReview, icon: Sparkles, color: 'text-[#4F46E5]', bg: 'bg-[#EEF2FF]', border: 'border-[#C7D2FE]' },
    { label: caps.fieldVerification, icon: UserCheck, color: 'text-[#2563EB]', bg: 'bg-[#EFF6FF]', border: 'border-[#BFDBFE]' },
  ];

  return (
    <section className="bg-white border-b border-[#E2E8F0] py-7">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Subtle Statement */}
          <div className="text-center md:text-left">
            <p className="text-xs sm:text-sm font-semibold text-[#475569] tracking-wide">
              {t.trustStrip.statement}
            </p>
          </div>

          {/* Capability Chips */}
          <div className="flex items-center flex-wrap justify-center gap-2 sm:gap-2.5">
            {capabilities.map((item, idx) => {
              const Icon = item.icon;
              return (
                <div
                  key={idx}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full ${item.bg} border ${item.border} text-xs font-semibold text-[#1E293B] shadow-2xs hover:shadow-xs transition`}
                >
                  <Icon className={`w-3.5 h-3.5 ${item.color}`} />
                  <span>{item.label}</span>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};

