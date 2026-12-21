import { Realce } from "@/components/frase-realce";
import { Section } from "@/components/section";
import { Kicker } from "./kicker";
import { editorialTitle, paragraph } from "./text-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

export function DifferentialSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-differential">
      <div className="grid grid-cols-1 items-start gap-y-espaco-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-x-espaco-16 md:gap-y-espaco-8">
        <div data-reveal>
          <Kicker className="mb-espaco-4" />
          <h2
            id="h-differential"
            className={`${editorialTitle} max-w-[20ch] md:max-w-[18ch]`}
          >
            <Traduzir>
              O diferencial está em{" "}
              <Realce tone="titulo">
                <Traduzir>saber onde melhorar.</Traduzir>
              </Realce>
            </Traduzir>
          </h2>
        </div>
        <div className="flex max-w-[72ch] flex-col gap-espaco-4">
          <p data-reveal className={paragraph}>
            <Traduzir>
              Nem sempre é simples identificar quais produtos ou unidades
              precisam de atenção quando cada um apresenta custos, despesas e
              características diferentes.
            </Traduzir>
          </p>
          <p data-reveal className={paragraph}>
            <Traduzir>
              A BENEFICIIS transforma essas informações em índices comparáveis,
              permitindo reconhecer ineficiências e estabelecer metas econômicas
              com maior precisão.
            </Traduzir>
          </p>
          <p data-reveal className={paragraph}>
            <Traduzir>
              Assim, sua empresa deixa de olhar apenas para os resultados e
              passa a compreender onde estão as oportunidades de melhoria.
            </Traduzir>
          </p>
        </div>
      </div>
    </Section>
  );
}
