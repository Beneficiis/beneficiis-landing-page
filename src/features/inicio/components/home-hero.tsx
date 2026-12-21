import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { ButtonLink } from "@/components/button";
import { Realce } from "@/components/frase-realce";
import { HeroCarousel, type CarouselSlide } from "@/components/hero-carousel";
import { preCadastro } from "@/components/site-navigation";
import { Eyebrow } from "./eyebrow";
import { Termos } from "@/features/idioma/components/termos";

const titleClass = "max-w-[16ch] display";

function SlideContent({
  title,
  children,
}: {
  title: ReactNode;
  children: ReactNode;
}) {
  return (
    <>
      <Eyebrow translate="no">BENEFICIIS</Eyebrow>
      {title}
      {children}
      <div className="max-md:text-center">
        <ButtonLink
          href={preCadastro.href}
          size="lg"
          className="group max-sm:w-full"
        >
          {preCadastro.label}
          <ArrowIcon />
        </ButtonLink>
      </div>
    </>
  );
}

const slides: CarouselSlide[] = [
  {
    image: "/images/home/hero-intelligence.jpg",
    imagePosition: "50% 20%",
    children: (
      <SlideContent
        title={
          <h1 id="h-hero" className={titleClass}>
            <Realce>Inteligência econômica</Realce> para decisões mais{" "}
            <Realce>vantajosas</Realce>.
          </h1>
        }
      >
        <p className="max-w-[72ch] corpo-lg text-texto-suave">
          <Termos>
            Decisões importantes exigem mais do que informações isoladas. Exigem
            uma visão clara de como custos, operações e resultados se
            relacionam.
          </Termos>
        </p>
      </SlideContent>
    ),
  },
  {
    image: "/images/home/hero-clarity.jpg",
    imagePosition: "50% 50%",
    children: (
      <SlideContent
        title={
          <h2 className={titleClass}>
            Mais <Realce>clareza</Realce> para decidir. Mais{" "}
            <Realce>eficiência</Realce> para o seu negócio.
          </h2>
        }
      >
        <p className="max-w-[72ch] corpo-lg text-texto-suave">
          <Termos>
            A BENEFICIIS desenvolve ferramentas próprias que integram diferentes
            informações econômicas e operacionais para ajudar empresas a tomar
            decisões mais precisas, reduzir custos e identificar oportunidades
            de melhoria.
          </Termos>
        </p>
      </SlideContent>
    ),
  },
  {
    image: "/images/home/hero-decisions.jpg",
    imagePosition: "50% 50%",
    children: (
      <SlideContent
        title={
          <h2 className={titleClass}>
            Decisões <Realce>isoladas</Realce> podem custar{" "}
            <Realce>caro</Realce>.
          </h2>
        }
      >
        <p className="font-display text-lg leading-6 font-medium text-texto sm:text-[22px] sm:leading-[30px]">
          Sua empresa conhece o impacto real de cada decisão sobre seus
          resultados?
        </p>
        <p className="max-w-[72ch] corpo-lg text-texto-suave">
          <Termos>
            Custos de compra, produção, armazenagem e transporte fazem parte de
            uma mesma operação. Quando essas informações são analisadas
            separadamente, identificar as alternativas mais vantajosas se torna
            um desafio.
          </Termos>
        </p>
      </SlideContent>
    ),
  },
  {
    image: "/images/home/hero-opportunities.jpg",
    imagePosition: "50% 50%",
    children: (
      <SlideContent
        title={
          <h2 className={titleClass}>
            <Realce>Oportunidades</Realce> não podem passar{" "}
            <Realce>despercebidas</Realce>.
          </h2>
        }
      >
        <div className="flex max-w-[72ch] flex-col gap-espaco-4">
          <p className="corpo-lg text-texto-suave">
            <Termos>
              O mesmo acontece com o desempenho econômico de produtos e espaços:
              sem uma análise precisa, oportunidades de melhoria podem passar
              despercebidas.
            </Termos>
          </p>
          <p className="corpo-lg text-texto">
            A BENEFICIIS transforma informações dispersas em análises
            integradas, oferecendo mais clareza para decisões economicamente
            vantajosas.
          </p>
        </div>
      </SlideContent>
    ),
  },
];

export function HomeHero() {
  return <HeroCarousel label="Destaques BENEFICIIS" slides={slides} />;
}
