import { PlanCard, PlanGrid } from "@/components/plans";
import { Section } from "@/components/section";
import { plans } from "../api/planos-data";
import { Traduzir } from "@/features/idioma/components/traduzir";

export function PlanosListaSection() {
  return (
    <Section aria-labelledby="h-planos" spacing="compacto">
      <h2
        data-reveal
        id="h-planos"
        className="m-0 mb-espaco-6 h1 sm:mb-espaco-8"
      >
        <Traduzir>Conheça nossos planos</Traduzir>
      </h2>
      <PlanGrid className="xl:ml-[50%] xl:w-[min(1440px,calc(100vw-128px))] xl:-translate-x-1/2 min-[541px]:max-[820px]:[&>li:last-child:nth-child(odd)]:col-span-full min-[541px]:max-[820px]:[&>li:last-child:nth-child(odd)]:w-[calc((100%-12px)/2)] min-[541px]:max-[820px]:[&>li:last-child:nth-child(odd)]:justify-self-center">
        {plans.map((plan) => (
          <PlanCard data-reveal data-reveal-pending key={plan.name} {...plan} />
        ))}
      </PlanGrid>
    </Section>
  );
}
