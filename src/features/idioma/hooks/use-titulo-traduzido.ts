"use client";

import { useEffect } from "react";
import { traduzir } from "../api/traduzir";
import type { Idioma } from "./use-idioma";

/** Último título em português definido pelo Next (metadata da página). */
let tituloPt: string | null = null;
/** Último título que este hook escreveu, para não confundir com o do Next. */
let tituloDefinido: string | null = null;

/**
 * Traduz o título da aba ("Planos | BENEFICIIS" → "Plans | BENEFICIIS").
 * O metadata é gerado no servidor, sempre em português; aqui o título é
 * trocado no navegador e acompanha as mudanças de página.
 */
export function useTituloTraduzido(idioma: Idioma) {
  useEffect(() => {
    const aplicar = () => {
      if (document.title !== tituloDefinido) tituloPt = document.title;
      if (tituloPt === null) return;
      const [pagina, ...resto] = tituloPt.split(" | ");
      const novo =
        idioma === "en" && resto.length > 0
          ? [traduzir(pagina), ...resto].join(" | ")
          : tituloPt;
      tituloDefinido = novo;
      if (document.title !== novo) document.title = novo;
    };

    aplicar();
    const observador = new MutationObserver(aplicar);
    observador.observe(document.head, {
      subtree: true,
      childList: true,
      characterData: true,
    });
    return () => observador.disconnect();
  }, [idioma]);
}
