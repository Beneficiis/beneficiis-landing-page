"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowIcon } from "./arrow-icon";
import { ButtonLink } from "./button";
import { Section } from "./section";
import { preCadastro } from "./site-navigation";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

export type ClosingLink = {
  href: string;
  label: string;
};

type ClosingSectionProps = {
  title: string;
  links: ClosingLink[];
  children: ReactNode;
};

export function ClosingSection({
  title,
  links,
  children,
}: ClosingSectionProps) {
  const t = useTraduzir();
  return (
    <Section aria-labelledby="h-closing" spacing="compacto">
      <div className="grid items-start gap-espaco-8 md:grid-cols-[minmax(0,1.3fr)_minmax(0,0.9fr)] md:gap-espaco-16">
        <div className="flex max-w-[52ch] flex-col items-start gap-espaco-3 max-md:max-w-none max-md:items-stretch">
          <h2
            data-reveal
            id="h-closing"
            className="m-0 font-display text-[22px] leading-7 font-medium text-texto sm:text-[26px] sm:leading-[33px]"
          >
            <Traduzir>{title}</Traduzir>
          </h2>
          {children}
          <ButtonLink
            data-reveal
            href={preCadastro.href}
            size="xl"
            className="group mt-espaco-3 max-md:self-start max-sm:w-full max-sm:self-stretch"
          >
            <Traduzir>{preCadastro.label}</Traduzir>
            <ArrowIcon />
          </ButtonLink>
        </div>
        <nav data-reveal aria-label={t("Continue navegando")}>
          <ul className="m-0 flex list-none flex-col p-0">
            {links.map(({ href, label }) => (
              <li key={href} className="border-b border-borda first:border-t">
                <Link
                  href={href}
                  className="group flex items-center justify-between gap-espaco-4 py-espaco-4 font-display text-[15px] leading-[22px] font-medium text-texto-suave no-underline transition-colors duration-240 hover:text-texto focus-visible:text-destaque-texto"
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
