import { ScrollReveal } from "@/components/scroll-reveal";
import { ApplicationsSection } from "../components/applications-section";
import { BenefitsSection } from "../components/benefits-section";
import { ClaritySection } from "../components/clarity-section";
import { DifferentialSection } from "../components/differential-section";
import { HowItWorksSection } from "../components/how-it-works-section";
import { NumbersStorySection } from "../components/numbers-story-section";
import { SpecificationClosingSection } from "../components/specification-closing-section";
import { SpecificationHero } from "../components/specification-hero";
import { ToolSection } from "../components/tool-section";

export function SpecificationScreen() {
  return (
    <>
      <SpecificationHero />
      <ClaritySection />
      <NumbersStorySection />
      <HowItWorksSection />
      <DifferentialSection />
      <ToolSection />
      <ApplicationsSection />
      <BenefitsSection />
      <SpecificationClosingSection />
      <ScrollReveal />
    </>
  );
}
