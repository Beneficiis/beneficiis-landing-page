"use client";

import { Children, type ReactNode } from "react";
import { traduzirTermos } from "../api/termos";
import { useIdioma } from "../hooks/use-idioma";

/**
 * Texto em português cujos termos do glossário passam para o inglês no modo EN.
 * Só os textos diretos são traduzidos; elementos filhos (ex.: `Realce`) ficam
 * como estão e precisam do próprio `Termos` se tiverem algum termo.
 */
export function Termos({ children }: { children: ReactNode }) {
  const idioma = useIdioma();
  if (idioma === "pt") return children;
  return Children.map(children, (filho) =>
    typeof filho === "string" ? traduzirTermos(filho) : filho,
  );
}

/**
 * Conteúdo diferente em cada idioma, para frases em que a ordem das palavras
 * muda (ex.: títulos com `Realce` no meio do termo).
 */
export function PorIdioma({ pt, en }: { pt: ReactNode; en: ReactNode }) {
  return useIdioma() === "en" ? en : pt;
}
