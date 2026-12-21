"use client";

import Link from "next/link";
import { ButtonLink } from "@/components/button";
import { Section } from "@/components/section";
import { preCadastro } from "@/components/site-navigation";
import { ArrowIcon } from "@/components/arrow-icon";
import { nextLinks } from "../api/coordenacao-data";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

/** Chamada final e "Continue navegando" (`.fim`). */
export function CoordenacaoFinalSection() {
  const t = useTraduzir();
  return (
    <Section aria-labelledby="h-fim" className="md:py-espaco-16!">
      <div className="grid items-start gap-espaco-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] md:gap-espaco-16">
        <div className="flex max-w-[52ch] flex-col items-start gap-espaco-3 max-md:max-w-none max-md:items-stretch">
          <span
            aria-hidden="true"
            className="mb-espaco-2 block h-[3px] w-11 rounded-xs bg-destaque"
          />
          <h2
            id="h-fim"
            className="m-0 font-display text-[22px] leading-7 font-medium text-texto sm:text-[26px] sm:leading-[33px]"
          >
            <Traduzir>
              Sua empresa pode estar diante de oportunidades de economia que
              ainda não identificou.
            </Traduzir>
          </h2>
          <p className="m-0 corpo-lg text-texto-suave">
            <Traduzir>
              Conheça o Serviço de Coordenação da Produção e da Armazenagem e
              descubra como a análise integrada de custos e quantidades pode
              contribuir para decisões mais eficientes.
            </Traduzir>
          </p>
          <ButtonLink
            href={preCadastro.href}
            size="lg"
            className="group mt-espaco-3 h-14 gap-2.5 px-espaco-12 max-md:w-full max-md:px-espaco-6"
          >
            <Traduzir>{preCadastro.label}</Traduzir>
            <ArrowIcon />
          </ButtonLink>
        </div>
        <nav aria-label={t("Continue navegando")} className="flex flex-col">
          {nextLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="group flex items-center justify-between gap-espaco-4 border-b border-borda py-espaco-4 font-display text-[15px] leading-[22px] font-medium text-texto-suave no-underline transition-colors duration-200 first:border-t hover:text-destaque-texto focus-visible:text-destaque-texto"
            >
              <Traduzir>{label}</Traduzir>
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
