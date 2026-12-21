export type FeatImagem = {
  src: string;
  alt: string;
  /** `object-position` da foto, ex.: "40% 50%". */
  position: string;
};

export type Beneficio = {
  titulo: string;
  /** Tópicos exibidos com marcador amarelo. */
  pontos: string[];
};

export type FeatBloco = {
  imagem: FeatImagem;
  beneficios: Beneficio[];
};

export type Pergunta = {
  /** Número exibido no rótulo, ex.: "01". */
  numero: string;
  /** Pergunta exibida como cabeçalho clicável do card. */
  pergunta: string;
  /** Resposta revelada ao expandir o card. */
  resposta: string;
};

export type Transicao = {
  id: string;
  /** Título grande, centralizado. */
  titulo: string;
  /** Parágrafos da coluna da esquerda. */
  esquerda: string[];
  /** Parágrafos da coluna da direita. */
  direita: string[];
  /** Destaca em amarelo o último parágrafo da coluna direita. */
  realceDireita?: boolean;
};

export type GrupoBeneficios = {
  id: string;
  /** Rótulo da aba (porte da empresa). */
  rotulo: string;
  /** Frase de abertura; `antes`/`depois` quebram em duas linhas no desktop. */
  intro: { antes: string; depois: string };
  blocos: FeatBloco[];
};
