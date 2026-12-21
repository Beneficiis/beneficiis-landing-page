import { Section } from "@/components/section";
import { diretrizes } from "../api/coordenacao-data";

/** "Sua empresa está considerando todos os custos antes de decidir?" */
export function CoordenacaoCustosSection() {
  return (
    <Section aria-labelledby="h-custos">
      <div className="grid grid-cols-1 items-start gap-espaco-8 md:grid-cols-2 md:gap-espaco-16">
        <div className="flex flex-col gap-espaco-4">
          <h2 data-reveal id="h-custos" className="m-0 h1">
            Sua empresa está considerando todos os custos antes de decidir?
          </h2>
          <div className="mt-espaco-4 flex max-w-[72ch] flex-col gap-espaco-4">
            <p data-reveal className="m-0 corpo-lg text-destaque-texto">
              O menor preço de compra nem sempre representa o menor custo para
              uma operação.
            </p>
            <p data-reveal className="m-0 corpo-lg text-texto-suave">
              Uma escolha que parece vantajosa isoladamente pode deixar de ser
              quando os custos de transporte, produção e armazenagem entram na
              análise.
            </p>
          </div>
        </div>
        <dl className="m-0 flex flex-col gap-espaco-4">
          {diretrizes.map(({ term, text }) => (
            <div
              data-reveal
              key={term}
              className="flex flex-col gap-espaco-2 border-b-2 border-destaque py-espaco-6"
            >
              <dt className="titulo text-texto">{term}</dt>
              <dd className="m-0 text-texto-suave">{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </Section>
  );
}
