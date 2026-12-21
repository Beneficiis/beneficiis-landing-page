import { Realce } from "@/components/frase-realce";
import { ScrollReveal } from "@/components/scroll-reveal";
import { CoordenacaoAnaliseSection } from "../components/coordenacao-analise-section";
import { CoordenacaoBeneficiosSection } from "../components/coordenacao-beneficios-section";
import { CoordenacaoCustosSection } from "../components/coordenacao-custos-section";
import { CoordenacaoDestaqueSection } from "../components/coordenacao-destaque-section";
import { CoordenacaoEstruturasSection } from "../components/coordenacao-estruturas-section";
import { CoordenacaoFerramentasSection } from "../components/coordenacao-ferramentas-section";
import { CoordenacaoFinalSection } from "../components/coordenacao-final-section";
import { CoordenacaoFuncionaSection } from "../components/coordenacao-funciona-section";
import { CoordenacaoHero } from "../components/coordenacao-hero";
import { CoordenacaoIntegradaSection } from "../components/coordenacao-integrada-section";
import { Traduzir } from "@/features/idioma/components/traduzir";

export function CoordenacaoScreen() {
  return (
    <>
      <CoordenacaoHero />
      <CoordenacaoAnaliseSection />
      <CoordenacaoCustosSection />
      <CoordenacaoFuncionaSection />
      <CoordenacaoIntegradaSection />
      <CoordenacaoDestaqueSection
        id="h-diferencial"
        title={
          <Traduzir>
            O diferencial está{" "}
            <Realce tone="titulo">
              <Traduzir>em enxergar o todo.</Traduzir>
            </Realce>
          </Traduzir>
        }
        lead="Uma decisão vantajosa vai além de escolher o menor preço."
        paragraphs={[
          "A BENEFICIIS conecta informações de diferentes etapas da operação para identificar oportunidades de economia que nem sempre são percebidas em análises isoladas.",
          "Com ferramentas que se adaptam a diferentes estruturas e localidades, sua empresa ganha mais clareza para escolher os caminhos economicamente mais eficientes.",
        ]}
      />
      <CoordenacaoFerramentasSection />
      <CoordenacaoEstruturasSection />
      <CoordenacaoBeneficiosSection />
      <CoordenacaoDestaqueSection
        id="h-complexa"
        title={
          <Traduzir>
            Quanto mais complexa a operação, mais importante{" "}
            <Realce tone="titulo">
              <Traduzir>é enxergar o todo.</Traduzir>
            </Realce>
          </Traduzir>
        }
        lead="Empresas que trabalham com diferentes fornecedores, unidades, rotas e destinos precisam considerar inúmeras variáveis antes de tomar uma decisão."
        paragraphs={[
          "À medida que essas relações aumentam, também cresce a complexidade da análise.",
          "A BENEFICIIS organiza essas informações e oferece ferramentas para identificar alternativas economicamente mais vantajosas, mesmo em operações com múltiplos lugares de interesse.",
        ]}
        closing="Mais do que analisar custos, é compreender como eles se relacionam para decidir melhor."
      />
      <CoordenacaoFinalSection />
      <ScrollReveal />
    </>
  );
}
