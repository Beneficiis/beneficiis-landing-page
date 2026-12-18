import { CtaSection } from "@/components/cta-section";
import { ScrollReveal } from "@/components/scroll-reveal";
import { EssenceSection } from "@/features/inicio/components/essence-section";
import { HomeHero } from "@/features/inicio/components/home-hero";
import { HowItWorksSection } from "@/features/inicio/components/how-it-works-section";
import { ServicesSection } from "@/features/inicio/components/services-section";
import { SolutionsSection } from "@/features/inicio/components/solutions-section";
import { WhyChooseSection } from "@/features/inicio/components/why-choose-section";

export default function Home() {
  return (
    <>
      <HomeHero />
      <ServicesSection />
      <WhyChooseSection />
      <SolutionsSection />
      <HowItWorksSection />
      <EssenceSection />
      <CtaSection image="/images/home/call-to-action.jpg" />
      <ScrollReveal />
    </>
  );
}
