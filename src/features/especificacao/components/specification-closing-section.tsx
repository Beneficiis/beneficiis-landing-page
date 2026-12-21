import { ClosingSection } from "@/components/closing-section";
import { paragraph } from "./text-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

const links = [
  { href: "/solucoes", label: "Conheça nossas soluções" },
  { href: "/planos", label: "Conheça nossos planos" },
  {
    href: "/coordenacao",
    label:
      "Conheça também o Serviço de Coordenação da Produção e da Armazenagem",
  },
  { href: "/", label: "Retorne à página inicial" },
];

export function SpecificationClosingSection() {
  return (
    <ClosingSection
      title="Transforme informações econômicas em oportunidades de melhoria."
      links={links}
    >
      <p data-reveal className={paragraph}>
        <Traduzir>
          Identificar uma ineficiência é o primeiro passo para corrigi-la.
        </Traduzir>
      </p>
      <p data-reveal className={paragraph}>
        <Traduzir>
          Com o Serviço de Especificação do Desempenho Econômico, sua empresa
          pode compreender melhor o desempenho de seus produtos e espaços,
          estabelecer metas e orientar ações para alcançar resultados
          economicamente mais eficientes.
        </Traduzir>
      </p>
      <p
        data-reveal
        className="m-0 max-w-[40ch] font-display text-lg leading-[26px] font-medium text-titulo-destaque max-md:max-w-none sm:text-[22px] sm:leading-[30px]"
      >
        <Traduzir>
          Conheça melhor seus resultados para decidir onde melhorar.
        </Traduzir>
      </p>
    </ClosingSection>
  );
}
