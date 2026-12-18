import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { Section } from "@/components/section";
import { preCadastro } from "@/components/site-navigation";
import { nextLinks } from "../api/planos-data";
import { ArrowIcon } from "./arrow-icon";
import { secao } from "./planos-styles";

export function PlanosFinalSection() {
  return (
    <Section aria-labelledby="h-fim" className={secao}>
      <div className="grid items-start gap-espaco-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] md:gap-espaco-16">
        <div className="flex max-w-[52ch] flex-col items-start gap-espaco-3 max-md:max-w-none max-md:items-stretch">
          <h2
            id="h-fim"
            className="m-0 font-display text-[22px] leading-7 font-medium text-texto sm:text-[26px] sm:leading-[33px]"
          >
            Prepare-se para decidir com mais inteligência.
          </h2>
          <p className="m-0 corpo-lg text-texto-suave">
            Os planos de assinatura da BENEFICIIS estão em desenvolvimento.
          </p>
          <p className="m-0 corpo-lg text-texto-suave">
            Enquanto isso, você pode realizar seu pré-cadastro para acompanhar o
            lançamento da plataforma e receber informações sobre a
            disponibilidade das ferramentas.
          </p>
          <ButtonLink
            href={preCadastro.href}
            size="lg"
            className="group mt-espaco-3 h-14 gap-2.5 px-espaco-12 max-md:w-full max-md:px-espaco-6"
          >
            {preCadastro.label}
            <ArrowIcon />
          </ButtonLink>
        </div>
        <nav aria-label="Continue navegando" className="flex flex-col">
          {nextLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center justify-between gap-espaco-4 border-b border-borda py-espaco-3 font-display text-[15px] leading-[22px] font-medium text-texto-suave no-underline transition-colors duration-200 first:border-t hover:text-texto focus-visible:text-destaque-texto"
            >
              {label}
              <span className="flex-none text-destaque">
                <ArrowIcon size={18} />
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </Section>
  );
}
