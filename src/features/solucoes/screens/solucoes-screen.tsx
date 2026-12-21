import { ScrollReveal } from "@/components/scroll-reveal";
import { SolucoesBeneficiosSection } from "../components/solucoes-beneficios-section";
import { SolucoesFinalSection } from "../components/solucoes-final-section";
import { SolucoesHero } from "../components/solucoes-hero";

export function SolucoesScreen() {
  return (
    <>
      <SolucoesHero />
      <SolucoesBeneficiosSection />
      <SolucoesFinalSection />
      <ScrollReveal />
    </>
  );
}
