/**
 * Terminologia base em inglês enviada pelo cliente.
 *
 * Por enquanto só estes termos mudam no modo EN; o restante do texto continua
 * em português até a tradução completa. As formas em inglês seguem o documento
 * do cliente ("Terminologia Base in English"); singulares, plurais e
 * "desempenho econômico" são variações derivadas dos mesmos termos.
 *
 * `nome: true` mantém a grafia em inglês exatamente como está (nomes próprios e
 * siglas). Nos demais termos a primeira letra acompanha a do texto original:
 * "Custos" vira "Costs" e "custos" vira "costs".
 */
type Termo = { pt: string; en: string; nome?: boolean };

const termos: Termo[] = [
  // Coordenação da Produção e da Armazenagem
  {
    pt: "Coordenação da Produção e da Armazenagem",
    en: "Production and Storage Coordenation",
    nome: true,
  },
  { pt: "pontos fornecedores", en: "supplier points" },
  {
    pt: "unidades de produção ou armazenagem",
    en: "production or storage units",
  },
  {
    pt: "unidade de produção ou armazenagem",
    en: "production or storage unit",
  },
  { pt: "locais receptores", en: "receiver locations" },
  { pt: "lugares", en: "places" },
  { pt: "lugar", en: "place" },
  { pt: "equilíbrio", en: "equilibrium" },
  { pt: "avaliações", en: "evaluations" },
  { pt: "avaliação", en: "evaluation" },
  { pt: "indicadores", en: "indicators" },
  { pt: "indicador", en: "indicator" },
  { pt: "gastos", en: "expenditures" },
  { pt: "gasto", en: "expenditure" },
  { pt: "preços", en: "prices" },
  { pt: "preço", en: "price" },
  {
    pt: "Fluxo de Transporte Direcionado (FTD)",
    en: "Directed Transportation Flow (DTF)",
    nome: true,
  },
  {
    pt: "Fluxo de Transporte Sequencial (FTS)",
    en: "Sequential Transportation Flow (STF)",
    nome: true,
  },
  { pt: "FTD", en: "DTF", nome: true },
  { pt: "FTS", en: "STF", nome: true },

  // Especificação do Desempenho Econômico
  {
    pt: "Especificação do Desempenho Econômico",
    en: "Economic Performance Specification",
    nome: true,
  },
  { pt: "custos", en: "costs" },
  { pt: "custo", en: "cost" },
  { pt: "despesas", en: "expenses" },
  { pt: "despesa", en: "expense" },
  { pt: "preços de venda", en: "selling prices" },
  { pt: "preço de venda", en: "selling price" },
  { pt: "receitas", en: "revenues" },
  { pt: "receita", en: "revenue" },
  { pt: "produtos", en: "products" },
  { pt: "produto", en: "product" },
  { pt: "espaços", en: "spaces" },
  { pt: "espaço", en: "space" },
  { pt: "desempenho econômico", en: "economic performance" },
  { pt: "desempenho", en: "performance" },
  { pt: "índices", en: "indices" },
  { pt: "índice", en: "index" },
];

const porChave = new Map(termos.map((t) => [t.pt.toLowerCase(), t]));

const escapar = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * Casa o termo mais longo primeiro ("preços de venda" antes de "preços") e só
 * palavras inteiras, inclusive com acentos.
 */
const padrao = new RegExp(
  `(?<!\\p{L})(?:${[...termos]
    .sort((a, b) => b.pt.length - a.pt.length)
    .map((t) => escapar(t.pt))
    .join("|")})(?!\\p{L})`,
  "giu",
);

/** Troca, no texto em português, os termos do glossário pela forma em inglês. */
export function traduzirTermos(texto: string): string {
  return texto.replace(padrao, (trecho) => {
    const termo = porChave.get(trecho.toLowerCase());
    if (!termo) return trecho;
    if (termo.nome) return termo.en;
    const maiuscula = trecho[0] !== trecho[0].toLowerCase();
    return maiuscula ? termo.en[0].toUpperCase() + termo.en.slice(1) : termo.en;
  });
}
