import type { ReactNode } from "react";
import { Section } from "@/components/section";
import { frase, risco, tituloDestaque } from "./coordenacao-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

type CoordenacaoDestaqueSectionProps = {
  id: string;
  /** Título; use `Realce` na parte amarela. */
  title: ReactNode;
  /** Primeira frase, em branco e semibold. */
  lead: string;
  paragraphs: string[];
  /** Frase final em amarelo (opcional). */
  closing?: string;
};

/**
 * Seção de duas colunas com traço amarelo e título grande à esquerda
 * e texto à direita (`.diferencial-sec`). Usada em "O diferencial está em
 * enxergar o todo" e "Quanto mais complexa a operação...".
 */
export function CoordenacaoDestaqueSection({
  id,
  title,
  lead,
  paragraphs,
  closing,
}: CoordenacaoDestaqueSectionProps) {
  return (
    <Section tone="profundo" aria-labelledby={id} className="md:py-espaco-16!">
      <div className="grid grid-cols-1 items-start gap-espaco-8 md:grid-cols-2 md:gap-espaco-12">
        <div className="flex flex-col gap-espaco-4">
          <span aria-hidden="true" className={risco} />
          <h2 data-reveal id={id} className={`${tituloDestaque} text-texto`}>
            <Traduzir>{title}</Traduzir>
          </h2>
        </div>
        <div className="flex max-w-[72ch] flex-col gap-espaco-4">
          <p data-reveal className="m-0 corpo-lg font-semibold text-texto">
            <Traduzir>{lead}</Traduzir>
          </p>
          {paragraphs.map((paragraph) => (
            <p
              data-reveal
              key={paragraph}
              className="m-0 corpo-lg text-texto-suave"
            >
              <Traduzir>{paragraph}</Traduzir>
            </p>
          ))}
          {closing && (
            <p data-reveal className={frase}>
              <Traduzir>{closing}</Traduzir>
            </p>
          )}
        </div>
      </div>
    </Section>
  );
}
