"use client";

import type { ComponentProps, ReactNode } from "react";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

type FieldProps = Omit<ComponentProps<"input">, "id"> & {
  id: string;
  label: string;
  /** Mensagem de erro; deixa a borda e o rótulo vermelhos. */
  error?: string;
  /** Texto de ajuda abaixo do campo. */
  help?: string;
  /** Texto fixo antes do valor, ex.: "R$". */
  prefix?: ReactNode;
};

/**
 * Campo de texto (`.bn-field`): rótulo, controle, ajuda e erro ligados por
 * `aria-describedby`. O foco desenha um anel amarelo no controle inteiro.
 */
export function Field({
  id,
  label,
  error,
  help,
  prefix,
  required,
  placeholder,
  className = "",
  ...props
}: FieldProps) {
  const t = useTraduzir();
  const messageId = `${id}-msg`;
  const message = error ?? help;

  return (
    <div className={`flex flex-col gap-1.5 ${className}`.trim()}>
      <label
        htmlFor={id}
        className={`rotulo ${error ? "text-erro" : "text-texto"}`}
      >
        <Traduzir>{label}</Traduzir>
        {required && (
          <span aria-hidden="true" className="ml-1 text-erro">
            *
          </span>
        )}
      </label>
      <div
        className={`flex h-10 items-stretch overflow-hidden rounded-md border bg-campo-fundo transition-[border-color,box-shadow] duration-150 focus-within:border-foco focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--foco)_30%,transparent)] ${
          error
            ? "border-erro"
            : "border-borda-controle hover:border-texto-sutil"
        }`}
      >
        {prefix && (
          <span className="inline-flex items-center bg-superficie-3 px-espaco-3 text-[13px] leading-none font-semibold text-texto-suave">
            {prefix}
          </span>
        )}
        <input
          id={id}
          required={required}
          aria-required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          placeholder={placeholder && t(placeholder)}
          className="h-full min-w-0 flex-1 border-0 bg-campo-fundo px-espaco-3 text-sm leading-[22px] text-texto outline-none placeholder:text-texto-sutil"
          {...props}
        />
      </div>
      {message && (
        <p
          id={messageId}
          role={error ? "alert" : undefined}
          className={`m-0 legenda ${error ? "text-erro" : "text-texto-sutil"}`}
        >
          <Traduzir>{message}</Traduzir>
        </p>
      )}
    </div>
  );
}

/** Caixa de seleção com texto (`.aut`). `children` é o texto, pode ter links. */
export function Checkbox({
  children,
  className = "",
  ...props
}: Omit<ComponentProps<"input">, "type">) {
  return (
    <label
      className={`flex cursor-pointer items-start gap-espaco-3 text-sm leading-5 text-texto-suave sm:text-base sm:leading-6 ${className}`.trim()}
    >
      <input
        type="checkbox"
        className="mt-0.5 size-5 flex-none cursor-pointer accent-destaque"
        {...props}
      />
      <span>
        <Traduzir>{children}</Traduzir>
      </span>
    </label>
  );
}
