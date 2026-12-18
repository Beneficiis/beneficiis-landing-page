import { Section } from "@/components/section";
import { frase, secao, subtitulo } from "./planos-styles";

export function PlanosExperimenteSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-experimente" className={secao}>
      <div className="grid items-start gap-espaco-6 md:grid-cols-2 md:gap-espaco-12">
        <div className="flex flex-col gap-espaco-4">
          <span
            aria-hidden="true"
            className="block h-[3px] w-11 rounded-xs bg-destaque"
          />
          <h2 id="h-experimente" className="m-0 h1">
            Experimente antes de contratar.
          </h2>
          <p className={subtitulo}>
            Conheça as possibilidades da BENEFICIIS sem compromisso.
          </p>
          <p className="m-0 mt-espaco-2 flex items-baseline gap-[0.22em] font-display text-[clamp(44px,6vw,64px)] leading-none font-medium tracking-[-0.02em] text-titulo-destaque">
            <span>30</span>
            <span className="text-[0.38em] font-medium tracking-normal text-texto-suave">
              dias
            </span>
          </p>
        </div>
        <div className="flex max-w-[62ch] flex-col gap-espaco-4">
          <p className="m-0 corpo-lg text-texto-suave">
            A BENEFICIIS prevê um período experimental de 30 dias, com análises
            gratuitas para novos clientes.
          </p>
          <p className="m-0 corpo-lg text-texto-suave">
            Uma oportunidade para conhecer as ferramentas, explorar suas
            aplicações e compreender como elas podem contribuir para as decisões
            econômicas da sua empresa.
          </p>
          <p className={frase}>Sem compromisso de contratação futura.</p>
        </div>
      </div>
    </Section>
  );
}
