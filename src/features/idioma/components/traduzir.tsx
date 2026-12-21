"use client";

import { Children, useCallback, type ReactNode } from "react";
import { traduzir } from "../api/traduzir";
import { useIdioma } from "../hooks/use-idioma";

/**
 * Texto em português que passa para o inglês no modo EN (ver `traduzir`).
 * Só os textos diretos são traduzidos; elementos filhos (ex.: `Realce`) ficam
 * como estão e precisam do próprio `Traduzir`.
 */
export function Traduzir({ children }: { children: ReactNode }) {
  const idioma = useIdioma();
  if (idioma === "pt") return children;
  return Children.map(children, (filho) =>
    typeof filho === "string" ? traduzir(filho) : filho,
  );
}

/** Para atributos (aria-label, placeholder...) em componentes de cliente. */
export function useTraduzir() {
  const idioma = useIdioma();
  return useCallback(
    (texto: string) => (idioma === "pt" ? texto : traduzir(texto)),
    [idioma],
  );
}

/**
 * Conteúdo diferente em cada idioma, para frases em que a ordem das palavras
 * muda (ex.: títulos com `Realce` no meio do termo).
 */
export function PorIdioma({ pt, en }: { pt: ReactNode; en: ReactNode }) {
  return useIdioma() === "en" ? en : pt;
}
