import { Section } from "@/components/section";
import { frase, paragrafo } from "./planos-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

export function PlanosAnalisesSection() {
  return (
    <Section aria-labelledby="h-naousadas" spacing="compacto">
      <div className="mx-auto flex max-w-215 flex-col items-center gap-espaco-4 text-center">
        <h2 data-reveal id="h-naousadas" className="m-0 h1">
          <Traduzir>E se você não utilizar todas as suas análises?</Traduzir>
        </h2>
        <p data-reveal className={`${frase} mx-auto max-w-[52ch] text-center`}>
          <Traduzir>
            As análises contratadas e não realizadas não precisam ser perdidas.
          </Traduzir>
        </p>
        <div
          data-reveal
          className="mx-auto flex max-w-[62ch] flex-col gap-espaco-4 text-left"
        >
          <p className={paragrafo}>
            <Traduzir>
              Caso seu plano termine com análises pendentes, elas serão
              automaticamente liberadas quando você renovar o plano atual ou
              contratar uma nova modalidade, incluindo o Plano Uno.
            </Traduzir>
          </p>
          <p className={paragrafo}>
            <Traduzir>
              Assim, você poderá retomar a utilização das análises contratadas
              anteriormente.
            </Traduzir>
          </p>
        </div>
      </div>
    </Section>
  );
}
