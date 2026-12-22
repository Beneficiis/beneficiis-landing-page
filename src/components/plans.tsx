"use client";

import type { ComponentProps } from "react";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

type PlanCardProps = Omit<ComponentProps<"li">, "children"> & {
  name: string;
  amount: string;
  unit: string;
  period: string;
  renewal: string;
  tagline: string;
  description: string;
};

export function PlanCard({
  name,
  amount,
  unit,
  period,
  renewal,
  tagline,
  description,
  className = "",
  ...props
}: PlanCardProps) {
  return (
    <li
      {...props}
      className={`relative row-span-6 grid grid-rows-subgrid gap-espaco-3 rounded-md border border-borda bg-superficie p-espaco-6 transition-[border-color,translate] duration-200 ease-abrir after:pointer-events-none after:absolute after:inset-x-0 after:top-full after:h-0.75 hover:-translate-y-0.75 hover:border-destaque/40 hover:after:pointer-events-auto motion-reduce:hover:translate-y-0 ${className}`.trim()}
    >
      <h3 className="m-0 font-display text-xl leading-[26px] font-medium text-texto">
        <Traduzir>{name}</Traduzir>
      </h3>
      <p className="m-0 flex items-baseline gap-1.5">
        <span className="font-display text-[38px] leading-none font-medium tracking-[-0.02em] text-titulo-destaque tabular-nums">
          {amount}
        </span>
        <span className="text-[15px] leading-5 font-medium text-texto-suave">
          <Traduzir>{unit}</Traduzir>
        </span>
      </p>
      <p className="m-0 text-[13px] leading-[19px] font-semibold text-texto">
        <Traduzir>{period}</Traduzir>
      </p>
      <p className="m-0 text-[13px] leading-[18px] text-texto-sutil">
        <Traduzir>{renewal}</Traduzir>
      </p>
      <div aria-hidden="true" className="h-px w-full bg-borda" />
      <div className="flex flex-col gap-espaco-2">
        <p className="m-0 text-sm leading-5 font-semibold text-texto">
          <Traduzir>{tagline}</Traduzir>
        </p>
        <p className="m-0 corpo-sm text-texto-suave">
          <Traduzir>{description}</Traduzir>
        </p>
      </div>
    </li>
  );
}

export function PlanGrid({ className = "", ...props }: ComponentProps<"ul">) {
  return (
    <ul
      className={`m-0 grid list-none grid-cols-1 gap-espaco-3 p-0 min-[541px]:grid-cols-2 min-[821px]:grid-cols-3 min-[1181px]:grid-cols-5 ${className}`.trim()}
      {...props}
    />
  );
}

type PlansTableProps = {
  caption: string;
  tone?: "fundo" | "profundo";
  columns: string[];
  rows: {
    label: string;
    values: string[];
    highlight?: boolean;
  }[];
};

export function PlansTable({
  caption,
  tone = "profundo",
  columns,
  rows,
}: PlansTableProps) {
  const t = useTraduzir();
  const fundo = tone === "fundo" ? "var(--fundo)" : "var(--fundo-profundo)";
  return (
    <div>
      <div
        role="region"
        aria-label={t(caption)}
        tabIndex={0}
        className="rolagem-amarela w-full overflow-x-auto"
        style={{ ["--tabela-fundo" as string]: fundo }}
      >
        <table className="w-full min-w-160 border-separate border-spacing-0 max-md:min-w-160 md:min-w-190">
          <caption className="sr-only">
            <Traduzir>{caption}</Traduzir>
          </caption>
          <thead>
            <tr>
              <th
                scope="col"
                className="sticky left-0 border-b border-borda-controle bg-[var(--tabela-fundo)] p-espaco-3 max-md:w-30 max-md:min-w-30 max-md:shadow-[1px_0_0_var(--borda),6px_0_0_var(--tabela-fundo),-4px_0_0_var(--tabela-fundo)] md:w-52 md:p-espaco-4"
              >
                <span className="sr-only">
                  <Traduzir>Característica</Traduzir>
                </span>
              </th>
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="border-b border-borda-controle p-espaco-3 text-center font-display text-base leading-[22px] font-medium text-texto md:p-espaco-4"
                >
                  <Traduzir>{column}</Traduzir>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label} className="[&:last-child>*]:border-b-0">
                <th
                  scope="row"
                  className="sticky left-0 border-b border-borda bg-[var(--tabela-fundo)] p-espaco-3 text-left text-[13px] leading-[18px] font-normal text-texto-sutil max-md:w-30 max-md:min-w-30 max-md:shadow-[1px_0_0_var(--borda),6px_0_0_var(--tabela-fundo),-4px_0_0_var(--tabela-fundo)] md:w-52 md:p-espaco-4 md:text-sm md:leading-5"
                >
                  <Traduzir>{row.label}</Traduzir>
                </th>
                {row.values.map((value, i) => (
                  <td
                    key={i}
                    className={`border-b border-borda p-espaco-3 text-center md:p-espaco-4 ${
                      row.highlight
                        ? "font-display text-xl leading-[26px] font-medium text-titulo-destaque"
                        : "text-[15px] leading-[22px] text-texto-suave"
                    }`}
                  >
                    <Traduzir>{value}</Traduzir>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
