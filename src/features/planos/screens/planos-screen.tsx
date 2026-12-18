import { ScrollReveal } from "@/components/scroll-reveal";
import { PlanosAnalisesSection } from "../components/planos-analises-section";
import { PlanosComparacaoSection } from "../components/planos-comparacao-section";
import { PlanosExperimenteSection } from "../components/planos-experimente-section";
import { PlanosFinalSection } from "../components/planos-final-section";
import { PlanosHero } from "../components/planos-hero";
import { PlanosListaSection } from "../components/planos-lista-section";

export function PlanosScreen() {
  return (
    <>
      <PlanosHero />
      <PlanosListaSection />
      <PlanosComparacaoSection />
      <PlanosExperimenteSection />
      <PlanosAnalisesSection />
      <PlanosFinalSection />
      <ScrollReveal />
    </>
  );
}
