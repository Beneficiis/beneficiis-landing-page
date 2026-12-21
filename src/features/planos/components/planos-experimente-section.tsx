import { Section } from "@/components/section";
import { frase, paragrafo, subtitulo } from "./planos-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

export function PlanosExperimenteSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-experimente" spacing="compacto">
      <div className="grid items-start gap-espaco-6 md:grid-cols-2 md:gap-espaco-12">
        <div data-reveal className="flex flex-col gap-espaco-4">
          <span
            aria-hidden="true"
            className="block h-[3px] w-11 rounded-xs bg-destaque"
          />
          <h2 id="h-experimente" className="m-0 h1">
            <Traduzir>Experimente antes de contratar.</Traduzir>
          </h2>
          <p className={subtitulo}>
            <Traduzir>
              Conheça as possibilidades da BENEFICIIS sem compromisso.
            </Traduzir>
          </p>
          <p className="m-0 mt-espaco-2 flex items-baseline gap-[0.22em] font-display text-[clamp(44px,6vw,64px)] leading-none font-medium tracking-[-0.02em] text-titulo-destaque">
            <span>30</span>
            <span className="text-[0.38em] font-medium tracking-normal text-texto-suave">
              <Traduzir>dias</Traduzir>
            </span>
          </p>
        </div>
        <div data-reveal className="flex max-w-[62ch] flex-col gap-espaco-4">
          <p className={paragrafo}>
            <Traduzir>
              A BENEFICIIS prevê um período experimental de 30 dias, com
              análises gratuitas para novos clientes.
            </Traduzir>
          </p>
          <p className={paragrafo}>
            <Traduzir>
              Uma oportunidade para conhecer as ferramentas, explorar suas
              aplicações e compreender como elas podem contribuir para as
              decisões econômicas da sua empresa.
            </Traduzir>
          </p>
          <p className={frase}>
            <Traduzir>Sem compromisso de contratação futura.</Traduzir>
          </p>
        </div>
      </div>
    </Section>
  );
}
