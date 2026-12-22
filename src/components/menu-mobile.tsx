"use client";

import Link from "next/link";
import { useId } from "react";
import { ButtonLink } from "./button";
import { navLinks, preCadastro } from "./site-navigation";
import { SeletorIdioma } from "@/features/idioma/components/seletor-idioma";
import {
  PorIdioma,
  Traduzir,
  useTraduzir,
} from "@/features/idioma/components/traduzir";

type MenuMobileProps = {
  open: boolean;
  pathname: string;
  onNavigate: () => void;
};

export function MenuMobile({ open, pathname, onNavigate }: MenuMobileProps) {
  const t = useTraduzir();
  const idiomaId = useId();
  return (
    <>
      <div
        aria-hidden="true"
        data-open={open}
        onClick={onNavigate}
        className="menu-fundo"
      />
      <div
        id="menu-tela"
        role="dialog"
        aria-modal="true"
        aria-label={t("Menu")}
        data-open={open}
        inert={!open}
        className="menu-tela"
      >
        <nav
          aria-label={t("Menu móvel")}
          className="menu-tela-links flex flex-col gap-espaco-1 px-espaco-4 py-espaco-8 sm:px-espaco-6"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              onClick={onNavigate}
              aria-current={pathname === href ? "page" : undefined}
              className="flex min-h-12 w-full items-center rounded-md px-espaco-4 titulo text-texto no-underline aria-[current=page]:bg-superficie-2 aria-[current=page]:text-titulo-destaque"
            >
              <Traduzir>{label}</Traduzir>
            </Link>
          ))}
          <div className="mt-espaco-6 flex items-center justify-between px-espaco-4 md:hidden">
            <span id={idiomaId} className="titulo text-texto-sutil">
              <PorIdioma pt="Idioma" en="Language" />
            </span>
            <SeletorIdioma labelledBy={idiomaId} />
          </div>
          <ButtonLink
            href={preCadastro.href}
            size="lg"
            onClick={onNavigate}
            className="mt-espaco-4 min-h-12 w-full max-sm:h-auto max-sm:min-h-13 md:mt-espaco-6"
          >
            <Traduzir>{preCadastro.label}</Traduzir>
          </ButtonLink>
        </nav>
      </div>
    </>
  );
}
