import type { ReactNode } from "react";
import { ButtonLink } from "@/components/button";
import { ThemeCard } from "@/components/card";
import { Section } from "@/components/section";
import { Tabs } from "@/components/tabs";
import { Eyebrow } from "./eyebrow";
import { BuildingIcon, ChartIcon, ClockIcon, TruckIcon } from "./icons";
import { responsiveLinkClass } from "./responsive-link";
import { Traduzir } from "@/features/idioma/components/traduzir";

type OperationSize = "single" | "multiple";

const topics: {
  icon: ReactNode;
  title: string;
  items: Record<OperationSize, string[]>;
}[] = [
  {
    icon: BuildingIcon,
    title: "Fornecedores e compras",
    items: {
      single: ["Avaliação do mercado fornecedor"],
      multiple: [
        "Avaliação do mercado fornecedor",
        "Alocação do gasto com fornecedores",
        "Equilíbrio entre a sua demanda e o mercado fornecedor",
      ],
    },
  },
  {
    icon: ChartIcon,
    title: "Vendas e mercado consumidor",
    items: {
      single: ["Avaliação da competição no mercado de vendas"],
      multiple: [
        "Avaliação da competição no mercado de vendas",
        "Formação individualizada dos preços dos seus produtos",
        "Equilíbrio entre a sua oferta e o mercado consumidor",
      ],
    },
  },
  {
    icon: ClockIcon,
    title: "Desempenho econômico",
    items: {
      single: [
        "Desempenho econômico dos seus produtos",
        "Desempenho econômico dos seus espaços",
      ],
      multiple: [
        "Desempenho econômico dos seus produtos",
        "Desempenho econômico dos seus espaços",
      ],
    },
  },
  {
    icon: TruckIcon,
    title: "Unidades e abastecimento",
    items: {
      single: [
        "Abastecimento da sua unidade de produção ou armazenagem",
        "Abastecimento dos locais de venda aos consumidores finais",
      ],
      multiple: [
        "Avaliação das suas unidades de produção ou armazenagem",
        "Abastecimento das suas unidades de produção ou armazenagem",
        "Abastecimento dos locais de venda aos consumidores finais",
      ],
    },
  },
];

function TopicGrid({ size }: { size: OperationSize }) {
  return (
    <ul className="m-0 grid list-none grid-cols-1 gap-espaco-6 p-0 text-left min-[761px]:auto-rows-fr min-[761px]:grid-cols-2">
      {topics.map(({ icon, title, items }) => (
        <ThemeCard
          data-reveal
          key={title}
          as="li"
          icon={icon}
          title={title}
          items={items[size]}
        />
      ))}
    </ul>
  );
}

const paragraphClass = "corpo-lg text-texto-suave";

export function SolutionsSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-solutions">
      <div className="flex flex-col gap-espaco-12">
        <div className="flex flex-col items-center gap-espaco-4 text-center">
          <h2 data-reveal id="h-solutions" className="max-w-[24ch] h1">
            <Traduzir>
              Um mapa decisório que coloca sua empresa à frente.
            </Traduzir>
          </h2>
          <div className="mt-espaco-8 grid w-full max-w-250 grid-cols-1 gap-espaco-4 text-left md:mt-espaco-16 md:grid-cols-2 md:gap-espaco-12">
            <div className="flex flex-col gap-espaco-4">
              <p className={paragraphClass}>
                <Traduzir>
                  A abordagem da BENEFICIIS vai além da simples comparação de
                  valores operacionais, contábeis e gerenciais.
                </Traduzir>
              </p>
              <p className={paragraphClass}>
                <Traduzir>
                  Ela constrói um mapa decisório unificando valores de
                  fornecedores, produção, armazenagem, vendas e transporte para
                  chegar então à decisão mais eficiente.
                </Traduzir>
              </p>
            </div>
            <div className="flex flex-col gap-espaco-4">
              <p className={paragraphClass}>
                <Traduzir>
                  Porque decisões complexas se tornam mais eficientes quando
                  diferentes informações são processadas de forma conjunta.
                </Traduzir>
              </p>
              <p
                data-reveal
                className="max-w-[40ch] font-display text-lg leading-[26px] font-medium text-titulo-destaque sm:text-[22px] sm:leading-[30px]"
              >
                <Traduzir>
                  Resultado: sua empresa sempre à frente se beneficiando com a
                  dinâmica do mercado.
                </Traduzir>
              </p>
            </div>
          </div>
        </div>

        <div className="mx-auto flex w-full max-w-250 flex-col gap-espaco-4 text-center">
          <Eyebrow>
            <Traduzir>Nossas Soluções</Traduzir>
          </Eyebrow>
          <Tabs
            variant="segmentado"
            label="Porte da operação"
            defaultIndex={1}
            tabs={[
              { label: "Uma unidade", content: <TopicGrid size="single" /> },
              {
                label: "Duas ou mais unidades",
                content: <TopicGrid size="multiple" />,
              },
            ]}
          />
        </div>

        <div className="flex flex-col items-center gap-espaco-6 text-center">
          <p className={`max-w-[64ch] ${paragraphClass}`}>
            <Traduzir>
              Conheça as soluções da BENEFICIIS e descubra como uma análise
              integrada pode ajudar sua empresa a identificar oportunidades de
              economia e melhorar seu desempenho econômico.
            </Traduzir>
          </p>
          <ButtonLink
            href="/solucoes"
            variant="texto"
            size="lg"
            className={responsiveLinkClass}
          >
            <Traduzir>Conheça nossas soluções</Traduzir>
          </ButtonLink>
        </div>
      </div>
    </Section>
  );
}
