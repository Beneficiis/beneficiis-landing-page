import { Section } from "@/components/section";
import { Traduzir } from "@/features/idioma/components/traduzir";
import type { Transicao } from "../types/solucoes";

/**
 * Texto de transição entre seções: título grande centralizado e, abaixo, duas
 * colunas de apoio (a última linha da direita pode ficar em destaque amarelo),
 * ocupando a largura da tela para não ficar esvaziado.
 */
export function SolucoesTransicaoSection({ dados }: { dados: Transicao }) {
  return (
    <Section tone="profundo" aria-labelledby={dados.id}>
      <h2
        data-reveal
        data-reveal-pending
        id={dados.id}
        className="h1 mx-auto max-w-[24ch] text-center text-balance text-texto"
      >
        <Traduzir>{dados.titulo}</Traduzir>
      </h2>

      <div className="mx-auto mt-espaco-12 grid max-w-5xl gap-espaco-8 md:grid-cols-2 md:gap-espaco-16">
        <div className="flex flex-col gap-espaco-4">
          {dados.esquerda.map((paragrafo) => (
            <p
              key={paragrafo}
              data-reveal
              data-reveal-pending
              className="m-0 corpo-lg text-texto-suave"
            >
              <Traduzir>{paragrafo}</Traduzir>
            </p>
          ))}
        </div>
        <div className="flex flex-col gap-espaco-4">
          {dados.direita.map((paragrafo, i) => {
            const emDestaque =
              dados.realceDireita && i === dados.direita.length - 1;
            return (
              <p
                key={paragrafo}
                data-reveal
                data-reveal-pending
                className={`m-0 corpo-lg ${
                  emDestaque
                    ? "font-medium text-titulo-destaque"
                    : "text-texto-suave"
                }`}
              >
                <Traduzir>{paragrafo}</Traduzir>
              </p>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
