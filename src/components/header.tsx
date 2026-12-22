"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SeletorIdioma } from "@/features/idioma/components/seletor-idioma";
import { Button, ButtonLink } from "./button";
import { MenuMobile } from "./menu-mobile";
import { navLinks, preCadastro } from "./site-navigation";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";
import { useAplicarIdioma } from "@/features/idioma/hooks/use-aplicar-idioma";

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const t = useTraduzir();
  useAplicarIdioma();

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) =>
      e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-20 border-b border-borda bg-fundo-profundo">
      <nav
        aria-label={t("Principal")}
        className="wrap flex min-h-(--altura-nav) items-center justify-between gap-espaco-4"
      >
        <Link
          href="/"
          aria-label={t("BENEFICIIS, página inicial")}
          translate="no"
          className="flex min-h-11 items-center gap-espaco-3 font-display text-[17px] font-semibold tracking-[0.04em] text-destaque no-underline"
        >
          <Image
            src="/logos/beneficiis-emblema.svg"
            alt=""
            width={39}
            height={60}
            priority
            className="block h-15 w-auto"
          />
          <span>BENEFICIIS</span>
        </Link>

        <div className="hidden items-center gap-espaco-1 lg:flex">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="relative flex min-h-(--altura-nav) items-center px-espaco-3 text-texto-sutil transition-colors duration-300 hover:text-texto focus-visible:outline-offset-[-4px] aria-[current=page]:text-texto aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-3 aria-[current=page]:after:bottom-0 aria-[current=page]:after:h-[3px] aria-[current=page]:after:rounded-t-[3px] aria-[current=page]:after:bg-destaque aria-[current=page]:after:content-['']"
              style={{ textDecoration: "none" }}
            >
              <Traduzir>{label}</Traduzir>
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-espaco-2">
          <SeletorIdioma className="max-md:hidden" />
          <div className={open ? "hidden" : "max-sm:hidden"}>
            <ButtonLink href={preCadastro.href} className="min-h-11">
              <Traduzir>{preCadastro.label}</Traduzir>
            </ButtonLink>
          </div>
          <div className="lg:hidden">
            <Button
              variant="secundaria"
              aria-label={t(open ? "Fechar menu" : "Abrir menu")}
              aria-expanded={open}
              aria-controls="menu-tela"
              onClick={() => setOpen((v) => !v)}
              className="min-h-11 w-11 px-0!"
            >
              <svg
                aria-hidden="true"
                width="22"
                height="22"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              >
                {open ? (
                  <path d="M6 6l12 12M18 6L6 18" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </Button>
          </div>
        </div>
      </nav>

      <MenuMobile
        open={open}
        pathname={pathname}
        onNavigate={() => setOpen(false)}
      />
    </header>
  );
}
