import type { GrupoBeneficios, Pergunta, Transicao } from "../types/solucoes";

/**
 * Textos de transição entre as seções, em layout de título centralizado com
 * duas colunas de apoio (a última linha da direita em destaque).
 */
export const transicoes: Record<"perguntas" | "resultados", Transicao> = {
  perguntas: {
    id: "h-transicao-perguntas",
    titulo: "Quantas dessas perguntas você consegue responder com segurança?",
    esquerda: [
      "As ferramentas de inteligência econômica desenvolvidas pela BENEFICIIS auxiliam sua empresa a encontrar essas e outras respostas.",
    ],
    direita: [
      "Confira todas elas nos benefícios de cada uma das nossas soluções.",
    ],
    highlighted:
      "As ferramentas de inteligência econômica desenvolvidas pela BENEFICIIS auxiliam sua empresa a encontrar essas e outras respostas.",
  },
  resultados: {
    id: "h-transicao-resultados",
    titulo:
      "Com as soluções da BENEFICIIS, os resultados em números se transformam em benefícios diretos.",
    esquerda: [
      "Suas decisões se tornam claras e vantajosas economicamente.",
    ],
    direita: [
      "E sua empresa passa então a reduzir custos e a identificar ineficiências se colocando à frente no mercado.",
    ],
    highlighted:
      "E sua empresa passa então a reduzir custos e a identificar ineficiências se colocando à frente no mercado.",
  },
};

/**
 * As cinco perguntas da seção "Algumas perguntas que toda empresa deveria
 * fazer": a pergunta é o cabeçalho clicável e a resposta é revelada ao expandir
 * (mesmo comportamento dos benefícios das soluções).
 */
export const perguntas: Pergunta[] = [
  {
    pergunta: "Você conhece o custo total dos seus produtos?",
    resposta:
      "O preço de aquisição de um insumo representa apenas uma parte dos custos envolvidos em uma operação. Fornecimento, produção, armazenagem e transporte também podem influenciar esse resultado.",
  },
  {
    pergunta:
      "Seus fornecedores representam as alternativas economicamente mais vantajosas?",
    resposta:
      "O menor preço de compra nem sempre corresponde ao menor custo total. Analisar diferentes condições de fornecimento pode revelar novas possibilidades.",
  },
  {
    pergunta:
      "Todos os seus produtos apresentam um desempenho econômico satisfatório?",
    resposta:
      "Um produto com alto volume de vendas não necessariamente apresenta a melhor relação entre custo e preço de venda. Você conhece essa relação em cada produto?",
  },
  {
    pergunta:
      "Você conhece o desempenho econômico de cada unidade da sua empresa?",
    resposta:
      "Diferentes unidades operacionais podem apresentar diferentes relações entre despesas e receitas. Compreender essas diferenças ajuda a identificar oportunidades de melhoria.",
  },
  {
    pergunta: "Suas decisões consideram a operação como um todo?",
    resposta:
      "Uma escolha vantajosa para determinado setor pode gerar custos adicionais em outra etapa. Analisar essas relações é fundamental para compreender o desempenho econômico do negócio.",
  },
];

/** Fotos dos blocos (compartilhadas entre as duas configurações de porte). */
const fotos = {
  fornecimento: {
    src: "/images/solucoes/fornecimento.jpg",
    alt: "Dois profissionais com capacete e colete de segurança conferem informações em um tablet no galpão de uma fábrica.",
    position: "40% 50%",
  },
  unidades: {
    src: "/images/solucoes/unidades.jpg",
    alt: "Vista aérea de um polo industrial com galpões e a malha urbana ao fundo.",
    position: "50% 58%",
  },
  produtos: {
    src: "/images/solucoes/produtos.jpg",
    alt: "Conferência de produtos e insumos em prateleiras de um centro de armazenagem.",
    position: "56% 45%",
  },
  distribuicao: {
    src: "/images/solucoes/distribuicao.jpg",
    alt: "Vista aérea de um centro de distribuição com caminhões nas docas e pátios de manobra.",
    position: "50% 50%",
  },
} as const;

/**
 * As duas abas da seção de benefícios. A primeira (uma unidade) é a aberta por
 * padrão, como no protótipo. O lado da imagem alterna por posição: ímpares à
 * direita, pares à esquerda (ver FeatBlock).
 */
