import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowIcon } from "./arrow-icon";

export type ButtonVariant =
  | "primaria"
  | "secundaria"
  | "fantasma"
  | "destrutiva"
  | "texto"
  | "texto-destaque";
export type ButtonSize = "sm" | "md" | "lg" | "xl";

const base =
  "cursor-pointer inline-flex items-center justify-center gap-espaco-2 whitespace-nowrap font-sans font-semibold transition-[background-color,border-color,color,translate] duration-160 active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45";

/** Variantes com fundo: caixa com borda e raio do design system. */
const box = "rounded-md border border-transparent ease-abrir";

/**
 * Variantes de texto: sem fundo, com sublinhado que cresce da esquerda no
 * hover/foco e seta que desliza (ver Arrow).
 */
const text =
  "group relative gap-2.5 px-0 text-texto transition-colors duration-300 hover:text-destaque-texto focus-visible:text-destaque-texto focus-visible:outline-none " +
  "after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:origin-left after:scale-x-0 after:bg-destaque after:transition-transform after:duration-400 after:ease-sublinhado hover:after:scale-x-100 focus-visible:after:scale-x-100";

const variants: Record<ButtonVariant, string> = {
  primaria: `${box} bg-primaria text-sobre-primaria hover:bg-primaria-hover`,
  secundaria: `${box} border-borda-controle bg-superficie-2 text-texto hover:border-texto-sutil hover:bg-superficie-3`,
  fantasma: `${box} bg-superficie-2 text-texto hover:bg-superficie-3`,
  destrutiva: `${box} border-erro bg-erro-fundo text-erro hover:bg-erro hover:text-fundo`,
  // Linha-base fina (35% do amarelo) sempre visível sob o texto.
  texto: `${text} before:absolute before:inset-x-0 before:bottom-0 before:h-px before:bg-destaque/35`,
  // Mais compacta e sem linha-base; só o sublinhado do hover.
  "texto-destaque": `${text} text-[15px]`,
};

const sizes: Record<ButtonSize, string> = {
  sm: "rotulo h-8 px-espaco-3",
  md: "h-10 px-espaco-4 text-sm",
  lg: "h-12 px-espaco-6 text-base",
  xl: "h-14 gap-2.5 px-espaco-6 text-base md:px-espaco-12",
};

const textSizes: Record<ButtonSize, string> = {
  sm: "rotulo h-8",
  md: "h-10 text-sm",
  lg: "h-12 text-lg",
  xl: "h-14 text-lg",
};

type StyleProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
};

function isText(variant: ButtonVariant) {
  return variant === "texto" || variant === "texto-destaque";
}

function buttonClasses({
  variant = "primaria",
  size = "md",
  className = "",
}: StyleProps) {
  const sizeClasses = isText(variant) ? textSizes[size] : sizes[size];
  return `${base} ${variants[variant]} ${sizeClasses} ${className}`.trim();
}

/** Conteúdo do botão: as variantes de texto ganham a seta no fim. */
function content(
  variant: ButtonVariant,
  size: ButtonSize,
  children: ReactNode,
) {
  if (!isText(variant)) return children;
  return (
    <>
      {children}
      <ArrowIcon
        size={variant === "texto-destaque" || size === "sm" ? 16 : 18}
      />
    </>
  );
}

export function Button({
  variant = "primaria",
  size = "md",
  className,
  type = "button",
  children,
  ...props
}: ComponentProps<"button"> & StyleProps) {
  return (
    <button
      type={type}
      className={buttonClasses({ variant, size, className })}
      {...props}
    >
      {content(variant, size, children)}
    </button>
  );
}

export function ButtonLink({
  variant = "primaria",
  size = "md",
  className,
  children,
  ...props
}: ComponentProps<typeof Link> & StyleProps) {
  return (
    <Link className={buttonClasses({ variant, size, className })} {...props}>
      {content(variant, size, children)}
    </Link>
  );
}
