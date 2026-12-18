import type { CompareRow, NextLink, Plan, PlanSource } from "../types/planos";

const planSources: PlanSource[] = [
  {
    name: "Uno",
    amount: "1",
    unit: "análise",
    duration: "24 horas",
    autoRenewal: false,
    tagline: "Comece com uma análise.",
    description:
      "Ideal para conhecer a ferramenta, investigar uma situação específica ou complementar as análises de outro plano.",
  },
  {
    name: "Despertar",
    amount: "11",
    unit: "análises",
    duration: "30 dias",
    autoRenewal: true,
    tagline: "Descubra novas oportunidades.",
    description:
      "Um primeiro passo para explorar as ferramentas da BENEFICIIS e identificar novas possibilidades de melhoria nos processos de tomada de decisão.",
  },
  {
    name: "Desenvolvimento",
    amount: "23",
    unit: "análises",
    duration: "30 dias",
    autoRenewal: true,
    tagline: "Transforme oportunidades em estratégias.",
    description:
      "Amplie a utilização das ferramentas e desenvolva novas estratégias para potencializar os benefícios econômicos da sua empresa.",
  },
  {
    name: "Lapidação",
    amount: "48",
    unit: "análises",
    duration: "30 dias",
    autoRenewal: true,
    tagline: "Aprimore suas operações.",
    description:
      "Utilize as análises para aperfeiçoar procedimentos operacionais rotineiros, com base nas estratégias desenvolvidas.",
  },
  {
    name: "Consolidação",
    amount: "100",
    unit: "análises",
    duration: "30 dias",
    autoRenewal: true,
    tagline: "Faça da inteligência econômica parte da sua rotina.",
    description:
      "Incorpore as ferramentas de forma contínua aos processos de tomada de decisão, apoiando a manutenção da competitividade da sua empresa.",
  },
];

export const plans: Plan[] = planSources.map(
  ({ duration, autoRenewal, ...plan }) => ({
    ...plan,
    period: `${autoRenewal ? "Período de" : "Validade de"} ${duration}`,
    renewal: `${autoRenewal ? "Com" : "Sem"} renovação automática.`,
  }),
);

export const compareRows: CompareRow[] = [
  {
    label: "Análises disponíveis",
    values: planSources.map((plan) => plan.amount),
    highlight: true,
  },
  { label: "Período", values: planSources.map((plan) => plan.duration) },
  {
    label: "Renovação",
    values: planSources.map((plan) =>
      plan.autoRenewal ? "Automática" : "Não automática",
    ),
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