export const grupos: GrupoBeneficios[] = [
  {
    id: "uma-unidade",
    rotulo: "Uma unidade",
    intro: {
      antes: "Benefícios das soluções para empresas com uma unidade",
      depois: "de produção ou armazenagem.",
    },
    blocos: [
      {
        imagem: fotos.fornecimento,
        beneficios: [
          {
            titulo: "Avaliação do mercado fornecedor",
            pontos: [
              "Identificação do fornecedor mais barato.",
              "Valores de fronteira para a compra em cada fornecedor concorrente.",
              "Argumento com número na negociação com cada fornecedor.",
            ],
          },
          {
            titulo: "Avaliação da competição no mercado de vendas",
            pontos: [
              "Identificação da unidade mais barata.",
              "Valores de fronteira para o preço de venda em cada unidade (a sua e de concorrentes).",
              "Informação precisa sobre a posição da sua empresa no mercado.",
            ],
          },
        ],
      },
      {
        imagem: fotos.produtos,
        beneficios: [
          {
            titulo: "Desempenho econômico dos seus produtos",
            pontos: [
              "Identificação do produto mais eficiente.",
              "Valores de fronteira para o custo e o preço de venda de cada produto.",
              "Meta clara de custo para cada equipe.",
              "Informação precisa do preço de venda para cada segmento de mercado.",
            ],
          },
          {
            titulo: "Desempenho econômico dos seus espaços",
            pontos: [
              "Identificação do espaço mais eficiente.",
              "Valores de fronteira para a despesa e a receita de cada espaço.",
              "Meta clara de despesa e de receita para cada equipe.",
            ],
          },
        ],
      },
      {
        imagem: fotos.distribuicao,
        beneficios: [
          {
            titulo: "Abastecimento da sua unidade de produção ou armazenagem",
            pontos: [
              "Valor de fronteira por quilômetro rodado do frete.",
              "Configuração de fluxo de transporte mais barata em cada caso.",
              "Exame do desempenho da transportadora empregada, ou uso da configuração mais barata para o próprio frete.",
            ],
          },
          {
            titulo: "Abastecimento dos locais de venda aos consumidores finais",
            pontos: [
              "Valor de fronteira por quilômetro rodado do frete.",
              "Configuração de fluxo de transporte mais barata em cada caso.",
              "Exame do desempenho da transportadora empregada, ou uso da configuração mais barata para o próprio frete.",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "duas-ou-mais-unidades",
    rotulo: "Duas ou mais unidades",
    intro: {
      antes:
        "Benefícios das soluções para empresas com duas ou mais unidades",
      depois: "de produção ou armazenagem.",
    },
    blocos: [
      {
        imagem: fotos.fornecimento,
        beneficios: [
          {
            titulo: "Equilíbrio entre a sua demanda e o mercado fornecedor",
            pontos: [
              "Priorização automática dos fornecedores e das unidades mais baratas.",
              "Redução direta do custo total quando houver excedente de lugares.",
            ],
          },
          {
            titulo: "Avaliação do mercado fornecedor",
            pontos: [
              "Identificação do fornecedor mais barato.",
              "Valores de fronteira para a compra em cada fornecedor concorrente.",
              "Argumento com número na negociação com cada fornecedor.",
            ],
          },
          {
            titulo: "Alocação do gasto com fornecedores",
            pontos: [
              "Diferenças no gasto de cada uma das suas unidades, por meio da alocação individualizada.",
              "Informação decisiva sobre a localização de cada unidade em relação ao mercado fornecedor.",
            ],
          },
        ],
      },
      {
        imagem: fotos.unidades,
        beneficios: [
          {
            titulo: "Equilíbrio entre a sua oferta e o mercado consumidor",
            pontos: [
              "Priorização automática das unidades e dos locais mais baratos.",
              "Redução direta do custo total quando houver excedente de lugares.",
            ],
          },
          {
            titulo: "Avaliação das suas unidades de produção ou armazenagem",
            pontos: [
              "Identificação da sua unidade mais eficiente.",
              "Valores de fronteira para o custo de produção ou armazenagem em cada unidade.",
              "Meta clara de eficiência para cada equipe.",
            ],
          },
          {
            titulo: "Avaliação da competição no mercado de vendas",
            pontos: [
              "Identificação da unidade mais barata.",
              "Valores de fronteira para o preço de venda em cada unidade (suas e de concorrentes).",
              "Informação precisa sobre a posição da sua empresa no mercado.",
            ],
          },
        ],
      },
      {
        imagem: fotos.produtos,
        beneficios: [
          {
            titulo: "Formação individualizada dos preços dos seus produtos",
            pontos: [
              "Descontos aos locais que geram fretes mais baratos, com fidelização e redução geral do frete.",
              "Informação decisiva sobre a localização de cada local de venda.",
              "Parâmetro de ajuste que permite tornar igual o preço em todos os locais.",
            ],
          },
          {
            titulo: "Desempenho econômico dos seus produtos",
            pontos: [
              "Identificação do produto mais eficiente.",
              "Valores de fronteira para o custo e o preço de venda de cada produto.",
              "Meta clara de custo para cada equipe.",
              "Informação precisa do preço de venda para cada segmento de mercado.",
            ],
          },
          {
            titulo: "Desempenho econômico dos seus espaços",
            pontos: [
              "Identificação do espaço mais eficiente.",
              "Valores de fronteira para a despesa e a receita de cada espaço.",
              "Meta clara de despesa e de receita para cada equipe.",
            ],
          },
        ],
      },
      {
        imagem: fotos.distribuicao,
        beneficios: [
          {
            titulo:
              "Abastecimento das suas unidades de produção ou armazenagem",
            pontos: [
              "Valor de fronteira por quilômetro rodado do frete.",
              "Configuração de fluxo de transporte mais barata em cada caso.",
              "Exame do desempenho da transportadora empregada, ou uso da configuração mais barata para o próprio frete.",
            ],
          },
          {
            titulo: "Abastecimento dos locais de venda aos consumidores finais",
            pontos: [
              "Valor de fronteira por quilômetro rodado do frete.",
              "Configuração de fluxo de transporte mais barata em cada caso.",
              "Exame do desempenho da transportadora empregada, ou uso da configuração mais barata para o próprio frete.",
            ],
          },
        ],
      },
    ],
  },
];

/** Links secundários da seção final ("Continue navegando"). */
export const proximosLinks = [
  { href: "/planos", label: "Conheça nossos planos" },
  { href: "/especificacao", label: "Conheça o Serviço de Especificação" },
  { href: "/coordenacao", label: "Conheça o Serviço de Coordenação" },
  { href: "/", label: "Retorne à página inicial" },
] as const;
