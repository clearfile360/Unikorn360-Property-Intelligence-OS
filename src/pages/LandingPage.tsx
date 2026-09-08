import React, { useState } from 'react';
import { LandingHeader } from '../components/landing/LandingHeader';
import { HeroSection } from '../components/landing/HeroSection';
import { TrustStrip } from '../components/landing/TrustStrip';
import { ProblemSection } from '../components/landing/ProblemSection';
import { PlatformWorkflow } from '../components/landing/PlatformWorkflow';
import { Property360Showcase } from '../components/landing/Property360Showcase';
import { GISIntelligenceSection } from '../components/landing/GISIntelligenceSection';
import { PropertyDataSection } from '../components/landing/PropertyDataSection';
import { AIIntelligenceSection } from '../components/landing/AIIntelligenceSection';
import { FieldVerificationSection } from '../components/landing/FieldVerificationSection';
import { StreetViewPreviewSection } from '../components/landing/StreetViewPreviewSection';
import { AnalyticsSection } from '../components/landing/AnalyticsSection';
import { HowItWorksSection } from '../components/landing/HowItWorksSection';
import { UseCasesSection } from '../components/landing/UseCasesSection';
import { ArchitectureSection } from '../components/landing/ArchitectureSection';
import { WhyUnikorn360 } from '../components/landing/WhyUnikorn360';
import { DataDisclaimer } from '../components/landing/DataDisclaimer';
import { PilotRequestModal } from '../components/landing/PilotRequestModal';
import { LandingFooter } from '../components/landing/LandingFooter';

interface LandingPageProps {
  onSignIn: () => void;
  onExplore: () => void;
  isAuthenticated?: boolean;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onSignIn,
  onExplore,
  isAuthenticated = false,
}) => {
  const [pilotModalOpen, setPilotModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] font-sans selection:bg-[#0D9488]/20 selection:text-[#0F172A]">
      
      {/* 1. Global Navigation Header */}
      <LandingHeader
        onSignIn={onSignIn}
        onRequestPilot={() => setPilotModalOpen(true)}
        onExplore={onExplore}
        isAuthenticated={isAuthenticated}
      />

      {/* 2. Hero Section with Interactive Application Simulation */}
      <HeroSection
        onExplore={onExplore}
        onRequestPilot={() => setPilotModalOpen(true)}
      />

      {/* 3. Trust & Infrastructure Strip */}
      <TrustStrip />

      {/* 4. Problem Framing: Property Assessment is a Location Problem */}
      <ProblemSection />

      {/* 5. Platform Overview: 8-Step Lifecycle */}
      <PlatformWorkflow />

      {/* 6. Property 360 Feature Showcase */}
      <Property360Showcase />

      {/* 7. GIS Intelligence & TNGIS Connectors */}
      <GISIntelligenceSection />

      {/* 8. Property Data Ingestion Pipeline */}
      <PropertyDataSection />

      {/* 9. AI Intelligence: Explainable Decision Support */}
      <AIIntelligenceSection />

      {/* 10. Field Verification: Turning Digital Intelligence to Ground Action */}
      <FieldVerificationSection />

      {/* 11. Street View & Visual Context */}
      <StreetViewPreviewSection />

      {/* 12. Portfolio Analytics Dashboard */}
      <AnalyticsSection />

      {/* 13. How It Works (5-Stage Summary) */}
      <HowItWorksSection />

      {/* 14. Stakeholder Use Cases */}
      <UseCasesSection />

      {/* 15. Architecture & Security Stack */}
      <ArchitectureSection />

      {/* 16. Why Unikorn360 (Three Pillars) */}
      <WhyUnikorn360 />

      {/* 17. Data Availability & Regulatory Governance Disclaimer */}
      <DataDisclaimer />

      {/* 18. Footer & Call to Action */}
      <LandingFooter
        onSignIn={onSignIn}
        onRequestPilot={() => setPilotModalOpen(true)}
        onExplore={onExplore}
      />

      {/* Interactive Pilot Request Modal */}
      <PilotRequestModal
        isOpen={pilotModalOpen}
        onClose={() => setPilotModalOpen(false)}
      />

    </div>
  );
};
export default LandingPage;
