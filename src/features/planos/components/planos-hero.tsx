import { ArrowIcon } from "@/components/arrow-icon";
import { ButtonLink } from "@/components/button";
import { Realce } from "@/components/frase-realce";
import { HeroFoto } from "@/components/hero-foto";
import { preCadastro } from "@/components/site-navigation";
import { subtitulo } from "./planos-styles";
import { PorIdioma, Traduzir } from "@/features/idioma/components/traduzir";

export function PlanosHero() {
  return (
    <HeroFoto
      labelledBy="h-hero"
      variant="pagina"
      image="/images/planos-hero.jpg"
      imagePosition="75% 50%"
      bottomVeil
      unoptimized
    >
      <div data-reveal className="flex flex-col gap-espaco-3">
        <h1 id="h-hero" className="m-0 display text-texto">
          <PorIdioma
            pt={
              <>
                Planos <Realce tone="titulo">BENEFICIIS</Realce>
              </>
            }
            en={
              <>
                <Realce tone="titulo">BENEFICIIS</Realce> Plans
              </>
            }
          />
        </h1>
        <p className={subtitulo}>
          <Traduzir>
            Inteligência econômica que acompanha as necessidades da sua empresa.
          </Traduzir>
        </p>
      </div>
      <div
        data-reveal
        className="flex max-w-[62ch] flex-col gap-espaco-3 text-grafite-200"
      >
        <p className="m-0 corpo-lg">
          <Traduzir>
            Cada empresa possui desafios, prioridades e necessidades diferentes
            na hora de tomar decisões.
          </Traduzir>
        </p>
        <p className="m-0 corpo-lg">
          <Traduzir>
            Pensando nisso, a BENEFICIIS desenvolveu cinco modalidades de
            assinatura, com diferentes quantidades de análises e possibilidades
            de utilização de suas ferramentas.
          </Traduzir>
        </p>
        <p className="m-0 corpo-lg">
          <Traduzir>
            Do primeiro contato à utilização contínua, encontre o plano que
            melhor se adapta à sua operação.
          </Traduzir>
        </p>
      </div>
      <div
        data-reveal
        className="mt-espaco-2 flex flex-col items-start gap-espaco-3 max-md:items-stretch"
      >
        <p className="m-0 inline-flex items-center gap-espaco-2 text-sm leading-5 font-medium text-texto-suave">
          <svg
            aria-hidden="true"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="flex-none text-destaque"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 7v5l3 2" />
          </svg>
          <Traduzir>Nossos planos estarão disponíveis em breve.</Traduzir>
        </p>
        <div>
          <ButtonLink
            href={preCadastro.href}
            size="lg"
            className="group max-sm:w-full"
          >
            <Traduzir>{preCadastro.label}</Traduzir>
            <ArrowIcon />
          </ButtonLink>
        </div>
      </div>
    </HeroFoto>
  );
}
