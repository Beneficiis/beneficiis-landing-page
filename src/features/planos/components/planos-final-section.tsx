import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { Section } from "@/components/section";
import { preCadastro } from "@/components/site-navigation";
import { nextLinks } from "../api/planos-data";
import { ArrowIcon } from "./arrow-icon";
import { paragrafo, secao } from "./planos-styles";

export function PlanosFinalSection() {
  return (
    <Section aria-labelledby="h-fim" className={secao}>
      <div className="grid items-start gap-espaco-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] md:gap-espaco-16">
        <div className="flex max-w-[52ch] flex-col items-start gap-espaco-3 max-md:max-w-none max-md:items-stretch">
          <h2
            data-reveal
            id="h-fim"
            className="m-0 font-display text-[22px] leading-7 font-medium text-texto sm:text-[26px] sm:leading-[33px]"
          >
            Prepare-se para decidir com mais inteligência.
          </h2>
          <p data-reveal className={paragrafo}>
            Os planos de assinatura da BENEFICIIS estão em desenvolvimento.
          </p>
          <p data-reveal className={paragrafo}>
            Enquanto isso, você pode realizar seu pré-cadastro para acompanhar o
            lançamento da plataforma e receber informações sobre a
            disponibilidade das ferramentas.
          </p>
          <ButtonLink
            data-reveal
            href={preCadastro.href}
            size="lg"
            className="group mt-espaco-3 h-14 gap-2.5 px-espaco-12 max-md:self-start max-md:px-espaco-6 max-sm:w-full max-sm:self-stretch"
          >
            {preCadastro.label}
            <ArrowIcon />
          </ButtonLink>
        </div>
        <nav data-reveal aria-label="Continue navegando">
          <ul className="m-0 flex list-none flex-col p-0">
            {nextLinks.map(({ href, label }) => (
              <li key={href} className="border-b border-borda first:border-t">
                <Link
                  href={href}
                  className="group flex items-center justify-between gap-espaco-4 py-espaco-3 font-display text-[15px] leading-[22px] font-medium text-texto-suave no-underline transition-colors duration-240 hover:text-texto focus-visible:text-destaque-texto"
                >
                  {label}
                  <span className="flex-none text-destaque">
                    <ArrowIcon size={18} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </Section>
  );
}
