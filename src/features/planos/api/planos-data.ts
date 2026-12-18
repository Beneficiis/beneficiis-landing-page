import type { CompareRow, NextLink, Plan } from "../types/planos";

export const plans: Plan[] = [
  {
    name: "Uno",
    amount: "1",
    unit: "análise",
    period: "Validade de 24 horas",
    renewal: "Sem renovação automática.",
    tagline: "Comece com uma análise.",
    description:
      "Ideal para conhecer a ferramenta, investigar uma situação específica ou complementar as análises de outro plano.",
  },
  {
    name: "Despertar",
    amount: "11",
    unit: "análises",
    period: "Período de 30 dias",
    renewal: "Com renovação automática.",
    tagline: "Descubra novas oportunidades.",
    description:
      "Um primeiro passo para explorar as ferramentas da BENEFICIIS e identificar novas possibilidades de melhoria nos processos de tomada de decisão.",
  },
  {
    name: "Desenvolvimento",
    amount: "23",
    unit: "análises",
    period: "Período de 30 dias",
    renewal: "Com renovação automática.",
    tagline: "Transforme oportunidades em estratégias.",
    description:
      "Amplie a utilização das ferramentas e desenvolva novas estratégias para potencializar os benefícios econômicos da sua empresa.",
  },
  {
    name: "Lapidação",
    amount: "48",
    unit: "análises",
    period: "Período de 30 dias",
    renewal: "Com renovação automática.",
    tagline: "Aprimore suas operações.",
    description:
      "Utilize as análises para aperfeiçoar procedimentos operacionais rotineiros, com base nas estratégias desenvolvidas.",
  },
  {
    name: "Consolidação",
    amount: "100",
    unit: "análises",
    period: "Período de 30 dias",
    renewal: "Com renovação automática.",
    tagline: "Faça da inteligência econômica parte da sua rotina.",
    description:
      "Incorpore as ferramentas de forma contínua aos processos de tomada de decisão, apoiando a manutenção da competitividade da sua empresa.",
  },
];

export const compareRows: CompareRow[] = [
  {
    label: "Análises disponíveis",
    values: ["1", "11", "23", "48", "100"],
    highlight: true,
  },
  {
    label: "Período",
    values: ["24 horas", "30 dias", "30 dias", "30 dias", "30 dias"],
  },
  {
    label: "Renovação",
    values: [
      "Não automática",
      "Automática",
      "Automática",
      "Automática",
      "Automática",
    ],
  },
];

export const nextLinks: NextLink[] = [
  { href: "/solucoes", label: "Conheça nossas soluções" },
  {
    href: "/especificacao",
    label: "Conheça o Serviço de Especificação",
  },
  { href: "/coordenacao", label: "Conheça o Serviço de Coordenação" },
  { href: "/", label: "Retorne à página inicial" },
];
