import { ButtonLink } from "@/components/button";
import { NumberedCard, NumberedCardGrid } from "@/components/numbered-card";
import { Section } from "@/components/section";
import { responsiveLinkClass } from "./responsive-link";
import { Traduzir } from "@/features/idioma/components/traduzir";

const steps = [
  {
    title: "Integramos informações",
    text: "Consideramos diferentes variáveis econômicas e operacionais que influenciam as decisões da sua empresa.",
  },
  {
    title: "Analisamos as possibilidades",
    text: "Utilizamos ferramentas próprias para avaliar custos, quantidades, rotas e indicadores de desempenho econômico.",
  },
  {
    title: "Apresentamos resultados",
    text: "Fornecemos análises que ajudam a identificar alternativas mais vantajosas e orientar decisões com maior precisão.",
  },
];

export function HowItWorksSection() {
  return (
    <Section aria-labelledby="h-how-it-works" className="md:py-espaco-32!">
      <div className="flex flex-col gap-espaco-12">
        <h2 data-reveal id="h-how-it-works" className="max-w-161 h1">
          <Traduzir>
            Como transformamos informações em decisões melhores?
          </Traduzir>
        </h2>
        <NumberedCardGrid>
          {steps.map(({ title, text }, i) => (
            <NumberedCard
              key={title}
              index={String(i + 1).padStart(2, "0")}
              title={title}
              description={[text]}
            />
          ))}
        </NumberedCardGrid>
        <div className="flex flex-wrap items-center justify-between gap-espaco-6">
          <p
            data-reveal
            className="m-0 max-w-[40ch] font-display text-lg leading-[26px] font-medium text-titulo-destaque sm:text-[22px] sm:leading-[30px]"
          >
            <Traduzir>
              Porque decidir melhor começa por compreender o todo.
            </Traduzir>
          </p>
          <ButtonLink
            href="/planos"
            variant="texto"
            size="lg"
            className={responsiveLinkClass}
          >
            <Traduzir>Conheça nossos planos</Traduzir>
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
