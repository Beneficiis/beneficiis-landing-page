import { ButtonLink } from "@/components/button";
import { Realce } from "@/components/frase-realce";
import { HeroFoto } from "@/components/hero-foto";
import { preCadastro } from "@/components/site-navigation";
import { ArrowIcon } from "./arrow-icon";
import { subtitulo } from "./planos-styles";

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
          Planos{" "}
          <Realce tone="titulo">BENEFICIIS</Realce>
        </h1>
        <p className={subtitulo}>
          Inteligência econômica que acompanha as necessidades da sua empresa.
        </p>
      </div>
      <div
        data-reveal
        className="flex max-w-[62ch] flex-col gap-espaco-3 text-[color:var(--grafite-200)]"
      >
        <p className="m-0 corpo-lg">
          Cada empresa possui desafios, prioridades e necessidades diferentes na
          hora de tomar decisões.
        </p>
        <p className="m-0 corpo-lg">
          Pensando nisso, a BENEFICIIS desenvolveu cinco modalidades de
          assinatura, com diferentes quantidades de análises e possibilidades de
          utilização de suas ferramentas.
        </p>
        <p className="m-0 corpo-lg">
          Do primeiro contato à utilização contínua, encontre o plano que melhor
          se adapta à sua operação.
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
          Nossos planos estarão disponíveis em breve.
        </p>
        <div>
          <ButtonLink
            href={preCadastro.href}
            size="lg"
            className="group max-sm:w-full"
          >
            {preCadastro.label}
            <ArrowIcon />
          </ButtonLink>
        </div>
      </div>
    </HeroFoto>
  );
}
