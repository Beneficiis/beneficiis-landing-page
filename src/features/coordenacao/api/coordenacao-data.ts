import {
  BalancaIcon,
  BarrasIcon,
  CaminhaoIcon,
  EngrenagemIcon,
  EtiquetaIcon,
  MiraIcon,
  QuedaIcon,
  ReducaoIcon,
} from "../components/icons";
import type { CardIcone, CardNumerado, NextLink } from "../types/coordenacao";

/** "Todas as variáveis em uma só análise": ganhos abaixo do divisor. */
export const ganhos = [
  { icon: MiraIcon, text: "Decisões mais precisas." },
  { icon: EngrenagemIcon, text: "Operações mais eficientes." },
  { icon: QuedaIcon, text: "Custos menores." },
];

/** "Sua empresa está considerando todos os custos antes de decidir?" */
export const diretrizes = [
  {
    term: "O desafio",
    text: "Por isso, avaliar cada etapa separadamente nem sempre é suficiente.",
  },
  {
    term: "Nossa abordagem",
    text: "A BENEFICIIS considera os custos e as quantidades de insumos e produtos de forma unificada em um motor de cálculo próprio, permitindo identificar combinações economicamente mais vantajosas.",
  },
  {
    term: "O resultado",
    text: "Porque a melhor decisão não depende de um único custo, mas da relação entre todos eles.",
  },
];

/** "Como funciona o Serviço de Coordenação?" */
export const elementos: CardNumerado[] = [
  {
    title: "Pontos fornecedores",
    description: [
      "São as empresas das quais seu negócio adquire matérias-primas, insumos ou produtos destinados à produção ou à armazenagem.",
      "A análise permite avaliar fornecedores considerando os custos envolvidos na operação, e não apenas o preço de compra.",
    ],
  },
  {
    title: "Unidades de produção ou armazenagem",
    description: [
      "São os lugares da sua empresa responsáveis pela fabricação ou pelo armazenamento dos produtos.",
      "As ferramentas analisam os custos e as quantidades envolvidos nessas unidades, auxiliando na identificação das alternativas economicamente mais eficientes.",
    ],
  },
  {
    title: "Locais receptores",
    description: [
      "São os destinos dos produtos, como empresas compradoras ou pontos de venda da própria organização.",
      "A análise considera os custos e as rotas de transporte para orientar decisões relacionadas à distribuição.",
    ],
  },
];

/** "Uma visão integrada de toda a operação" */
export const informacoes = [
  "Custos de compra de insumos ou produtos.",
  "Custos de produção ou armazenagem.",
  "Custos das rotas de transporte.",
  "Quantidades de insumos e produtos disponíveis no mercado.",
];

/** "Ferramentas que transformam análises em decisões." */
export const ferramentas: CardNumerado[] = [
  {
    title: "Equilíbrio",
    subtitle: "Ajuste oferta e demanda com eficiência.",
    description: [
      "Analisa a relação entre a oferta e a demanda de insumos ou produtos, priorizando automaticamente os lugares que apresentam menores custos unitários.",
      "Quando existem mais lugares disponíveis do que o necessário, permite identificar aqueles que podem ser desconsiderados para reduzir o custo total.",
    ],
  },
  {
    title: "Avaliação",
    subtitle: "Conheça a eficiência econômica de cada ponto da operação.",
    description: [
      "Fornece indicadores de custo para fornecedores, unidades de produção ou armazenagem e locais receptores.",
      "Também identifica valores de referência para alcançar a máxima eficiência econômica, oferecendo informações para negociações com fornecedores e melhorias operacionais.",
    ],
  },
  {
    title: "Gasto",
    subtitle: "Analise como os gastos são distribuídos entre suas unidades.",
    description: [
      "Calcula os gastos com compra e transporte de insumos ou produtos para cada unidade de produção ou armazenagem.",
      "Permite trabalhar com valores uniformes ou proporcionais aos custos unitários em cada unidade.",
    ],
  },
  {
    title: "Preço",
    subtitle: "Forme preços considerando as particularidades de cada destino.",
    description: [
      "Auxilia na definição dos preços finais de venda dos produtos.",
      "Os valores podem ser iguais em todos os locais receptores ou ajustados proporcionalmente aos custos unitários em cada local.",
    ],
  },
  {
    title: "Fluxo de Transporte Direcionado (FTD)",
    subtitle: "Avalie o transporte por diferentes percursos.",
    description: [
      "Analisa o transporte realizado em rede através de percursos direcionados que conectam diferentes lugares.",
      "Calcula as quantidades transportadas em cada rota e o custo total do transporte, apoiando a avaliação de alternativas logísticas.",
    ],
  },
  {
    title: "Fluxo de Transporte Sequencial (FTS)",
    subtitle: "Analise percursos contínuos de transporte.",
    description: [
      "Considera o transporte realizado por um único percurso que conecta sequencialmente todos os lugares de interesse.",
      "Permite calcular as quantidades transportadas por rota e o custo total do transporte.",
    ],
  },
];

/** "Quais benefícios sua empresa pode obter?" */
export const beneficios: CardIcone[] = [
  {
    icon: ReducaoIcon,
    title: "Redução do custo total",
    text: "Identifique alternativas economicamente mais vantajosas ao considerar os custos e as quantidades de forma integrada.",
  },
  {
    icon: BalancaIcon,
    title: "Negociações mais fundamentadas",
    text: "Utilize valores de referência para avaliar fornecedores e identificar possibilidades de redução dos custos de compra.",
  },
  {
    icon: BarrasIcon,
    title: "Melhor desempenho das unidades",
    text: "Compare indicadores econômicos e identifique oportunidades de melhoria na produção ou armazenagem.",
  },
  {
    icon: CaminhaoIcon,
    title: "Transporte mais econômico",
    text: "Avalie rotas e custos para orientar decisões sobre operações próprias ou serviços terceirizados de transporte.",
  },
  {
    icon: EtiquetaIcon,
    title: "Preços mais competitivos",
    text: "Com a redução do custo total, sua empresa pode optar por ampliar o lucro, mantendo os preços de venda, ou reduzir os preços, preservando o lucro total, conforme as condições analisadas.",
  },
];

/** "Continue navegando", no fim da página. */
export const nextLinks: NextLink[] = [
  {
    href: "/especificacao",
    label: "Conheça também o Serviço de Especificação do Desempenho Econômico",
  },
  { href: "/solucoes", label: "Conheça nossas soluções" },
  { href: "/planos", label: "Conheça nossos planos" },
  { href: "/", label: "Retorne à página inicial" },
];
