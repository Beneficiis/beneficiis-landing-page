import { Section } from "@/components/section";
import {
  CheckCircleIcon,
  RefreshIcon,
  SearchIcon,
  SlidersIcon,
  TargetIcon,
} from "./icons";
import { Traduzir } from "@/features/idioma/components/traduzir";

const benefits = [
  {
    icon: SearchIcon,
    title: "Identificação de ineficiências",
    text: "Reconheça quais produtos ou espaços apresentam desempenho econômico inferior aos demais.",
  },
  {
    icon: TargetIcon,
    title: "Metas mais precisas",
    text: "Utilize valores calculados para estabelecer objetivos de melhoria relacionados a custos, despesas, preços e receitas.",
  },
  {
    icon: SlidersIcon,
    title: "Comparações mais consistentes",
    text: "Avalie produtos e espaços com características e valores econômicos diferentes por meio de índices comparáveis.",
  },
  {
    icon: RefreshIcon,
    title: "Melhoria contínua",
    text: "Identifique oportunidades para implementar ações corretivas e acompanhar o desempenho econômico da operação.",
  },
  {
    icon: CheckCircleIcon,
    title: "Critérios objetivos de avaliação",
    text: "Conte com uma base numérica para fundamentar avaliações de desempenho e decisões relacionadas a bonificações ou penalizações de unidades operacionais.",
  },
];

export function BenefitsSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-benefits">
      <div className="flex flex-col gap-espaco-12">
        <h2 data-reveal id="h-benefits" className="m-0 h1">
          <Traduzir>Quais benefícios sua empresa pode obter?</Traduzir>
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 p-0 md:grid-cols-2 md:gap-x-espaco-16">
          {benefits.map(({ icon, title, text }) => (
            <li
              data-reveal
              key={title}
              className="flex flex-col gap-espaco-2 border-t border-borda py-espaco-6"
            >
              <div className="flex items-center gap-espaco-3">
                <span
                  aria-hidden="true"
                  className="inline-flex flex-none text-destaque [&>svg]:size-5.5"
                >
                  {icon}
                </span>
                <h3 className="m-0 font-display text-xl leading-[26px] font-medium text-texto">
                  <Traduzir>{title}</Traduzir>
                </h3>
              </div>
              <p className="m-0 max-w-[48ch] text-texto-suave">
                <Traduzir>{text}</Traduzir>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
