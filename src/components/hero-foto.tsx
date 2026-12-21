import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

type HeroFotoProps = {
  /** Aponta para o título (`id` do h1) para o leitor de tela nomear a região. */
  labelledBy: string;
  /**
   * `servico` (Coordenação, Especificação): foto espelhada e linha embaixo.
   * `pagina` (Soluções, Planos): foto normal, com véu inferior opcional.
   */
  variant?: "servico" | "pagina";
  /** Foto de fundo. Sem ela, aparece um fundo neutro. Decorativa (alt vazio). */
  image?: string | StaticImageData;
  /** `object-position` da foto, ex.: "45% 45%". */
  imagePosition?: string;
  /** Véu escuro na base da foto (usado em Planos). */
  bottomVeil?: boolean;
  mirrored?: boolean;
  veil?: string;
  unoptimized?: boolean;
  children: ReactNode;
};

/** Véu da esquerda para a direita, na cor `fundo-profundo` (#141414). */
const veils = {
  servico:
    "linear-gradient(90deg, color-mix(in srgb, var(--fundo-profundo) 94%, transparent) 0%, color-mix(in srgb, var(--fundo-profundo) 86%, transparent) 45%, color-mix(in srgb, var(--fundo-profundo) 35%, transparent) 65%, transparent 80%)",
  pagina:
    "linear-gradient(90deg, var(--fundo-profundo) 0%, color-mix(in srgb, var(--fundo-profundo) 92%, transparent) 30%, color-mix(in srgb, var(--fundo-profundo) 66%, transparent) 50%, color-mix(in srgb, var(--fundo-profundo) 28%, transparent) 74%, transparent 100%)",
};

const bottomVeilGradient =
  "linear-gradient(180deg, transparent 0%, color-mix(in srgb, var(--fundo-profundo) 72%, transparent) 58%, var(--fundo-profundo) 100%)";

/**
 * Hero com foto (`.hero-foto-sec` e `.sol-hero`).
 * Acima de 860px: foto ao fundo com véu escuro e o conteúdo à esquerda.
 * Até 860px: foto em cima (16:9, ou 3:2 até 520px) e o conteúdo embaixo.
 */
export function HeroFoto({
  labelledBy,
  variant = "servico",
  image,
  imagePosition = "50% 45%",
  bottomVeil = false,
  mirrored,
  veil,
  unoptimized = false,
  children,
}: HeroFotoProps) {
  const isServico = variant === "servico";
  const isMirrored = mirrored ?? isServico;

  return (
    <section
      aria-labelledby={labelledBy}
      className={`relative isolate overflow-hidden bg-fundo-profundo md:flex md:min-h-195 md:items-center ${
        isServico ? "border-b border-borda" : ""
      }`}
    >
      <div
        aria-hidden="true"
        className="relative aspect-video overflow-hidden max-xs:aspect-3/2 md:absolute md:inset-0 md:aspect-auto"
      >
        {image ? (
          <Image
            src={image}
            alt=""
            fill
            priority
            unoptimized={unoptimized}
            sizes="100vw"
            className={`object-cover ${isMirrored ? "-scale-x-100" : ""}`}
            style={{ objectPosition: imagePosition }}
          />
        ) : (
          <div className="absolute inset-0 bg-superficie" />
        )}
        <div
          className="absolute inset-0 z-1 max-md:hidden"
          style={{ background: veil ?? veils[variant] }}
        />
        {bottomVeil && (
          <div
            className="absolute inset-x-0 bottom-0 z-1 h-[170px] max-md:hidden"
            style={{ background: bottomVeilGradient }}
          />
        )}
      </div>

      <div className="relative z-2 wrap md:w-full">
        <div
          className={`flex flex-col gap-espaco-6 pt-espaco-6 pb-espaco-12 ${
            isServico
              ? "md:max-w-[calc(52vw_-_32px)] md:py-espaco-16 lg:max-w-[min(760px,calc(52vw_-_64px),calc(600px_+_2vw))]"
              : "md:max-w-[calc(50vw_-_32px)] md:py-espaco-12 min-[1024px]:max-w-[min(660px,calc(46vw_-_64px),calc(600px_-_4vw))]"
          }`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}
