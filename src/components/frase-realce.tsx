import type { ReactNode } from "react";

/**
 * Palavra(s) em amarelo dentro de um título ou frase.
 * `destaque` (padrão) para frases; `titulo` para títulos (`--titulo-destaque`).
 */
export function Realce({
  tone = "destaque",
  children,
}: {
  tone?: "destaque" | "titulo";
  children: ReactNode;
}) {
  return (
    <span
      className={tone === "titulo" ? "text-titulo-destaque" : "text-destaque"}
    >
      {children}
    </span>
  );
}

/**
 * Faixa de transição com uma frase centralizada (`.transicao-frase`).
 * Use `Realce` nas palavras que devem ficar amarelas.
 */
export function FraseRealce({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-50 items-center justify-center bg-fundo-profundo py-espaco-8 text-center md:min-h-80 md:py-espaco-12">
      <div className="wrap">
        <p className="m-0 font-display text-[19px] leading-[26px] font-medium text-texto sm:text-[21px] sm:leading-7 md:text-2xl md:leading-8 xl:text-[28px] xl:leading-9">
          {children}
        </p>
      </div>
    </div>
  );
}
