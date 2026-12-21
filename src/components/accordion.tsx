import type { ComponentProps } from "react";
import { Traduzir } from "@/features/idioma/components/traduzir";

type AccordionItemProps = {
  title: string;
  /** Tópicos exibidos com marcador amarelo. */
  points: string[];
  defaultOpen?: boolean;
};

/**
 * Item do accordion (`.feat-acc`), feito com `<details>` nativo: teclado,
 * leitor de tela e abertura/fechamento já funcionam sem JavaScript.
 */
export function AccordionItem({
  title,
  points,
  defaultOpen = false,
}: AccordionItemProps) {
  return (
    <details open={defaultOpen} className="group">
      <summary className="flex min-h-11 list-none items-center justify-between gap-espaco-4 rounded-sm focus-visible:outline-offset-4 [&::-webkit-details-marker]:hidden">
        <h3 className="m-0 min-w-0 font-display text-lg leading-6 font-medium tracking-[-0.01em] text-texto transition-colors duration-150 group-hover:text-titulo-destaque">
          <Traduzir>{title}</Traduzir>
        </h3>
        <svg
          aria-hidden="true"
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="flex-none text-destaque transition-transform duration-200 ease-abrir group-open:rotate-180"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <ul className="m-0 flex list-none flex-col gap-1.5 p-0 pt-espaco-3 pb-espaco-1">
        {points.map((point) => (
          <li
            key={point}
            className="relative pl-espaco-6 text-[15px] leading-[23px] text-texto-suave before:absolute before:top-2 before:left-0 before:size-1.5 before:rounded-full before:bg-destaque before:content-['']"
          >
            {point}
          </li>
        ))}
      </ul>
    </details>
  );
}

/** Agrupa os itens separando-os por uma linha fina. */
export function Accordion({ className = "", ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`flex flex-col [&>details+details]:mt-espaco-3 [&>details+details]:border-t [&>details+details]:border-borda [&>details+details]:pt-espaco-3 ${className}`.trim()}
      {...props}
    />
  );
}
