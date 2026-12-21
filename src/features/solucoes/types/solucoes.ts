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

export type GrupoBeneficios = {
  id: string;
  /** Rótulo da aba (porte da empresa). */
  rotulo: string;
  /** Frase de abertura; `antes`/`depois` quebram em duas linhas no desktop. */
  intro: { antes: string; depois: string };
  blocos: FeatBloco[];
};
