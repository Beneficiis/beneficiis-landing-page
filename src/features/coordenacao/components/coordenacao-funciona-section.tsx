import { NumberedCard, NumberedCardGrid } from "@/components/numbered-card";
import { Section } from "@/components/section";
import { elementos } from "../api/coordenacao-data";
import { Traduzir } from "@/features/idioma/components/traduzir";

/** "Como funciona o Serviço de Coordenação?" */
export function CoordenacaoFuncionaSection() {
  return (
    <Section
      aria-labelledby="h-funciona"
      className="py-espaco-24! md:py-espaco-32!"
    >
      <div className="flex flex-col gap-espaco-12">
        <div className="flex flex-col gap-espaco-3">
          <h2 data-reveal id="h-funciona" className="m-0 h1">
            <Traduzir>Como funciona o Serviço de Coordenação?</Traduzir>
          </h2>
          <p data-reveal className="m-0 corpo-lg text-texto-suave">
            <Traduzir>
              A BENEFICIIS analisa três elementos fundamentais da operação:
            </Traduzir>
          </p>
        </div>
        <NumberedCardGrid>
          {elementos.map(({ title, description }, i) => (
            <NumberedCard
              key={title}
              index={String(i + 1).padStart(2, "0")}
              title={title}
              description={description}
            />
          ))}
        </NumberedCardGrid>
      </div>
    </Section>
  );
}
