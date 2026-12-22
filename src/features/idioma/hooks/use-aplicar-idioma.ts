"use client";

import { useEffect } from "react";
import { useIdioma, type Idioma } from "./use-idioma";
import { useTituloTraduzido } from "./use-titulo-traduzido";

export const langDoIdioma: Record<Idioma, string> = {
  pt: "pt-BR",
  en: "en",
};

/**
 * Ajusta o `lang` do documento e o título da aba ao idioma escolhido.
 * Deve ser usado uma única vez (no Header), não em cada seletor.
 */
export function useAplicarIdioma() {
  const idioma = useIdioma();
  useTituloTraduzido(idioma);

  useEffect(() => {
    document.documentElement.lang = langDoIdioma[idioma];
  }, [idioma]);
}
