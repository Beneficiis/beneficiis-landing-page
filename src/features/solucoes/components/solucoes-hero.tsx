import { ArrowIcon } from "@/components/arrow-icon";
import { ButtonLink } from "@/components/button";
import { Realce } from "@/components/frase-realce";
import { HeroFoto } from "@/components/hero-foto";
import { preCadastro } from "@/components/site-navigation";
import { PorIdioma, Traduzir } from "@/features/idioma/components/traduzir";

export function SolucoesHero() {
  return (
    <HeroFoto
      labelledBy="h-hero"
      variant="pagina"
      image="/images/solucoes/hero.jpg"
      imagePosition="50% 38%"
      bottomVeil
      unoptimized
    >
      <h1
        data-reveal
        data-reveal-pending
        id="h-hero"
        className="m-0 display text-texto"
      >
        <PorIdioma
          pt={
            <>
              <Realce tone="titulo">Benefícios</Realce> das Nossas{" "}
              <Realce tone="titulo">Soluções</Realce>
            </>
          }
          en={
            <>
              <Realce tone="titulo">Benefits</Realce> of Our{" "}
              <Realce tone="titulo">Solutions</Realce>
            </>
          }
        />
      </h1>
      <p
        data-reveal
        data-reveal-pending
        className="m-0 max-w-[56ch] text-lg leading-7 text-texto-suave max-md:text-[17px] max-md:leading-[27px]"
      >
        <Traduzir>
          Os benefícios que colocam sua empresa à frente por meio de decisões
          mais vantajosas com as ferramentas da BENEFICIIS.
        </Traduzir>
      </p>
      <div data-reveal data-reveal-pending className="mt-espaco-2">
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
