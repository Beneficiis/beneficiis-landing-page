"use client";

import Image from "next/image";
import Link from "next/link";
import { navLinks, preCadastro } from "./site-navigation";
import {
  InstagramIcon,
  LinkedInIcon,
  MailIcon,
  PhoneIcon,
  WhatsAppIcon,
} from "./footer-icons";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

const headingClass = "rotulo mb-espaco-2 text-texto";
const listClass = "flex flex-col gap-espaco-2";
const linkClass = "text-texto-suave hover:text-texto";
// Ícone à esquerda, alinhado ao título da coluna e à primeira linha do texto.
const contactClass = `${linkClass} inline-flex items-start gap-espaco-2`;
const contactIconClass = "mt-0.5 shrink-0";

const socialClass =
  "flex size-10 items-center justify-center rounded-full border border-borda text-texto-suave transition-colors duration-240 hover:border-destaque hover:text-destaque focus-visible:text-destaque";

// Mensagem que já vem escrita ao abrir a conversa (traduzida no modo EN).
const mensagemWhatsApp =
  "Olá! Quero entender como a BENEFICIIS pode ajudar minha empresa a reduzir custos de produção, armazenagem e transporte.";

export function Footer() {
  const t = useTraduzir();
  const redes = [
    {
      href: "https://www.linkedin.com/company/beneficiis",
      label: "LinkedIn",
      Icone: LinkedInIcon,
    },
    {
      href: "https://www.instagram.com/beneficiis.app/",
      label: "Instagram",
      Icone: InstagramIcon,
    },
    {
      href: `https://wa.me/5548999606496?text=${encodeURIComponent(t(mensagemWhatsApp))}`,
      label: "WhatsApp",
      Icone: WhatsAppIcon,
    },
  ];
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

          <div className="grid gap-espaco-6 xs:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)_auto] xs:gap-espaco-8">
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
                  {/* Se a coluna ficar estreita (ex.: em inglês, perto de 521px e 861px), quebra antes do "@". */}
                  <a
                    href="mailto:contato@beneficiis.com.br"
                    className={contactClass}
                  >
                    <MailIcon size={18} className={contactIconClass} />
                    <span className="min-w-0 [overflow-wrap:anywhere]">
                      contato
                      <wbr />
                      @beneficiis.com.br
                    </span>
                  </a>
                </li>
                <li>
                  <a href="tel:+5548999606496" className={contactClass}>
                    <PhoneIcon size={18} className={contactIconClass} />
                    <span>
                      <span className="whitespace-nowrap">+55 (48)</span>{" "}
                      <span className="whitespace-nowrap">99960-6496</span>
                    </span>
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h2 className={headingClass}>
                <Traduzir>Redes</Traduzir>
              </h2>
              <ul className="flex flex-col items-start gap-espaco-3">
                {redes.map(({ href, label, Icone }) => (
                  <li key={label}>
                    <a
                      href={href}
                      aria-label={label}
                      title={label}
                      className={socialClass}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Icone />
                    </a>
                  </li>
                ))}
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
