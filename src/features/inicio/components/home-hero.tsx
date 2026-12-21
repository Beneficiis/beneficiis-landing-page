import type { ReactNode } from "react";
import { ArrowIcon } from "@/components/arrow-icon";
import { ButtonLink } from "@/components/button";
import { Realce } from "@/components/frase-realce";
import { HeroCarousel, type CarouselSlide } from "@/components/hero-carousel";
import { preCadastro } from "@/components/site-navigation";
import { Eyebrow } from "./eyebrow";
import { PorIdioma, Traduzir } from "@/features/idioma/components/traduzir";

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
          <Traduzir>{preCadastro.label}</Traduzir>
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
            <PorIdioma
              pt={
                <>
                  <Realce>Inteligência econômica</Realce> para decisões mais{" "}
                  <Realce>vantajosas</Realce>.
                </>
              }
              en={
                <>
                  <Realce>Economic intelligence</Realce> for more{" "}
                  <Realce>advantageous</Realce> decisions.
                </>
              }
            />
          </h1>
        }
      >
        <p className="max-w-[72ch] corpo-lg text-texto-suave">
          <Traduzir>
            Decisões importantes exigem mais do que informações isoladas. Exigem
            uma visão clara de como custos, operações e resultados se
            relacionam.
          </Traduzir>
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
            <Traduzir>
              Mais{" "}
              <Realce>
                <Traduzir>clareza</Traduzir>
              </Realce>{" "}
              para decidir. Mais{" "}
              <Realce>
                <Traduzir>eficiência</Traduzir>
              </Realce>{" "}
              para o seu negócio.
            </Traduzir>
          </h2>
        }
      >
        <p className="max-w-[72ch] corpo-lg text-texto-suave">
          <Traduzir>
            A BENEFICIIS desenvolve ferramentas próprias que integram diferentes
            informações econômicas e operacionais para ajudar empresas a tomar
            decisões mais precisas, reduzir custos e identificar oportunidades
            de melhoria.
          </Traduzir>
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
            <PorIdioma
              pt={
                <>
                  Decisões <Realce>isoladas</Realce> podem custar{" "}
                  <Realce>caro</Realce>.
                </>
              }
              en={
                <>
                  <Realce>Isolated</Realce> decisions can be{" "}
                  <Realce>costly</Realce>.
                </>
              }
            />
          </h2>
        }
      >
        <p className="font-display text-lg leading-6 font-medium text-texto sm:text-[22px] sm:leading-[30px]">
          <Traduzir>
            Sua empresa conhece o impacto real de cada decisão sobre seus
            resultados?
          </Traduzir>
        </p>
        <p className="max-w-[72ch] corpo-lg text-texto-suave">
          <Traduzir>
            Custos de compra, produção, armazenagem e transporte fazem parte de
            uma mesma operação. Quando essas informações são analisadas
            separadamente, identificar as alternativas mais vantajosas se torna
            um desafio.
          </Traduzir>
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
            <Traduzir>
              <Realce>
                <Traduzir>Oportunidades</Traduzir>
              </Realce>{" "}
              não podem passar{" "}
              <Realce>
                <Traduzir>despercebidas</Traduzir>
              </Realce>
              .
            </Traduzir>
          </h2>
        }
      >
        <div className="flex max-w-[72ch] flex-col gap-espaco-4">
          <p className="corpo-lg text-texto-suave">
            <Traduzir>
              O mesmo acontece com o desempenho econômico de produtos e espaços:
              sem uma análise precisa, oportunidades de melhoria podem passar
              despercebidas.
            </Traduzir>
          </p>
          <p className="corpo-lg text-texto">
            <Traduzir>
              A BENEFICIIS transforma informações dispersas em análises
              integradas, oferecendo mais clareza para decisões economicamente
              vantajosas.
            </Traduzir>
          </p>
        </div>
      </SlideContent>
    ),
  },
];

export function HomeHero() {
  return <HeroCarousel label="Destaques BENEFICIIS" slides={slides} />;
}
