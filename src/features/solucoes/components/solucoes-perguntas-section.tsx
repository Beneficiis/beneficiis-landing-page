import { Realce } from "@/components/frase-realce";
import { Traduzir } from "@/features/idioma/components/traduzir";
import { perguntas, transicoes } from "../api/solucoes-data";

/**
 * Seção "Algumas perguntas que toda empresa deveria fazer": em duas colunas, o
 * cabeçalho (barra de destaque + título + chamada) à esquerda e a lista de
 * perguntas à direita. Cada pergunta é o cabeçalho clicável de um `<details>`
 * nativo (teclado e leitor de tela já funcionam sem JavaScript) com a
 * resposta revelada ao expandir. Abaixo, o texto de ponte centralizado leva aos
 * benefícios das soluções. Fundo escuro, como no design.
 */
export function SolucoesPerguntasSection() {
  const ponte = transicoes.perguntas;

  return (
    <section aria-labelledby="h-perg" className="bg-fundo-profundo">
      <div className="wrap grid items-start gap-espaco-8 pt-espaco-12 pb-espaco-8 md:grid-cols-[minmax(0,45fr)_minmax(0,55fr)] md:gap-espaco-16 md:pt-espaco-16 md:pb-espaco-12">
        <div className="flex flex-col gap-espaco-4">
          <span
            data-reveal
            data-reveal-pending
            aria-hidden="true"
            className="block h-[3px] w-11 flex-none rounded-[2px] bg-destaque"
          />
          <h2
            data-reveal
            data-reveal-pending
            id="h-perg"
            className="m-0 font-display text-[32px] leading-10 font-medium text-texto max-sm:text-2xl max-sm:leading-[30px]"
          >
            <Traduzir>
              Algumas perguntas que toda empresa deveria fazer.
            </Traduzir>
          </h2>
          <p
            data-reveal
            data-reveal-pending
            className="m-0 max-w-[56ch] text-lg leading-7 text-texto-suave"
          >
            <Traduzir>
              O quanto você conhece o desempenho econômico do seu negócio?
            </Traduzir>
          </p>
        </div>

        <div className="flex min-w-0 flex-col">
          {perguntas.map((item, i) => (
            <details
              key={item.pergunta}
              data-reveal
              data-reveal-pending
              open={i === 0}
              className={`group ${
                i > 0 ? "mt-espaco-3 border-t border-borda pt-espaco-3" : ""
              }`}
            >
              <summary className="flex list-none items-start justify-between gap-espaco-4 rounded-sm focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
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
                  className="ease-abrir mt-1 flex-none text-destaque transition-transform duration-200 group-open:rotate-180"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </summary>
              <p className="m-0 max-w-[60ch] pt-espaco-3 pb-espaco-1 text-[15px] leading-[23px] text-texto-suave">
                <Traduzir>{item.resposta}</Traduzir>
              </p>
            </details>
          ))}
        </div>
      </div>

      <div className="wrap flex flex-col items-center gap-espaco-4 py-espaco-12 text-center md:py-espaco-16">
        <span
          data-reveal
          data-reveal-pending
          aria-hidden="true"
          className="block h-[3px] w-11 flex-none rounded-[2px] bg-destaque"
        />
        <h2
          data-reveal
          data-reveal-pending
          id={ponte.id}
          className="m-0 font-display text-[26px] leading-[33px] font-medium text-balance text-texto max-sm:text-[22px] max-sm:leading-7"
        >
          <Traduzir>{ponte.titulo}</Traduzir>
        </h2>
        {[...ponte.esquerda, ...ponte.direita].map((paragrafo) => (
          <p
            key={paragrafo}
            data-reveal
            data-reveal-pending
            className="m-0 max-w-[64ch] corpo-lg text-texto-suave"
          >
            {paragrafo === ponte.highlighted ? (
              <Realce>
                <Traduzir>{paragrafo}</Traduzir>
              </Realce>
            ) : (
              <Traduzir>{paragrafo}</Traduzir>
            )}
          </p>
        ))}
      </div>
    </section>
  );
}
