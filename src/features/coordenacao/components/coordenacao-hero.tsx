import { ButtonLink } from "@/components/button";
import { Realce } from "@/components/frase-realce";
import { HeroFoto } from "@/components/hero-foto";
import { preCadastro } from "@/components/site-navigation";
import { ArrowIcon } from "@/components/arrow-icon";
import { botaoPreCadastro, subtitulo } from "./coordenacao-styles";
import { PorIdioma, Termos } from "@/features/idioma/components/termos";

export function CoordenacaoHero() {
  return (
    <HeroFoto
      labelledBy="h-hero"
      variant="servico"
      image="/images/coordenacao/hero.jpg"
      imagePosition="45% 45%"
    >
      <h1 id="h-hero" className="m-0 display text-texto">
        <PorIdioma
          pt={
            <>
              Coordenação da <Realce tone="titulo">Produção</Realce> e da{" "}
              <Realce tone="titulo">Armazenagem</Realce>
            </>
          }
          en={
            <>
              <Realce tone="titulo">Production</Realce> and{" "}
              <Realce tone="titulo">Storage</Realce> Coordenation
            </>
          }
        />
      </h1>
      <p className={subtitulo}>
        <Termos>
          Mais eficiência em cada etapa. Menos custos para sua empresa.
        </Termos>
      </p>
      <p className="m-0 max-w-[72ch] corpo-lg text-texto-suave">
        Comprar, produzir, armazenar e distribuir envolve decisões que impactam
        diretamente os resultados de uma empresa.
      </p>
      <div className="mt-espaco-2">
        <ButtonLink
          href={preCadastro.href}
          size="lg"
          className={botaoPreCadastro}
        >
          {preCadastro.label}
          <ArrowIcon />
        </ButtonLink>
      </div>
    </HeroFoto>
  );
}
