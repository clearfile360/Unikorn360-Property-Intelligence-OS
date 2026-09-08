import React from 'react';
import { 
  Building2, 
  Map, 
  Layers, 
  Sparkles, 
  ShieldCheck, 
  ArrowUp,
  ExternalLink,
  Mail,
  Globe2
} from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

interface LandingFooterProps {
  onSignIn: () => void;
  onRequestPilot: () => void;
  onExplore: () => void;
}

export const LandingFooter: React.FC<LandingFooterProps> = ({
  onSignIn,
  onRequestPilot,
  onExplore,
}) => {
  const { t } = useLanguage();
  const ft = t.footer;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-[#F8FAFC] text-[#64748B] border-t border-[#E2E8F0] pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Call to Action Banner */}
        <div className="mb-16 p-8 sm:p-12 rounded-3xl bg-gradient-to-r from-[#0F766E] via-[#0D9488] to-[#14B8A6] text-white flex flex-col lg:flex-row items-center justify-between gap-8 shadow-md">
          <div className="max-w-2xl text-center lg:text-left">
            <span className="text-[10px] font-mono font-bold uppercase tracking-[0.2em] text-[#CCFBF1] block mb-2">
              {ft.bannerTag}
            </span>
            <h3 
              className="text-2xl sm:text-4xl font-serif text-white tracking-tight leading-tight"
              style={{ fontFamily: 'Georgia, serif' }}
            >
              {ft.bannerTitle}
            </h3>
            <p className="text-xs sm:text-sm text-teal-50 font-normal mt-3">
              {ft.bannerSubtitle}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-center gap-3 shrink-0">
            <button
              onClick={onRequestPilot}
              className="w-full sm:w-auto px-7 py-3.5 bg-white hover:bg-slate-50 text-[#0F766E] font-bold text-xs rounded-xl shadow-md transition cursor-pointer"
            >
              {ft.requestPilotBtn}
            </button>
            <button
              onClick={onExplore}
              className="w-full sm:w-auto px-6 py-3.5 bg-[#115E59] hover:bg-[#134E4A] text-white font-semibold text-xs rounded-xl border border-[#2DD4BF]/40 transition cursor-pointer"
            >
              {ft.exploreDemoBtn}
            </button>
          </div>
        </div>

        {/* Main Footer Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-[#E2E8F0]">
          
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3 cursor-pointer" onClick={scrollToTop}>
              <div className="w-9 h-9 rounded-xl bg-[#0D9488] flex items-center justify-center font-bold text-white shadow-xs">
                <Building2 className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-sm font-bold text-[#0F172A] block">Unikorn360 GeoProperty</span>
                <span className="text-[10px] text-[#64748B] font-mono">Unikorn360 AI Solutions</span>
              </div>
            </div>

            <p className="text-xs text-[#64748B] max-w-sm leading-relaxed">
              {ft.brandTagline}
            </p>

            <div className="flex items-center gap-2 text-xs text-[#64748B]">
              <Globe2 className="w-3.5 h-3.5 text-[#0D9488]" />
              <span className="font-mono text-[11px] font-semibold text-[#0F766E]">https://GIS360.unikorn360.com</span>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider block">
              {ft.colPlatform}
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => scrollToSection('platform')} className="hover:text-[#0D9488] transition">
                  {ft.linkPlatform}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('how-it-works')} className="hover:text-[#0D9488] transition">
                  {ft.linkMethodology}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('capabilities')} className="hover:text-[#0D9488] transition">
                  {ft.linkCapabilities}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('architecture')} className="hover:text-[#0D9488] transition">
                  {ft.linkArchitecture}
                </button>
              </li>
              <li>
                <button onClick={onExplore} className="text-[#0D9488] font-semibold hover:underline flex items-center gap-1">
                  <span>{ft.linkInteractiveWorkspace}</span>
                  <ExternalLink className="w-3 h-3" />
                </button>
              </li>
            </ul>
          </div>

          {/* Stakeholders Links */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider block">
              {ft.colUseCases}
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => scrollToSection('use-cases')} className="hover:text-[#0D9488] transition">
                  {ft.linkUlb}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('use-cases')} className="hover:text-[#0D9488] transition">
                  {ft.linkAssessment}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('use-cases')} className="hover:text-[#0D9488] transition">
                  {ft.linkRevenue}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('use-cases')} className="hover:text-[#0D9488] transition">
                  {ft.linkField}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('use-cases')} className="hover:text-[#0D9488] transition">
                  {ft.linkGis}
                </button>
              </li>
            </ul>
          </div>

          {/* Access & Legal */}
          <div className="space-y-3">
            <span className="text-xs font-bold text-[#0F172A] uppercase tracking-wider block">
              {ft.colAccessSecurity}
            </span>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={onSignIn} className="hover:text-[#0D9488] transition">
                  {ft.linkSignIn}
                </button>
              </li>
              <li>
                <button onClick={onRequestPilot} className="hover:text-[#0D9488] transition">
                  {ft.linkRequestPilot}
                </button>
              </li>
              <li>
                <button onClick={() => scrollToSection('about')} className="hover:text-[#0D9488] transition">
                  {ft.linkWhyUnikorn}
                </button>
              </li>
              <li>
                <span className="text-[11px] text-[#94A3B8]">
                  {ft.linkSecurityNotice}
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <div>
            {ft.rightsReserved.replace('{year}', new Date().getFullYear().toString())}
          </div>

          <div className="flex items-center gap-4">
            <span>{ft.location}</span>
            <button
              onClick={scrollToTop}
              className="px-3 py-1.5 rounded-lg bg-white hover:bg-slate-100 text-[#0F172A] border border-[#E2E8F0] shadow-2xs transition cursor-pointer flex items-center gap-1.5 font-medium"
            >
              <span>{ft.backToTop}</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};
