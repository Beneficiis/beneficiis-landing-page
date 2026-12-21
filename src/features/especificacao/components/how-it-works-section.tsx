import { Card } from "@/components/card";
import { Section } from "@/components/section";
import { paragraph, sectionHeader } from "./text-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

const analyses = [
  {
    title: "Análise de produtos",
    paragraphs: [
      "São considerados os custos e os preços de venda de pelo menos dois produtos.",
      "A partir dessas informações, a ferramenta calcula índices que permitem comparar seu desempenho econômico e identificar possíveis ineficiências.",
    ],
  },
  {
    title: "Análise de espaços",
    paragraphs: [
      "São consideradas as despesas e as receitas de pelo menos dois espaços operacionais, como lojas, fábricas, centros de distribuição ou caminhões.",
      "A análise permite identificar diferenças de desempenho econômico entre esses espaços, independentemente de sua localização geográfica.",
    ],
  },
];

export function HowItWorksSection() {
  return (
    <Section aria-labelledby="h-how-it-works">
      <div className="flex flex-col gap-espaco-12">
        <div className={sectionHeader}>
          <h2 data-reveal id="h-how-it-works" className="m-0 h1">
            <Traduzir>Como funciona o Serviço de Especificação?</Traduzir>
          </h2>
          <p data-reveal className={`${paragraph} max-w-[64ch]`}>
            <Traduzir>
              A ferramenta unifica informações econômicas de diferentes produtos
              ou espaços da sua empresa em um motor de cálculo próprio.
            </Traduzir>
          </p>
        </div>
        <div className="flex flex-col gap-espaco-8">
          <ul className="m-0 grid list-none grid-cols-1 gap-espaco-4 p-0 md:grid-cols-2">
            {analyses.map(({ title, paragraphs }) => (
              <Card as="li" data-reveal key={title}>
                <h3 className="m-0 font-display text-xl leading-7 font-medium text-titulo-destaque">
                  <Traduzir>{title}</Traduzir>
                </h3>
                {paragraphs.map((text, index) => (
                  <p
                    key={text}
                    className={`m-0 text-texto-suave ${
                      index === 0
                        ? "mt-espaco-1 border-t border-borda pt-espaco-4"
                        : ""
                    }`}
                  >
                    <Traduzir>{text}</Traduzir>
                  </p>
                ))}
              </Card>
            ))}
          </ul>
          <div className="grid grid-cols-1 items-start gap-y-espaco-4 border-t border-borda pt-espaco-8 md:grid-cols-[minmax(0,0.75fr)_minmax(0,1.25fr)] md:gap-x-espaco-12">
            <h3
              data-reveal
              className="m-0 max-w-[16ch] font-display text-[22px] leading-7 font-medium text-titulo-destaque"
            >
              <Traduzir>Resultados que orientam melhorias</Traduzir>
            </h3>
            <div data-reveal className="flex flex-col gap-espaco-4">
              <p className={paragraph}>
                <Traduzir>
                  Além de apresentar os índices de ineficiência econômica, a
                  ferramenta fornece valores de referência de custos, despesas,
                  preços ou receitas necessários para atingir a máxima
                  eficiência econômica.
                </Traduzir>
              </p>
              <p className={paragraph}>
                <Traduzir>
                  Esses resultados ajudam a estabelecer metas e identificar onde
                  ações corretivas podem ser necessárias.
                </Traduzir>
              </p>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
