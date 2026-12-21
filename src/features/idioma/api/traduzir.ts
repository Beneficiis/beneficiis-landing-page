import { traduzirTermos } from "./termos";
import { traducoes } from "./traducoes";

const normalizar = (texto: string) => texto.replace(/\s+/g, " ").trim();

const catalogo = new Map(
  Object.entries(traducoes).map(([pt, en]) => [normalizar(pt), en]),
);

const avisados = new Set<string>();

/**
 * Tradução para o inglês de um texto do site, procurada pelo próprio texto em
 * português (os catálogos ficam em `./traducoes`). Os espaços nas pontas são
 * mantidos, para não colar o texto nos elementos vizinhos.
 *
 * Um texto sem tradução cai no glossário do cliente (`traduzirTermos`), e em
 * desenvolvimento aparece um aviso no console.
 */
export function traduzir(texto: string): string {
  const chave = normalizar(texto);
  if (!/\p{L}/u.test(chave)) return texto;

  const en = catalogo.get(chave);
  if (en === undefined) {
    if (process.env.NODE_ENV !== "production" && !avisados.has(chave)) {
      avisados.add(chave);
      console.warn(`[idioma] Texto sem tradução: "${chave}"`);
    }
    return traduzirTermos(texto);
  }

  const inicio = texto.match(/^\s*/)?.[0] ? " " : "";
  const fim = texto.match(/\s*$/)?.[0] ? " " : "";
  return `${inicio}${en}${fim}`;
}
