"use client";

import {
  useId,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from "react";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

type Tab = { label: string; content: ReactNode };

type TabsProps = {
  /** Nome da lista de abas, lido pelo leitor de tela. */
  label: string;
  tabs: Tab[];
  /**
   * `sublinhado` (Soluções): texto com barra amarela embaixo da aba ativa.
   * `segmentado` (Início): abas compactas, com borda embaixo da lista.
   */
  variant?: "sublinhado" | "segmentado";
  defaultIndex?: number;
};

const list = {
  sublinhado: "flex gap-espaco-6 border-b border-borda sm:gap-espaco-8",
  segmentado:
    "flex w-full gap-1 border-b border-borda sm:inline-flex sm:w-auto",
};

const tabBase =
  "cursor-pointer text-center transition-colors duration-300 focus-visible:outline-offset-4";

const tabStyles = {
  sublinhado:
    "relative pb-espaco-4 font-display text-base font-medium text-texto-sutil hover:text-texto aria-selected:text-texto sm:text-lg " +
    "aria-selected:after:absolute aria-selected:after:inset-x-0 aria-selected:after:-bottom-px aria-selected:after:h-0.5 aria-selected:after:bg-destaque aria-selected:after:content-[''] max-xs:flex-1 max-xs:px-1",
  segmentado:
    "-mb-px min-h-11 flex-1 rounded-t-md border-b-2 border-transparent px-1 py-2.5 font-sans text-[13px] leading-none font-semibold text-texto-suave outline outline-1 -outline-offset-1 outline-transparent hover:text-texto aria-selected:border-destaque aria-selected:text-texto focus-visible:outline-2 focus-visible:outline-foco sm:flex-none sm:px-5 sm:py-3 sm:text-[15px]",
};

/**
 * Abas acessíveis: setas, Home e End trocam de aba; só a aba ativa entra
 * na ordem do Tab (padrão WAI-ARIA).
 */
export function Tabs({
  label,
  tabs,
  variant = "sublinhado",
  defaultIndex = 0,
}: TabsProps) {
  const t = useTraduzir();
  const id = useId();
  const [active, setActive] = useState(defaultIndex);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function select(index: number) {
    const next = (index + tabs.length) % tabs.length;
    setActive(next);
    refs.current[next]?.focus();
  }

  function onKeyDown(e: KeyboardEvent) {
    const keys: Record<string, number> = {
      ArrowRight: active + 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: tabs.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    select(keys[e.key]);
  }

  return (
    <div>
      <div
        role="tablist"
        aria-label={t(label)}
        onKeyDown={onKeyDown}
        className={list[variant]}
      >
        {tabs.map((tab, i) => (
          <button
            key={tab.label}
            ref={(el) => {
              refs.current[i] = el;
            }}
            id={`${id}-tab-${i}`}
            type="button"
            role="tab"
            aria-selected={active === i}
            aria-controls={`${id}-panel-${i}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => setActive(i)}
            className={`${tabBase} ${tabStyles[variant]}`}
          >
            <Traduzir>{tab.label}</Traduzir>
          </button>
        ))}
      </div>
      {tabs.map((tab, i) => (
        <div
          key={tab.label}
          id={`${id}-panel-${i}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${i}`}
          hidden={active !== i}
          tabIndex={-1}
          className="pt-espaco-6"
        >
          {tab.content}
        </div>
      ))}
    </div>
  );
}
