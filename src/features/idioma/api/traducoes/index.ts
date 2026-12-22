import { comum } from "./comum";
import { coordenacao } from "./coordenacao";
import { especificacao } from "./especificacao";
import { inicio } from "./inicio";
import { planos } from "./planos";
import { preCadastro } from "./pre-cadastro";
import { solucoes } from "./solucoes";

/**
 * Catálogos PT → EN, com o próprio texto em português como chave.
 * Os termos do glossário do cliente (`../termos.ts`) aparecem nas traduções
 * exatamente com a forma em inglês definida lá.
 */
export const traducoes: Record<string, string> = {
  ...comum,
  ...inicio,
  ...coordenacao,
  ...especificacao,
  ...planos,
  ...preCadastro,
  ...solucoes,
};
