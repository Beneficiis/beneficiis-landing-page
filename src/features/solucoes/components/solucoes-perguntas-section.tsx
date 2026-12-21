import { Section } from "@/components/section";
import { Traduzir } from "@/features/idioma/components/traduzir";
import { perguntas } from "../api/solucoes-data";

/**
 * Seção "Algumas perguntas que toda empresa deveria fazer": cada pergunta é o
 * cabeçalho clicável de um card e a resposta é revelada ao expandir, com
 * `<details>` nativo (teclado e leitor de tela já funcionam sem JavaScript),
 * do mesmo modo que os benefícios das soluções.
 */
export function SolucoesPerguntasSection() {
  return (
    <Section tone="superficie" aria-labelledby="h-perguntas">
      <div className="flex max-w-[60ch] flex-col gap-espaco-3">
        <h2
          data-reveal
          data-reveal-pending
          id="h-perguntas"
          className="m-0 font-display text-[26px] leading-[33px] font-medium text-texto sm:text-[30px] sm:leading-[38px]"
        >
          <Traduzir>Algumas perguntas que toda empresa deveria fazer.</Traduzir>
        </h2>
        <p
          data-reveal
          data-reveal-pending
          className="m-0 font-display text-xl leading-7 font-medium text-texto-suave max-sm:text-lg max-sm:leading-6"
        >
          <Traduzir>
            O quanto você conhece o desempenho econômico do seu negócio?
          </Traduzir>
        </p>
      </div>

      <div className="mt-espaco-8 flex max-w-[52rem] flex-col">
        {perguntas.map((item, i) => (
          <details
            key={item.numero}
            data-reveal
            data-reveal-pending
            open={i === 0}
            className={`group ${
              i > 0 ? "mt-espaco-3 border-t border-borda pt-espaco-3" : ""
            }`}
          >
            <summary className="flex min-h-11 list-none items-center justify-between gap-espaco-4 rounded-sm focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
              <h3 className="m-0 min-w-0 font-display text-xl leading-[27px] font-medium tracking-[-0.01em] text-texto transition-colors duration-150 group-hover:text-titulo-destaque max-sm:text-lg max-sm:leading-6">
                <Traduzir>{item.pergunta}</Traduzir>
              </h3>
              <svg
                aria-hidden="true"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="ease-abrir flex-none text-destaque transition-transform duration-200 group-open:rotate-180"
              >
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            <p className="m-0 max-w-[62ch] pt-espaco-3 pb-espaco-1 text-[15px] leading-[23px] text-texto-suave">
              <Traduzir>{item.resposta}</Traduzir>
            </p>
          </details>
        ))}
      </div>
    </Section>
  );
}
