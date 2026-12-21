import { ScrollReveal } from "@/components/scroll-reveal";
import { transicoes } from "../api/solucoes-data";
import { SolucoesBeneficiosSection } from "../components/solucoes-beneficios-section";
import { SolucoesFinalSection } from "../components/solucoes-final-section";
import { SolucoesHero } from "../components/solucoes-hero";
import { SolucoesPerguntasSection } from "../components/solucoes-perguntas-section";
import { SolucoesTransicaoSection } from "../components/solucoes-transicao-section";

export function SolucoesScreen() {
  return (
    <>
      <SolucoesHero />
      <SolucoesPerguntasSection />
      <SolucoesTransicaoSection dados={transicoes.perguntas} />
      <SolucoesBeneficiosSection />
      <SolucoesTransicaoSection dados={transicoes.resultados} />
      <SolucoesFinalSection />
      <ScrollReveal />
    </>
  );
}
