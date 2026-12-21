"use client";

import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type KeyboardEvent,
} from "react";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";
import { grupos } from "../api/solucoes-data";
import { FeatBlock } from "./feat-block";

const tabBase =
  "relative cursor-pointer pb-espaco-4 text-center font-display text-base font-medium text-texto-sutil transition-colors duration-300 hover:text-texto focus-visible:outline-offset-4 aria-selected:text-texto sm:text-lg " +
  "aria-selected:after:absolute aria-selected:after:inset-x-0 aria-selected:after:-bottom-px aria-selected:after:h-0.5 aria-selected:after:bg-destaque aria-selected:after:content-[''] max-xs:flex-1 max-xs:px-1";

/**
 * Seção de benefícios: abas por porte da empresa (uma unidade é a aberta por
 * padrão) e, para cada aba, os blocos de foto + itens expansíveis.
 *
 * No desktop cada bloco reserva a altura que teria com todos os itens abertos,
 * para a foto não mudar de tamanho ao abrir ou fechar um item.
 */
export function SolucoesBeneficiosSection() {
  const id = useId();
  const traduzir = useTraduzir();
  const [ativo, setAtivo] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const secaoRef = useRef<HTMLElement>(null);

  function selecionar(indice: number) {
    const proximo = (indice + grupos.length) % grupos.length;
    setAtivo(proximo);
    refs.current[proximo]?.focus();
  }

  function aoTeclar(evento: KeyboardEvent) {
    const teclas: Record<string, number> = {
      ArrowRight: ativo + 1,
      ArrowLeft: ativo - 1,
      Home: 0,
      End: grupos.length - 1,
    };
    if (!(evento.key in teclas)) return;
    evento.preventDefault();
    selecionar(teclas[evento.key]);
  }

  useLayoutEffect(() => {
    const secao = secaoRef.current;
    if (!secao) return;
    const estreito = window.matchMedia("(max-width: 860px)");

    // Mede a altura que o bloco teria com todos os itens abertos usando um
    // clone invisível, sem nunca abrir os <details> reais (evita qualquer
    // "piscar" de um item abrindo e fechando durante a medição).
    function reservar() {
      const textos = secao!.querySelectorAll<HTMLElement>("[data-feat-txt]");
      if (estreito.matches) {
        textos.forEach((texto) => {
          texto.style.minHeight = "";
        });
        return;
      }
      textos.forEach((texto) => {
        const largura = texto.clientWidth;
        // Painel escondido (largura 0): sem reserva; será medido ao exibi-lo.
        if (!largura) {
          texto.style.minHeight = "";
          return;
        }
        const clone = texto.cloneNode(true) as HTMLElement;
        clone
          .querySelectorAll<HTMLDetailsElement>("details")
          .forEach((item) => {
            item.open = true;
          });
        Object.assign(clone.style, {
          minHeight: "0px",
          position: "absolute",
          left: "-9999px",
          top: "0",
          width: `${largura}px`,
          visibility: "hidden",
          pointerEvents: "none",
        });
        texto.parentElement?.appendChild(clone);
        const altura = clone.offsetHeight;
        clone.remove();
        texto.style.minHeight = altura ? `${altura}px` : "";
      });
    }

    reservar();
    window.addEventListener("resize", reservar);
    return () => window.removeEventListener("resize", reservar);
  }, [ativo]);

  return (
    <section
      ref={secaoRef}
      aria-label={traduzir("Benefícios das soluções")}
      className="relative bg-fundo"
    >
      <div className="wrap flex flex-col gap-espaco-4 pt-espaco-12">
        <div
          role="tablist"
          aria-label={traduzir("Porte da empresa")}
          onKeyDown={aoTeclar}
          data-reveal
          data-reveal-pending
          className="flex gap-espaco-6 border-b border-borda sm:gap-espaco-8"
        >
          {grupos.map((grupo, i) => (
            <button
              key={grupo.id}
              ref={(el) => {
                refs.current[i] = el;
              }}
              id={`${id}-tab-${i}`}
              type="button"
              role="tab"
              aria-selected={ativo === i}
              aria-controls={`${id}-panel-${i}`}
              tabIndex={ativo === i ? 0 : -1}
              onClick={() => setAtivo(i)}
              className={tabBase}
            >
              <Traduzir>{grupo.rotulo}</Traduzir>
            </button>
          ))}
        </div>
      </div>

      {grupos.map((grupo, i) => (
        <div
          key={grupo.id}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={ativo !== i}
          tabIndex={-1}
        >
          <div className="wrap pt-espaco-6 pb-espaco-8 max-md:pb-espaco-2">
            <h2
              data-reveal
              data-reveal-pending
              className="m-0 max-w-none font-display text-2xl leading-[31px] font-medium text-texto max-sm:text-[19px] max-sm:leading-[26px]"
            >
              <Traduzir>{grupo.intro.antes}</Traduzir>
              <br className="max-md:hidden" />{" "}
              <Traduzir>{grupo.intro.depois}</Traduzir>
            </h2>
          </div>
          {grupo.blocos.map((bloco, posicao) => (
            <FeatBlock key={bloco.imagem.src} bloco={bloco} posicao={posicao} />
          ))}
        </div>
      ))}
    </section>
  );
}
