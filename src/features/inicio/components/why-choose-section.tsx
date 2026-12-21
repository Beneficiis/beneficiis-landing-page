import { CardGrid, IconCard } from "@/components/card";
import { Section } from "@/components/section";
import { GridIcon, LayersIcon, TargetIcon, TrendIcon } from "./icons";
import { Traduzir } from "@/features/idioma/components/traduzir";

const reasons = [
  {
    icon: LayersIcon,
    title: "Análise integrada",
    text: "Diferentes custos, quantidades e informações são considerados em conjunto, proporcionando uma visão mais completa das decisões econômicas.",
  },
  {
    icon: TargetIcon,
    title: "Precisão para decidir",
    text: "Ferramentas próprias transformam dados em resultados fundamentados, reduzindo a dependência de percepções e estimativas isoladas.",
  },
  {
    icon: TrendIcon,
    title: "Benefícios econômicos claros",
    text: "As análises permitem identificar oportunidades de redução de custos, avaliar ineficiências e orientar melhorias no desempenho econômico.",
  },
  {
    icon: GridIcon,
    title: "Soluções para diferentes operações",
    text: "As ferramentas atendem empresas com uma ou várias unidades de produção ou armazenagem, além de negócios que precisam avaliar diferentes produtos ou espaços.",
  },
];

export function WhyChooseSection() {
  return (
    <Section aria-labelledby="h-why-choose">
      <div className="flex flex-col gap-espaco-12">
        <h2 data-reveal id="h-why-choose" className="h1">
          <Traduzir>
            Por que escolher a <span translate="no">BENEFICIIS</span>?
          </Traduzir>
        </h2>
        <CardGrid>
          {reasons.map(({ icon, title, text }) => (
            <IconCard data-reveal key={title} as="li" icon={icon} title={title}>
              <Traduzir>{text}</Traduzir>
            </IconCard>
          ))}
        </CardGrid>
      </div>
    </Section>
  );
}
