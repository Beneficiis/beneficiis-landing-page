"use client";

import { useSyncExternalStore } from "react";

export type Idioma = "pt" | "en";

const CHAVE = "beneficiis:idioma";
const ouvintes = new Set<() => void>();
/** Escolha desta visita, para quando o localStorage não está disponível. */
let escolhido: Idioma | null = null;

function ler(): Idioma {
  try {
    return localStorage.getItem(CHAVE) === "en" ? "en" : "pt";
  } catch {
    return escolhido ?? "pt";
  }
}

function assinar(ouvinte: () => void) {
  ouvintes.add(ouvinte);
  const aoMudarEmOutraAba = (e: StorageEvent) => e.key === CHAVE && ouvinte();
  window.addEventListener("storage", aoMudarEmOutraAba);
  return () => {
    ouvintes.delete(ouvinte);
    window.removeEventListener("storage", aoMudarEmOutraAba);
  };
}

/** Idioma escolhido. No servidor e na hidratação é sempre "pt". */
export function useIdioma(): Idioma {
  return useSyncExternalStore(assinar, ler, () => "pt");
}

export function definirIdioma(idioma: Idioma) {
  escolhido = idioma;
  try {
    localStorage.setItem(CHAVE, idioma);
  } catch {
    // Sem localStorage: a escolha vale só nesta visita.
  }
  ouvintes.forEach((ouvinte) => ouvinte());
}
