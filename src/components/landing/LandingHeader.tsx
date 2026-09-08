import React, { useState, useEffect } from 'react';
import { useLanguage } from '../../context/LanguageContext';
import { 
  Building2, 
  Layers, 
  ArrowRight, 
  Sparkles, 
  Compass, 
  Menu, 
  X,
  ChevronRight,
  ShieldCheck,
  Globe2
} from 'lucide-react';

interface LandingHeaderProps {
  onSignIn: () => void;
  onRequestPilot: () => void;
  onExplore: () => void;
  isAuthenticated?: boolean;
}

export const LandingHeader: React.FC<LandingHeaderProps> = ({
  onSignIn,
  onRequestPilot,
  onExplore,
  isAuthenticated = false,
}) => {
  const { language, setLanguage, t } = useLanguage();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header 
      id="landing-header"
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-white/95 backdrop-blur-md border-b border-[#E2E8F0] shadow-sm py-3' 
          : 'bg-white/85 backdrop-blur-sm border-b border-[#E2E8F0] py-3.5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        
        {/* Left Brand Identifier */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0D9488] to-[#0F766E] flex items-center justify-center font-black text-white shadow-md shadow-[#0D9488]/20 transition-transform hover:scale-105">
            <Building2 className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <div className="flex items-center gap-2">
              <span className="text-base font-bold tracking-tight text-[#0F172A]">Unikorn360</span>
              <span className="text-[10px] font-bold uppercase tracking-[0.18em] px-2 py-0.5 rounded-full bg-[#F0FDFA] text-[#0F766E] border border-[#CCFBF1]">
                {t.nav.brandTag}
              </span>
            </div>
            <span className="text-[10px] text-[#64748B] tracking-wider uppercase font-semibold">
              AI-Powered GIS Assessment Intelligence
            </span>
          </div>
        </div>

        {/* Center Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1 bg-[#F8FAFC] px-3 py-1.5 rounded-full border border-[#E2E8F0]">
          <button
            onClick={() => scrollToSection('platform')}
            className="px-3.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#0D9488] transition-colors cursor-pointer"
          >
            {t.nav.platform}
          </button>
          <button
            onClick={() => scrollToSection('how-it-works')}
            className="px-3.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#0D9488] transition-colors cursor-pointer"
          >
            {t.nav.howItWorks}
          </button>
          <button
            onClick={() => scrollToSection('capabilities')}
            className="px-3.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#0D9488] transition-colors cursor-pointer"
          >
            {t.nav.capabilities}
          </button>
          <button
            onClick={() => scrollToSection('use-cases')}
            className="px-3.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#0D9488] transition-colors cursor-pointer"
          >
            {t.nav.useCases}
          </button>
          <button
            onClick={() => scrollToSection('architecture')}
            className="px-3.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#0D9488] transition-colors cursor-pointer"
          >
            {t.nav.architecture}
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="px-3.5 py-1 text-xs font-semibold text-[#475569] hover:text-[#0D9488] transition-colors cursor-pointer"
          >
            {t.nav.about}
          </button>
        </nav>

        {/* Right Action Group */}
        <div className="hidden sm:flex items-center gap-2.5">
          {/* Bilingual Switcher */}
          <div 
            role="group"
            aria-label="Language selection" 
            className="flex items-center p-0.5 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] text-xs"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              aria-label="Switch to English language"
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer ${
                language === 'en'
                  ? 'bg-[#0D9488] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              aria-pressed={language === 'ta'}
              aria-label="தமிழுக்கு மாற்றவும் (Switch to Tamil language)"
              className={`px-2.5 py-1 rounded-md text-[11px] font-bold transition cursor-pointer font-tamil ${
                language === 'ta'
                  ? 'bg-[#0D9488] text-white shadow-sm'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            id="header-signin-btn"
            onClick={onSignIn}
            className="px-3.5 py-1.5 text-xs font-semibold text-[#0F172A] hover:text-[#0D9488] hover:bg-[#F1F5F9] rounded-lg border border-[#CBD5E1] transition cursor-pointer"
          >
            {isAuthenticated ? t.nav.enterWorkspace : t.nav.signIn}
          </button>

          <button
            id="header-pilot-btn"
            onClick={onRequestPilot}
            className="px-3.5 py-1.5 bg-[#0D9488] hover:bg-[#0F766E] text-white font-semibold text-xs rounded-lg shadow-sm hover:shadow transition-all active:scale-[0.98] flex items-center gap-1.5 cursor-pointer"
          >
            <span>{t.nav.requestPilot}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Mobile Hamburger Toggle & Compact Lang Toggle */}
        <div className="lg:hidden flex items-center gap-2">
          {/* Mobile Language Switcher */}
          <div 
            role="group"
            aria-label="Language selection" 
            className="flex items-center p-0.5 rounded-lg bg-[#F1F5F9] border border-[#E2E8F0] text-xs"
          >
            <button
              type="button"
              onClick={() => setLanguage('en')}
              aria-pressed={language === 'en'}
              aria-label="Switch to English"
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                language === 'en' ? 'bg-[#0D9488] text-white' : 'text-[#64748B]'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => setLanguage('ta')}
              aria-pressed={language === 'ta'}
              aria-label="தமிழுக்கு மாற்றவும்"
              className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                language === 'ta' ? 'bg-[#0D9488] text-white' : 'text-[#64748B]'
              }`}
            >
              தமிழ்
            </button>
          </div>

          <button
            onClick={onSignIn}
            className="px-2.5 py-1 text-xs font-semibold text-[#0F172A] bg-[#F1F5F9] rounded-md border border-[#CBD5E1]"
          >
            {isAuthenticated ? 'App' : t.nav.signIn}
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 text-[#475569] hover:text-[#0F172A] rounded-md bg-[#F1F5F9] border border-[#E2E8F0]"
            aria-label="Toggle Navigation"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white border-b border-[#E2E8F0] px-4 py-4 space-y-3 shadow-lg animate-in fade-in slide-in-from-top-2">
          <div className="flex flex-col space-y-1">
            <button
              onClick={() => scrollToSection('platform')}
              className="text-left py-2 px-3 text-sm font-medium text-[#334155] hover:text-[#0D9488] hover:bg-[#F8FAFC] rounded-md"
            >
              {t.nav.platform}
            </button>
            <button
              onClick={() => scrollToSection('how-it-works')}
              className="text-left py-2 px-3 text-sm font-medium text-[#334155] hover:text-[#0D9488] hover:bg-[#F8FAFC] rounded-md"
            >
              {t.nav.howItWorks}
            </button>
            <button
              onClick={() => scrollToSection('capabilities')}
              className="text-left py-2 px-3 text-sm font-medium text-[#334155] hover:text-[#0D9488] hover:bg-[#F8FAFC] rounded-md"
            >
              {t.nav.capabilities}
            </button>
            <button
              onClick={() => scrollToSection('use-cases')}
              className="text-left py-2 px-3 text-sm font-medium text-[#334155] hover:text-[#0D9488] hover:bg-[#F8FAFC] rounded-md"
            >
              {t.nav.useCases}
            </button>
            <button
              onClick={() => scrollToSection('architecture')}
              className="text-left py-2 px-3 text-sm font-medium text-[#334155] hover:text-[#0D9488] hover:bg-[#F8FAFC] rounded-md"
            >
              {t.nav.architecture}
            </button>
            <button
              onClick={() => scrollToSection('about')}
              className="text-left py-2 px-3 text-sm font-medium text-[#334155] hover:text-[#0D9488] hover:bg-[#F8FAFC] rounded-md"
            >
              {t.nav.about}
            </button>
          </div>

          <div className="pt-3 border-t border-[#E2E8F0] flex flex-col gap-2">
            <button
              onClick={onRequestPilot}
              className="w-full py-2.5 bg-[#0D9488] text-white font-bold text-xs rounded-lg text-center flex items-center justify-center gap-2 shadow-sm"
            >
              <span>{t.nav.requestPilot}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onExplore}
              className="w-full py-2.5 bg-[#F8FAFC] text-[#0F172A] font-semibold text-xs rounded-lg border border-[#CBD5E1] text-center hover:bg-[#F1F5F9]"
            >
              {t.hero.ctaExplore}
            </button>
          </div>
        </div>
      )}
    </header>
  );
};

