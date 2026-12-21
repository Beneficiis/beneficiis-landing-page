import { Section } from "@/components/section";
import { paragraph } from "./text-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

const outputs = [
  {
    term: "Índices de ineficiência econômica:",
    text: "mostram o desempenho relativo de cada produto ou espaço analisado.",
  },
  {
    term: "Valores de referência:",
    text: "apontam os custos, despesas, preços ou receitas necessários para alcançar a máxima eficiência econômica.",
  },
  {
    term: "Informações para ações corretivas:",
    text: "auxiliam na identificação de oportunidades de melhoria e na definição de metas.",
  },
];

export function ToolSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-tool">
      <div className="flex flex-col gap-espaco-8">
        <h2 data-reveal id="h-tool" className="m-0 h1">
          <Traduzir>
            Uma ferramenta.
            <br />
            Diferentes possibilidades de análise.
          </Traduzir>
        </h2>
        <div className="grid grid-cols-1 items-start gap-y-espaco-8 md:grid-cols-2 md:gap-x-espaco-16">
          <div className="flex flex-col gap-espaco-6">
            <h3
              data-reveal
              className="m-0 font-display text-[30px] leading-9 font-medium tracking-[-0.01em] text-titulo-destaque md:text-4xl md:leading-[42px]"
            >
              <Traduzir>Desempenho</Traduzir>
            </h3>
            <p data-reveal className={paragraph}>
              <Traduzir>
                A ferramenta Desempenho foi desenvolvida para avaliar
                comparativamente a eficiência econômica de produtos e espaços.
              </Traduzir>
            </p>
            <p
              data-reveal
              className="m-0 border-l-3 border-destaque pl-espaco-4 text-[15px] leading-[23px] text-texto-suave"
            >
              <Traduzir>
                Para realizar a análise, é necessário considerar, no mínimo,
                dois produtos ou dois espaços.
              </Traduzir>
            </p>
          </div>
          <div className="flex flex-col gap-espaco-4">
            <p data-reveal className="m-0 corpo-lg">
              <Traduzir>
                Com base nas informações fornecidas pela empresa, ela apresenta:
              </Traduzir>
            </p>
            <ul
              data-reveal
              className="m-0 flex list-none flex-col gap-espaco-4 p-0"
            >
              {outputs.map(({ term, text }) => (
                <li
                  key={term}
                  className="flex items-start gap-espaco-3 before:mt-[9px] before:size-2 before:flex-none before:rounded-full before:bg-destaque"
                >
                  <span>
                    <strong className="mb-espaco-1 block font-semibold text-texto">
                      <Traduzir>{term}</Traduzir>
                    </strong>{" "}
                    <Traduzir>{text}</Traduzir>
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
}
