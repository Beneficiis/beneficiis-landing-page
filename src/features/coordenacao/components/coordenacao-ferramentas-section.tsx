import { NumberedCard, NumberedCardGrid } from "@/components/numbered-card";
import { Section } from "@/components/section";
import { ferramentas } from "../api/coordenacao-data";

/** "Ferramentas que transformam análises em decisões." (`.ferr-sec`) */
export function CoordenacaoFerramentasSection() {
  return (
    <Section aria-labelledby="h-ferramentas">
      <div className="flex flex-col gap-10 md:gap-espaco-12">
        <div className="grid grid-cols-1 items-end gap-espaco-6 md:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] md:gap-espaco-16">
          <h2 data-reveal id="h-ferramentas" className="m-0 max-w-[18ch] h1">
            Ferramentas que transformam análises em decisões.
          </h2>
          <div className="flex flex-col gap-espaco-4">
            <p
              data-reveal
              className="m-0 flex items-baseline gap-espaco-3 font-sans text-lg leading-[1.3] font-medium text-texto"
            >
              <span className="font-display text-7xl leading-[0.85] font-semibold tracking-[-0.02em] text-destaque md:text-8xl">
                6
              </span>
              <span>ferramentas próprias</span>
            </p>
            <p data-reveal className="m-0 corpo-lg text-texto-suave">
              O Serviço de Coordenação reúne seis ferramentas próprias,
              desenvolvidas para apoiar diferentes decisões econômicas.
            </p>
          </div>
        </div>
        <NumberedCardGrid>
          {ferramentas.map(({ title, subtitle, description }, i) => (
            <NumberedCard
              key={title}
              index={String(i + 1).padStart(2, "0")}
              title={title}
              subtitle={subtitle}
              description={description}
            />
          ))}
        </NumberedCardGrid>
      </div>
    </Section>
  );
}
