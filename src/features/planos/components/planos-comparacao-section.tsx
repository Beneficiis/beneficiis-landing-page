import { PlansTable } from "@/components/plans";
import { Section } from "@/components/section";
import { compareRows, plans } from "../api/planos-data";
import { secao } from "./planos-styles";

export function PlanosComparacaoSection() {
  return (
    <Section aria-labelledby="h-compare" className={secao}>
      <h2
        data-reveal
        id="h-compare"
        className="m-0 mb-espaco-6 h1 sm:mb-espaco-8"
      >
        Compare os planos
      </h2>
      <div data-reveal>
        <PlansTable
          caption="Compare os planos"
          tone="fundo"
          columns={plans.map((plan) => plan.name)}
          rows={compareRows}
        />
      </div>
      <p className="m-0 mt-espaco-6 text-texto-suave">
        Os planos com renovação automática poderão ser cancelados a qualquer
        momento.
      </p>
    </Section>
  );
}
