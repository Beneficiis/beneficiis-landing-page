import type { ComponentProps } from "react";

type PlanCardProps = {
  name: string;
  /** Quantidade de análises, ex.: "11". */
  amount: string;
  /** Unidade da quantidade, ex.: "análises". */
  unit: string;
  period: string;
  renewal: string;
  tagline: string;
  description: string;
};

/** Cartão de plano (`.plano`). Use dentro de `PlanGrid`. */
export function PlanCard({
  name,
  amount,
  unit,
  period,
  renewal,
  tagline,
  description,
}: PlanCardProps) {
  return (
    <li className="flex flex-col gap-espaco-3 rounded-md border border-borda bg-superficie p-espaco-6 transition-[border-color,translate] duration-200 ease-abrir hover:-translate-y-0.75 hover:border-destaque/40 motion-reduce:hover:translate-y-0">
      <h3 className="m-0 font-display text-xl leading-[26px] font-medium text-texto">
        {name}
      </h3>
      <p className="m-0 flex items-baseline gap-1.5">
        <span className="font-display text-[38px] leading-none font-medium tracking-[-0.02em] text-titulo-destaque tabular-nums">
          {amount}
        </span>
        <span className="text-[15px] leading-5 font-medium text-texto-suave">
          {unit}
        </span>
      </p>
      <p className="m-0 text-[13px] leading-[19px] font-semibold text-texto">
        {period}
      </p>
      <p className="m-0 text-[13px] leading-[18px] text-texto-sutil">
        {renewal}
      </p>
      <div aria-hidden="true" className="h-px w-full bg-borda" />
      <div className="flex flex-col gap-espaco-2">
        <p className="m-0 text-sm leading-5 font-semibold text-texto">
          {tagline}
        </p>
        <p className="m-0 corpo-sm text-texto-suave">{description}</p>
      </div>
    </li>
  );
}

/** Grade de planos: 5 colunas, 3 até 1180px, 2 até 820px e 1 até 540px. */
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
  /** Fundo da seção onde a tabela está (usado na coluna fixa e na sombra de rolagem). */
  tone?: "fundo" | "profundo";
  /** Nomes dos planos (colunas). */
  columns: string[];
  rows: {
    label: string;
    values: string[];
    /** Destaca a linha (números grandes em amarelo). */
    highlight?: boolean;
  }[];
};

/**
 * Tabela comparativa de planos (`.plano-tab`). Rola na horizontal em telas
 * pequenas e a primeira coluna fica fixa.
 */
export function PlansTable({
  caption,
  tone = "profundo",
  columns,
  rows,
}: PlansTableProps) {
  const fundo = tone === "fundo" ? "var(--fundo)" : "var(--fundo-profundo)";
  return (
    <div>
      <div
        className="rolagem-amarela w-full overflow-x-auto"
        style={{ ["--tabela-fundo" as string]: fundo }}
      >
        <table className="w-full min-w-160 border-separate border-spacing-0 max-md:min-w-160 md:min-w-190">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr>
              <td className="sticky left-0 border-b border-borda-controle bg-[var(--tabela-fundo)] p-espaco-3 max-md:w-30 max-md:min-w-30 max-md:shadow-[1px_0_0_var(--borda),6px_0_0_var(--tabela-fundo),-4px_0_0_var(--tabela-fundo)] md:w-52 md:p-espaco-4" />
              {columns.map((column) => (
                <th
                  key={column}
                  scope="col"
                  className="border-b border-borda-controle p-espaco-3 text-center font-display text-base leading-[22px] font-medium text-texto md:p-espaco-4"
                >
                  {column}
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
                  {row.label}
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
                    {value}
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
