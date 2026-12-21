import type { ComponentProps } from "react";
import { Traduzir } from "@/features/idioma/components/traduzir";

type NumberedCardProps = {
  /** Número exibido no topo, ex.: "01". */
  index: string;
  title: string;
  /** Linha de apoio entre o título e a descrição. */
  subtitle?: string;
  /** Um parágrafo por item. */
  description: string[];
  className?: string;
};

/**
 * Cartão numerado (`.bn-card-num`): índice, título, subtítulo opcional e
 * descrição separada por uma linha. Use dentro de `NumberedCardGrid`.
 */
export function NumberedCard({
  index,
  title,
  subtitle,
  description,
  className = "",
}: NumberedCardProps) {
  return (
    <li
      className={`relative flex flex-col gap-espaco-3 rounded-md border border-borda bg-superficie p-espaco-6 transition-[border-color,translate] duration-200 ease-abrir after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-0.75 hover:-translate-y-0.75 hover:border-destaque/40 hover:after:pointer-events-auto motion-reduce:hover:translate-y-0 xl:p-espaco-8 ${className}`.trim()}
    >
      <span className="font-sans text-sm leading-none font-semibold tracking-[0.1em] text-destaque tabular-nums">
        {index}
      </span>
      <h3 className="m-0 mt-espaco-2 font-display text-lg leading-6 font-semibold text-texto sm:mt-espaco-4 sm:text-xl sm:leading-[26px] xl:text-2xl xl:leading-[1.25]">
        <Traduzir>{title}</Traduzir>
      </h3>
      {subtitle && (
        <p className="m-0 font-sans text-[17px] leading-[1.45] font-medium text-texto">
          <Traduzir>{subtitle}</Traduzir>
        </p>
      )}
      <div className="mt-espaco-2 flex flex-col gap-espaco-2 border-t border-borda pt-espaco-4">
        {description.map((paragraph) => (
          <p
            key={paragraph}
            className="m-0 text-sm leading-[22px] text-texto-suave sm:text-[15px] sm:leading-6"
          >
            <Traduzir>{paragraph}</Traduzir>
          </p>
        ))}
      </div>
    </li>
  );
}

/** Grade dos cartões numerados: 1 coluna até 860px, 3 acima; espaço de 24px a partir de 1280px. */
export function NumberedCardGrid({
  className = "",
  ...props
}: ComponentProps<"ol">) {
  return (
    <ol
      className={`m-0 grid list-none grid-cols-1 gap-espaco-4 p-0 md:grid-cols-3 xl:gap-espaco-6 ${className}`.trim()}
      {...props}
    />
  );
}
