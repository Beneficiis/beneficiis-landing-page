"use client";

import { definirIdioma, useIdioma, type Idioma } from "../hooks/use-idioma";
import { langDoIdioma } from "../hooks/use-aplicar-idioma";

const opcoes: { idioma: Idioma; sigla: string; nome: string }[] = [
  { idioma: "pt", sigla: "PT", nome: "Português" },
  { idioma: "en", sigla: "EN", nome: "English" },
];

type SeletorIdiomaProps = {
  className?: string;
  /** Id do rótulo visível; sem ele, usa o aria-label bilíngue. */
  labelledBy?: string;
};

/** Alternância PT/EN. O `lang` e o título da aba ficam em `useAplicarIdioma`. */
export function SeletorIdioma({
  className = "",
  labelledBy,
}: SeletorIdiomaProps) {
  const idioma = useIdioma();

  return (
    <div
      role="group"
      aria-label={labelledBy ? undefined : "Idioma / Language"}
      aria-labelledby={labelledBy}
      className={`flex h-11 items-center rounded-md border border-borda-controle bg-superficie-2 p-1 ${className}`.trim()}
    >
      {opcoes.map((opcao) => (
        <button
          key={opcao.idioma}
          type="button"
          lang={langDoIdioma[opcao.idioma]}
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
