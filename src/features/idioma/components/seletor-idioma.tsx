"use client";

import { useEffect } from "react";
import { definirIdioma, useIdioma, type Idioma } from "../hooks/use-idioma";
import { useTituloTraduzido } from "../hooks/use-titulo-traduzido";

const opcoes: { idioma: Idioma; sigla: string; nome: string; lang: string }[] =
  [
    { idioma: "pt", sigla: "PT", nome: "Português", lang: "pt-BR" },
    { idioma: "en", sigla: "EN", nome: "English", lang: "en" },
  ];

/**
 * Alternância PT/EN no topo do site. Também ajusta o `lang` e o título da aba.
 */
export function SeletorIdioma({ className = "" }: { className?: string }) {
  const idioma = useIdioma();
  useTituloTraduzido(idioma);

  useEffect(() => {
    const atual = opcoes.find((o) => o.idioma === idioma);
    if (atual) document.documentElement.lang = atual.lang;
  }, [idioma]);

  return (
    <div
      role="group"
      aria-label="Idioma / Language"
      className={`flex h-11 items-center rounded-md border border-borda-controle bg-superficie-2 p-1 ${className}`.trim()}
    >
      {opcoes.map((opcao) => (
        <button
          key={opcao.idioma}
          type="button"
          lang={opcao.lang}
          aria-label={opcao.nome}
          aria-pressed={idioma === opcao.idioma}
          onClick={() => definirIdioma(opcao.idioma)}
          className="flex h-full min-w-9 cursor-pointer items-center justify-center rounded-sm px-espaco-2 font-sans text-[13px] font-semibold tracking-[0.06em] text-texto-sutil transition-colors duration-160 hover:text-texto aria-pressed:bg-superficie-3 aria-pressed:text-texto"
        >
          {opcao.sigla}
        </button>
      ))}
    </div>
  );
}
