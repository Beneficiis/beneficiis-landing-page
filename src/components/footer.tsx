"use client";

import Image from "next/image";
import Link from "next/link";
import { navLinks, preCadastro } from "./site-navigation";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

const headingClass = "rotulo mb-espaco-2 text-texto";
const listClass = "flex flex-col gap-espaco-2";
const linkClass = "text-texto-suave hover:text-texto";

export function Footer() {
  const t = useTraduzir();
  return (
    <footer className="bg-fundo-profundo corpo-sm text-texto-suave">
      <div className="wrap flex flex-col gap-espaco-12 pt-espaco-24 pb-espaco-8">
        <div className="grid gap-espaco-8 md:grid-cols-[1fr_1.6fr] md:items-start md:gap-espaco-12">
          <div className="flex items-center gap-espaco-6">
            <Link
              href="/"
              aria-label={t("BENEFICIIS, página inicial")}
              className="block shrink-0 rounded-md"
            >
              <Image
                src="/logos/beneficiis-emblema.svg"
                alt=""
                width={75}
                height={115}
                className="block"
              />
            </Link>
            <p className="m-0 max-w-[22ch] border-l border-borda pl-espaco-6 titulo text-texto">
              <Traduzir>
                Ferramentas que Geram Benefícios Logísticos e Eficiência
                Econômica.
              </Traduzir>
            </p>
          </div>

          <div className="grid gap-espaco-6 xs:grid-cols-3 xs:gap-espaco-8">
            <nav aria-labelledby="rodape-nav">
              <h2 id="rodape-nav" className={headingClass}>
                <Traduzir>Navegação</Traduzir>
              </h2>
              <ul className={listClass}>
                {[...navLinks, preCadastro].map(({ href, label }) => (
                  <li key={href}>
                    <Link href={href} className={linkClass}>
                      <Traduzir>
                        {label === preCadastro.label ? "Pré-cadastro" : label}
                      </Traduzir>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <h2 className={headingClass}>
                <Traduzir>Contato</Traduzir>
              </h2>
              <ul className={listClass}>
                <li>
                  {/* Quebra antes do "@" quando a coluna fica estreita (521–620px e 861–1180px). */}
                  <a
                    href="mailto:contato@beneficiis.com.br"
                    className={`${linkClass} [overflow-wrap:anywhere]`}
                  >
                    contato
                    <wbr />
                    @beneficiis.com.br
                  </a>
                </li>
                <li>
                  <a href="tel:+5548999606496" className={linkClass}>
                    +55 (48) 99960-6496
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className={headingClass}>
                <Traduzir>Redes</Traduzir>
              </h2>
              <ul className={listClass}>
                {/* TODO: trocar pelos links reais quando forem definidos. */}
                <li>
                  <a href="#linkedin" className={linkClass}>
                    LinkedIn
                  </a>
                </li>
                <li>
                  <a href="#instagram" className={linkClass}>
                    Instagram
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-espaco-1 border-t border-borda pt-espaco-6 text-[13px] leading-5 text-texto-sutil">
          <p>
            <Traduzir>
              Rod. Antônio Just, 2470 – Universitário, Criciúma – SC, 88806-005
              | CNPJ: 67.622.718/0001-90
            </Traduzir>
          </p>
          <p>
            <Traduzir>
              © 2026 BENEFICIIS FERRAMENTAS APLICADAS À TOMADA DE DECISÃO LTDA |
              Todos Direitos Reservados.
            </Traduzir>
          </p>
        </div>
      </div>
    </footer>
  );
}
