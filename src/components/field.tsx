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
  /** Controle de 48px com texto de 16px, usado nos formulários. */
  large?: boolean;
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
  large,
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
        className={`flex ${large ? "h-12" : "h-10"} items-stretch overflow-hidden rounded-md border bg-campo-fundo transition-[border-color,box-shadow] duration-150 focus-within:border-foco focus-within:shadow-[0_0_0_3px_color-mix(in_srgb,var(--foco)_30%,transparent)] ${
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
          className={`h-full min-w-0 flex-1 border-0 bg-campo-fundo px-espaco-3 ${large ? "text-base" : "text-sm"} leading-[22px] text-texto outline-none placeholder:text-texto-sutil`}
          {...props}
        />
      </div>
      {message && (
        <p
          id={messageId}
          role={error ? "alert" : undefined}
          className={`m-0 ${
            large ? "text-sm leading-5" : "legenda"
          } ${error ? "text-erro" : "text-texto-sutil"}`}
        >
          <Traduzir>{message}</Traduzir>
        </p>
      )}
    </div>
  );
}

const checkboxBox =
  "relative m-0 grid flex-none cursor-pointer appearance-none place-content-center rounded-[6px] border border-borda-controle bg-campo-fundo transition-[background-color,border-color,box-shadow] duration-150 before:h-1.5 before:w-2.5 before:-mt-0.5 before:-rotate-45 before:scale-0 before:border-b-2 before:border-l-2 before:border-sobre-destaque before:transition-transform before:duration-150 before:ease-abrir before:content-[''] not-checked:group-hover:border-texto-sutil checked:border-destaque checked:bg-destaque checked:before:scale-100 focus-visible:border-foco focus-visible:shadow-[0_0_0_3px_color-mix(in_srgb,var(--foco)_30%,transparent)] focus-visible:outline-none";

/**
 * Caixa de seleção com texto (`.aut`). `children` é o texto, pode ter links.
 * `large` é a versão do aceite: caixa de 22px e texto de 16px.
 */
export function Checkbox({
  children,
  className = "",
  large,
  ...props
}: Omit<ComponentProps<"input">, "type"> & { large?: boolean }) {
  return (
    <label
      className={`group flex cursor-pointer items-start gap-espaco-3 ${
        large
          ? "py-espaco-3 text-base leading-6 text-texto"
          : "text-sm leading-5 text-texto-suave"
      } ${className}`.trim()}
    >
      <input
        type="checkbox"
        className={`${checkboxBox} ${large ? "mt-px size-[22px]" : "size-5"}`}
        {...props}
      />
      <span>
        <Traduzir>{children}</Traduzir>
      </span>
    </label>
  );
}
