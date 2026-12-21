import { ArrowIcon } from "@/components/arrow-icon";
import { ButtonLink } from "@/components/button";
import { Realce } from "@/components/frase-realce";
import { HeroFoto } from "@/components/hero-foto";
import { preCadastro } from "@/components/site-navigation";
import { PorIdioma, Traduzir } from "@/features/idioma/components/traduzir";

const veil =
  "linear-gradient(90deg, color-mix(in srgb, var(--fundo-profundo) 94%, transparent) 0%, color-mix(in srgb, var(--fundo-profundo) 86%, transparent) 45%, color-mix(in srgb, var(--fundo-profundo) 40%, transparent) 65%, color-mix(in srgb, var(--fundo-profundo) 22%, transparent) 80%, color-mix(in srgb, var(--fundo-profundo) 22%, transparent) 100%)";

export function SpecificationHero() {
  return (
    <HeroFoto
      labelledBy="h-hero"
      image="/images/specification/hero.jpg"
      imagePosition="70% 50%"
      mirrored={false}
      veil={veil}
      unoptimized
    >
      <h1 data-reveal id="h-hero" className="m-0 display text-texto">
        <PorIdioma
          pt={
            <>
              Especificação do{" "}
              <Realce tone="titulo">Desempenho Econômico</Realce>
            </>
          }
          en={
            <>
              <Realce tone="titulo">Economic Performance</Realce> Specification
            </>
          }
        />
      </h1>
      <p
        data-reveal
        className="m-0 font-display text-lg leading-[26px] font-medium text-texto sm:text-[22px] sm:leading-[30px]"
      >
        <Traduzir>
          Você sabe quais produtos e unidades realmente apresentam os melhores
          resultados?
        </Traduzir>
      </p>
      <p data-reveal className="m-0 max-w-[72ch] corpo-lg text-grafite-200">
        <Traduzir>
          Nem sempre os produtos que mais vendem ou as unidades que mais faturam
          são os que apresentam o melhor desempenho econômico.
        </Traduzir>
      </p>
      <div data-reveal className="mt-espaco-2 max-md:text-center">
        <ButtonLink
          href={preCadastro.href}
          size="lg"
          className="group max-sm:w-full"
        >
          <Traduzir>{preCadastro.label}</Traduzir>
          <ArrowIcon />
        </ButtonLink>
      </div>
    </HeroFoto>
  );
}
