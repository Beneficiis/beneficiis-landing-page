import { Card } from "@/components/card";
import { Section } from "@/components/section";
import {
  BoxIcon,
  FactoryIcon,
  LayersIcon,
  StoreIcon,
  TruckIcon,
} from "./icons";
import { paragraph, sectionHeader } from "./text-styles";
import { Termos } from "@/features/idioma/components/termos";

const applications = [
  {
    icon: BoxIcon,
    title: "Produtos",
    text: "Compare custos e preços de venda para identificar diferenças de desempenho econômico entre produtos.",
  },
  {
    icon: FactoryIcon,
    title: "Fábricas e centros de distribuição",
    text: "Avalie o desempenho econômico de diferentes unidades, considerando suas despesas e receitas.",
  },
  {
    icon: StoreIcon,
    title: "Lojas e pontos de venda",
    text: "Compare unidades comerciais e identifique quais apresentam maiores índices de ineficiência econômica.",
  },
  {
    icon: TruckIcon,
    title: "Caminhões e operações de transporte",
    text: "Analise comparativamente o desempenho econômico de diferentes veículos utilizados na operação.",
  },
  {
    icon: LayersIcon,
    title: "Insumos e despesas operacionais",
    text: "Apoie a avaliação de gastos com energia elétrica, água, matérias-primas, embalagens e itens de manutenção.",
  },
];

export function ApplicationsSection() {
  return (
    <Section aria-labelledby="h-applications">
      <div className="flex flex-col gap-espaco-12">
        <div className={sectionHeader}>
          <h2 data-reveal id="h-applications" className="m-0 h1">
            Onde sua empresa pode aplicar essa solução?
          </h2>
          <p data-reveal className={paragraph}>
            O Serviço de Especificação pode apoiar análises econômicas em
            diferentes áreas da operação.
          </p>
        </div>
        <ul className="m-0 grid list-none grid-cols-1 gap-espaco-4 p-0 min-[561px]:grid-cols-2 lg:grid-cols-5 min-[561px]:max-lg:[&>li:last-child:nth-child(odd)]:col-span-full min-[561px]:max-lg:[&>li:last-child:nth-child(odd)]:w-[calc((100%-var(--espaco-4))/2)] min-[561px]:max-lg:[&>li:last-child:nth-child(odd)]:justify-self-center">
          {applications.map(({ icon, title, text }) => (
            <Card as="li" data-reveal key={title} className="lg:px-5">
              <span
                aria-hidden="true"
                className="inline-flex text-destaque [&>svg]:size-7"
              >
                {icon}
              </span>
              <h3 className="m-0 titulo text-texto">
                <Termos>{title}</Termos>
              </h3>
              <p className="m-0 text-texto-suave">
                <Termos>{text}</Termos>
              </p>
            </Card>
          ))}
        </ul>
      </div>
    </Section>
  );
}
