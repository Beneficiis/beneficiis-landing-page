"use client";

import Link from "next/link";
import { ArrowIcon } from "@/components/arrow-icon";
import { ButtonLink } from "@/components/button";
import { Section } from "@/components/section";
import { preCadastro } from "@/components/site-navigation";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";
import { proximosLinks } from "../api/solucoes-data";

export function SolucoesFinalSection() {
  const traduzir = useTraduzir();
  return (
    <Section
      tone="profundo"
      spacing="compacto"
      aria-labelledby="h-fim"
      className="border-y border-borda"
    >
      <div className="grid items-start gap-espaco-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] md:gap-espaco-16">
        <div className="flex max-w-[52ch] flex-col items-start gap-espaco-3 max-md:max-w-none max-md:items-stretch">
          <h2
            data-reveal
            data-reveal-pending
            id="h-fim"
            className="m-0 font-display text-[22px] leading-7 font-medium text-texto sm:text-[26px] sm:leading-[33px]"
          >
            <Traduzir>
              Decisões melhores começam com informações mais claras.
            </Traduzir>
          </h2>
          <p
            data-reveal
            data-reveal-pending
            className="m-0 corpo-lg text-texto-suave"
          >
            <Traduzir>
              Realize o pré-cadastro da sua empresa e garanta acesso gratuito à
              plataforma da BENEFICIIS por um período experimental de 30 dias,
              sem compromisso de contratação futura.
            </Traduzir>
          </p>
          <ButtonLink
            data-reveal
            data-reveal-pending
            href={preCadastro.href}
            size="xl"
            className="group mt-espaco-3 max-md:self-start max-sm:w-full max-sm:self-stretch"
          >
            <Traduzir>{preCadastro.label}</Traduzir>
            <ArrowIcon />
          </ButtonLink>
        </div>
        <nav
          data-reveal
          data-reveal-pending
          aria-label={traduzir("Continue navegando")}
        >
          <ul className="m-0 flex list-none flex-col p-0">
            {proximosLinks.map(({ href, label }) => (
              <li key={href} className="border-b border-borda first:border-t">
                <Link
                  href={href}
                  className="group flex items-center justify-between gap-espaco-4 py-espaco-3 font-display text-[15px] leading-[22px] font-medium text-texto-suave no-underline transition-colors duration-240 hover:text-texto focus-visible:text-destaque-texto"
                >
                  <Traduzir>{label}</Traduzir>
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
