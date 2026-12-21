"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Button } from "./button";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  /** Texto do botão do rodapé. */
  closeLabel?: string;
};

/**
 * Modal (`.dlg-politica`) com `<dialog>` nativo: foco preso, Esc fecha e o
 * fundo escurecido vem do `::backdrop`. Clicar fora também fecha.
 */
export function Dialog({
  open,
  onClose,
  title,
  children,
  closeLabel = "Fechar",
}: DialogProps) {
  const t = useTraduzir();
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
      className="m-auto max-h-[88vh] w-[min(720px,calc(100vw-32px))] flex-col overflow-hidden rounded-md border border-borda bg-superficie p-0 text-texto shadow-flutuante backdrop:bg-[rgb(10_10_10/0.7)] open:flex sm:max-h-[min(80vh,760px)]"
    >
      <div className="flex items-center justify-between gap-espaco-4 border-b border-borda px-espaco-4 pt-espaco-6 pb-espaco-4 sm:px-espaco-6">
        <h2 id="dialog-title" className="m-0 h3 text-titulo-destaque">
          <Traduzir>{title}</Traduzir>
        </h2>
        <Button
          variant="secundaria"
          aria-label={t("Fechar")}
          onClick={onClose}
          className="min-h-11 w-11 flex-none px-0!"
        >
          <svg
            aria-hidden="true"
            className="flex-none"
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path d="M18 6 6 18" />
            <path d="m6 6 12 12" />
          </svg>
        </Button>
      </div>
      <div className="overflow-y-auto overscroll-contain px-espaco-4 py-espaco-6 sm:px-espaco-6">
        {children}
      </div>
      <div className="flex justify-end border-t border-borda px-espaco-4 py-espaco-4 sm:px-espaco-6">
        <Button onClick={onClose} className="max-sm:w-full">
          <Traduzir>{closeLabel}</Traduzir>
        </Button>
      </div>
    </dialog>
  );
}
