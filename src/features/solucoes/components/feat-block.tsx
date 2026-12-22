"use client";

import Image from "next/image";
import { useTraduzir } from "@/features/idioma/components/traduzir";
import type { FeatBloco } from "../types/solucoes";

/**
 * Bloco de benefícios: foto de um lado e itens expansíveis do outro, com a
 * foto alternando de lado (pares à esquerda, ímpares à direita). No desktop a
 * foto estica até a altura da coluna de itens; no celular ela vai para cima.
 */
export function FeatBlock({
  bloco,
  posicao,
}: {
  bloco: FeatBloco;
  posicao: number;
}) {
  const traduzir = useTraduzir();
  const imagemDireita = posicao % 2 === 1;

  return (
    <div
      className={`wrap grid items-stretch gap-espaco-6 py-espaco-12 md:gap-espaco-12 xl:gap-espaco-16 ${
        imagemDireita
          ? "md:grid-cols-[55fr_45fr]"
          : "md:grid-cols-[45fr_55fr]"
      }`}
    >
      <div
        data-reveal
        data-reveal-pending
        className={`min-w-0 md:flex md:self-stretch ${
          imagemDireita ? "md:order-2" : ""
        }`}
      >
        <figure className="sol-feat-img relative m-0 aspect-16/10 w-full overflow-hidden max-xs:aspect-3/2 md:aspect-auto md:min-h-80 md:flex-1">
          <Image
            src={bloco.imagem.src}
            alt={traduzir(bloco.imagem.alt)}
            fill
            unoptimized
            sizes="(max-width: 860px) 100vw, 45vw"
            className="object-cover"
            style={{ objectPosition: bloco.imagem.position }}
          />
        </figure>
      </div>

      <div
        data-feat-txt
        className={`flex min-w-0 max-w-150 flex-col self-center ${
          imagemDireita ? "md:order-1" : ""
        }`}
      >
        {bloco.beneficios.map((beneficio, i) => (
          <details
            key={beneficio.titulo}
            data-reveal
            data-reveal-pending
            open={i === 0}
            className={`group ${
              i > 0 ? "mt-espaco-3 border-t border-borda pt-espaco-3" : ""
            }`}
          >
            <summary className="flex min-h-11 list-none items-center justify-between gap-espaco-4 rounded-sm focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
              <h3 className="m-0 min-w-0 font-display text-xl leading-[27px] font-medium tracking-[-0.01em] text-texto transition-colors duration-150 group-hover:text-titulo-destaque max-sm:text-lg max-sm:leading-6">
                {traduzir(beneficio.titulo)}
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
            <ul className="m-0 flex list-none flex-col gap-1.5 p-0 pt-espaco-3 pb-espaco-1">
              {beneficio.pontos.map((ponto) => (
                <li
                  key={ponto}
                  className="relative pl-espaco-6 text-[15px] leading-[23px] text-texto-suave before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-destaque before:content-['']"
                >
                  {traduzir(ponto)}
                </li>
              ))}
            </ul>
          </details>
        ))}
      </div>
    </div>
  );
}
