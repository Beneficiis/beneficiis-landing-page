import { Section } from "@/components/section";
import { frase, paragrafo, secao } from "./planos-styles";

export function PlanosAnalisesSection() {
  return (
    <Section aria-labelledby="h-naousadas" className={secao}>
      <div className="mx-auto flex max-w-215 flex-col items-center gap-espaco-4 text-center">
        <h2 data-reveal id="h-naousadas" className="m-0 h1">
          E se você não utilizar todas as suas análises?
        </h2>
        <p data-reveal className={`${frase} mx-auto max-w-[52ch] text-center`}>
          As análises contratadas e não realizadas não precisam ser perdidas.
        </p>
        <div
          data-reveal
          className="mx-auto flex max-w-[62ch] flex-col gap-espaco-4 text-left"
        >
          <p className={paragrafo}>
            Caso seu plano termine com análises pendentes, elas serão
            automaticamente liberadas quando você renovar o plano atual ou
            contratar uma nova modalidade, incluindo o Plano Uno.
          </p>
          <p className={paragrafo}>
            Assim, você poderá retomar a utilização das análises contratadas
            anteriormente.
          </p>
        </div>
      </div>
    </Section>
  );
}
