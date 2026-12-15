import React from "react";
import { HeroSection } from "../components/sections/HeroSection";
import { ServiceStrip } from "../components/sections/ServiceStrip";
import { ServicesOfferSection } from "../components/sections/ServicesOfferSection";
import { PossibilitiesSection } from "../components/sections/PossibilitiesSection";
import { HowItWorksSection } from "../components/sections/HowItWorksSection";
import { DashboardSection } from "../components/sections/DashboardSection";
import { ClaritySection } from "../components/sections/ClaritySection";
import { CtaBannerSection } from "../components/sections/CtaBannerSection";

export const HomePage: React.FC = () => {
  return (
    <>
      <HeroSection />
      <ServiceStrip />
      <ServicesOfferSection />
      <PossibilitiesSection />
      <HowItWorksSection />
      <DashboardSection />
      <ClaritySection />
      <CtaBannerSection />
    </>
  );
};
