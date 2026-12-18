import { Section } from "@/components/section";

const principles = [
  {
    term: "Nossa missão",
    text: "Trabalhar para que nossos clientes se beneficiem com a dinâmica do mercado.",
  },
  {
    term: "Nossa visão",
    text: "Proporcionar análises para decisões economicamente mais vantajosas.",
  },
  {
    term: "Nossos valores",
    text: "Antifragilidade, humildade intelectual, simplicidade, opcionalidade, honra e reputação.",
  },
];

export function EssenceSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-essence">
      <div className="grid grid-cols-1 items-start gap-espaco-8 md:grid-cols-2 md:gap-espaco-16">
        <div className="flex flex-col gap-espaco-4">
          <h2 data-reveal id="h-essence" className="h1">
            Nossa essência
          </h2>
          <p
            data-reveal
            className="m-0 font-display text-lg leading-[26px] font-medium text-titulo-destaque sm:text-[22px] sm:leading-[30px]"
          >
            Ordem aplicada para gerar benefícios claros.
          </p>
          <div className="mt-espaco-4 flex max-w-[72ch] flex-col gap-espaco-4">
            <p data-reveal className="corpo-lg text-texto-suave">
              A BENEFICIIS nasceu de uma convicção: decisões econômicas
              complexas podem ser mais eficientes quando as informações certas
              são analisadas em conjunto.
            </p>
            <p data-reveal className="corpo-lg text-texto-suave">
              Unimos inteligência econômica, precisão e método para transformar
              a complexidade das operações em clareza para a tomada de decisão.
            </p>
          </div>
        </div>
        <dl className="m-0 flex flex-col gap-espaco-4">
          {principles.map(({ term, text }) => (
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
