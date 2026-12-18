"use client";

import { useState } from "react";
import {
  Button,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/button";
import { buttonSizes, buttonVariants } from "./button-options";

const fieldClass =
  "h-10 rounded-md border border-borda-controle bg-campo-fundo px-espaco-3 text-texto";

export function ButtonPlayground() {
  const [variant, setVariant] = useState<ButtonVariant>("primaria");
  const [size, setSize] = useState<ButtonSize>("md");
  const [label, setLabel] = useState("Faça seu pré-cadastro");
  const [disabled, setDisabled] = useState(false);
  const [clicks, setClicks] = useState(0);

  return (
    <div className="grid gap-espaco-8 md:grid-cols-[1fr_1.2fr]">
      <div className="flex flex-col gap-espaco-4">
        <label className="flex flex-col gap-espaco-1 rotulo">
          Variante
          <select
            value={variant}
            onChange={(e) => setVariant(e.target.value as ButtonVariant)}
            className={fieldClass}
          >
            {buttonVariants.map((v) => (
              <option key={v} value={v}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-espaco-1 rotulo">
          Tamanho
          <select
            value={size}
            onChange={(e) => setSize(e.target.value as ButtonSize)}
            className={fieldClass}
          >
            {buttonSizes.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-espaco-1 rotulo">
          Texto
          <input
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className={fieldClass}
          />
        </label>
        <label className="flex items-center gap-espaco-2 rotulo">
          <input
            type="checkbox"
            checked={disabled}
            onChange={(e) => setDisabled(e.target.checked)}
          />
          Desabilitado
        </label>
      </div>

      <div className="flex min-h-48 flex-col items-start justify-center gap-espaco-4 rounded-md border border-borda bg-superficie p-espaco-6">
        <Button
          variant={variant}
          size={size}
          disabled={disabled}
          onClick={() => setClicks((c) => c + 1)}
        >
          {label}
        </Button>
        <p className="corpo-sm text-texto-suave">Cliques: {clicks}</p>
      </div>
    </div>
  );
}
