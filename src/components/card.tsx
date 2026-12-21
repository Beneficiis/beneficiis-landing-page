import type { ComponentProps, HTMLAttributes, ReactNode } from "react";
import { Traduzir } from "@/features/idioma/components/traduzir";

/** Elementos que um card pode ser (li dentro de listas, article em painéis). */
type CardTag = "div" | "li" | "article";

type CardProps = HTMLAttributes<HTMLElement> & {
  as?: CardTag;
  /** Borda amarela e leve elevação no hover (padrão do protótipo). */
  interactive?: boolean;
};

const surface = "rounded-md border border-borda bg-superficie";

/**
 * Elevação no hover. O pseudo-elemento só recebe o mouse com o card em hover e
 * cobre a faixa de 3px que o card deixa ao subir, evitando o hover piscar.
 */
const hover =
  "relative after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-0.75 hover:after:pointer-events-auto transition-[border-color,translate] duration-200 ease-abrir hover:-translate-y-0.75 hover:border-destaque/40 motion-reduce:hover:translate-y-0";

/** Cartão base (`.cartao`): superfície com borda, coluna com espaço de 12px. */
export function Card({
  as: Tag = "div",
  interactive = true,
  className = "",
  ...props
}: CardProps) {
  return (
    <Tag
      className={`${surface} flex flex-col gap-espaco-3 p-espaco-6 ${
        interactive ? hover : ""
      } ${className}`.trim()}
      {...props}
    />
  );
}

/** Ícone decorativo dos cartões (32px, amarelo). */
function CardIcon({ children }: { children: ReactNode }) {
  return (
    <span aria-hidden="true" className="text-destaque [&>svg]:size-8">
      {children}
    </span>
  );
}

const title = "m-0 titulo text-titulo-destaque max-sm:text-[17px]";

/** Divisor entre o título e o conteúdo dos cartões com ícone. */
const divider = "mt-espaco-1 border-t border-borda pt-espaco-4";

type IconCardProps = Omit<CardProps, "title"> & {
  icon: ReactNode;
  title: string;
};

/** Cartão com ícone, título e texto (`.cartao` + `.cartao-icone`). */
export function IconCard({
  icon,
  title: heading,
  children,
  ...props
}: IconCardProps) {
  return (
    <Card {...props}>
      <CardIcon>{icon}</CardIcon>
      <h3 className={title}>
        <Traduzir>{heading}</Traduzir>
      </h3>
      <p className={`m-0 corpo text-texto-suave ${divider}`}>
        <Traduzir>{children}</Traduzir>
      </p>
    </Card>
  );
}

type ThemeCardProps = Omit<CardProps, "title" | "children"> & {
  icon: ReactNode;
  title: string;
  items: string[];
};

/** Cartão de tema (`.sol-tema`): ícone, título e lista com marcas ✓. */
export function ThemeCard({
  icon,
  title: heading,
  items,
  ...props
}: ThemeCardProps) {
  return (
    <Card {...props}>
      <CardIcon>{icon}</CardIcon>
      <h3 className={title}>
        <Traduzir>{heading}</Traduzir>
      </h3>
      <ul className={`m-0 flex list-none flex-col gap-espaco-3 p-0 ${divider}`}>
        {items.map((item) => (
          <li
            key={item}
            className="flex items-start gap-espaco-3 text-[15px] leading-[22px] text-texto-suave"
          >
            <span
              aria-hidden="true"
              className="flex-none text-sm text-destaque"
            >
              ✓
            </span>
            <span>
              <Traduzir>{item}</Traduzir>
            </span>
          </li>
        ))}
      </ul>
    </Card>
  );
}

/** Painel (`.painel`): caixa maior, sem hover, para blocos de conteúdo. */
export function Panel({
  as: Tag = "article",
  className = "",
  ...props
}: Omit<CardProps, "interactive">) {
  return (
    <Tag
      className={`${surface} flex flex-col gap-espaco-4 p-espaco-6 md:p-espaco-8 ${className}`.trim()}
      {...props}
    />
  );
}

/** Grade de cartões: 4 colunas (3 em `cols={3}`), 2 até 1060px, 1 até 640px. */
export function CardGrid({
  cols = 4,
  className = "",
  ...props
}: ComponentProps<"ul"> & { cols?: 3 | 4 }) {
  return (
    <ul
      className={`m-0 grid list-none grid-cols-1 gap-espaco-4 p-0 sm:grid-cols-2 ${
        cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"
      } ${className}`.trim()}
      {...props}
    />
  );
}
