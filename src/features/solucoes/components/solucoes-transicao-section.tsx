import { Realce } from "@/components/frase-realce";
import { Section } from "@/components/section";
import { Traduzir } from "@/features/idioma/components/traduzir";
import type { Transicao } from "../types/solucoes";

/**
 * Texto de transição entre seções, no estilo centralizado do design: barra de
 * destaque, título e os parágrafos de apoio centralizados, como fecho antes da
 * chamada final.
 */
export function SolucoesTransicaoSection({ dados }: { dados: Transicao }) {
  const paragrafos = [...dados.esquerda, ...dados.direita];

  return (
    <Section tone="padrao" spacing="compacto" aria-labelledby={dados.id}>
      <div className="flex flex-col items-center gap-espaco-4 text-center">
        <span
          data-reveal
          data-reveal-pending
          aria-hidden="true"
          className="block h-[3px] w-11 flex-none rounded-[2px] bg-destaque"
        />
        <h2
          data-reveal
          data-reveal-pending
          id={dados.id}
          className="m-0 max-w-[44ch] font-display text-[26px] leading-[33px] font-medium text-balance text-texto max-sm:text-[22px] max-sm:leading-7"
        >
          <Traduzir>{dados.titulo}</Traduzir>
        </h2>
        {paragrafos.map((paragrafo) => (
          <p
            key={paragrafo}
            data-reveal
            data-reveal-pending
            className="m-0 max-w-[60ch] corpo-lg text-texto-suave"
          >
            {paragrafo === dados.highlighted ? (
              <Realce>
                <Traduzir>{paragrafo}</Traduzir>
              </Realce>
            ) : (
              <Traduzir>{paragrafo}</Traduzir>
            )}
          </p>
        ))}
      </div>
    </Section>
  );
}
