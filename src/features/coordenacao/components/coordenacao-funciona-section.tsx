import { NumberedCard, NumberedCardGrid } from "@/components/numbered-card";
import { Section } from "@/components/section";
import { elementos } from "../api/coordenacao-data";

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
            Como funciona o Serviço de Coordenação?
          </h2>
          <p data-reveal className="m-0 corpo-lg text-texto-suave">
            A BENEFICIIS analisa três elementos fundamentais da operação:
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
