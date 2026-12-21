import { ButtonLink } from "@/components/button";
import { Panel } from "@/components/card";
import { Section } from "@/components/section";
import { Termos } from "@/features/idioma/components/termos";

const services = [
  {
    id: "h-service-coordination",
    title: "Coordenação da Produção e da Armazenagem",
    subtitle: "Reduza custos com decisões mais inteligentes.",
    description:
      "A BENEFICIIS analisa compra, produção, armazenagem e transporte de forma integrada para reduzir o custo total da operação.",
    href: "/coordenacao",
    linkLabel: "Conheça o Serviço de Coordenação",
  },
  {
    id: "h-service-specification",
    title: "Especificação do Desempenho Econômico",
    subtitle: "Entenda o desempenho de cada produto e espaço da sua empresa.",
    description:
      "A BENEFICIIS analisa custos, despesas, preços de venda e receitas para comparar o desempenho econômico de produtos e espaços.",
    href: "/especificacao",
    linkLabel: "Conheça o Serviço de Especificação",
  },
];

export function ServicesSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-services">
      <div className="flex flex-col gap-espaco-12">
        <h2 data-reveal id="h-services" className="h1">
          Nossos Serviços
        </h2>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-espaco-4">
          {services.map((service) => (
            <Panel
              data-reveal
              key={service.id}
              aria-labelledby={service.id}
              className="gap-espaco-3! md:px-espaco-12!"
            >
              <h3
                id={service.id}
                className="m-0 max-w-107 font-display text-xl leading-[26px] font-medium sm:text-[22px] sm:leading-7"
              >
                <Termos>{service.title}</Termos>
              </h3>
              <p className="m-0 font-display text-base leading-6 font-medium text-titulo-destaque sm:text-[17px]">
                <Termos>{service.subtitle}</Termos>
              </p>
              <p className="m-0 mb-espaco-2 text-sm leading-[22px] text-texto-suave sm:text-[15px] sm:leading-6">
                <Termos>{service.description}</Termos>
              </p>
              <ButtonLink
                href={service.href}
                variant="texto-destaque"
                className="mt-auto h-auto self-start py-espaco-2 whitespace-normal"
              >
                {service.linkLabel}
              </ButtonLink>
            </Panel>
          ))}
        </div>
      </div>
    </Section>
  );
}
