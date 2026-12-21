import { Realce } from "@/components/frase-realce";
import { ganhos } from "../api/coordenacao-data";
import { risco } from "./coordenacao-styles";
import { Termos } from "@/features/idioma/components/termos";

/** "Todas as variáveis em uma só análise." (`.ajuda-ed`) */
export function CoordenacaoAnaliseSection() {
  return (
    <section
      aria-labelledby="h-analise"
      className="bg-grafite-950 pt-espaco-16 pb-espaco-16 md:pb-espaco-24"
    >
      <div className="@container wrap flex flex-col gap-espaco-8">
        <div className="grid grid-cols-1 items-start gap-y-espaco-4 md:grid-cols-2 md:gap-x-espaco-16 md:gap-y-espaco-6">
          <div className="flex flex-col gap-espaco-4">
            <span aria-hidden="true" className={risco} />
            <h2 data-reveal id="h-analise" className="m-0 display text-texto">
              Todas as variáveis{" "}
              <Realce tone="titulo">em uma só análise.</Realce>
            </h2>
          </div>
          <div className="flex max-w-[56ch] flex-col gap-espaco-4">
            <p data-reveal className="m-0 corpo-lg text-texto-suave">
              <Termos>
                Mas como identificar a alternativa mais econômica quando
                diferentes fornecedores, unidades, rotas e custos precisam ser
                considerados ao mesmo tempo?
              </Termos>
            </p>
            <p data-reveal className="m-0 corpo-lg text-texto-suave">
              A BENEFICIIS integra essas informações por meio de ferramentas
              próprias de análise, permitindo identificar as melhores
              alternativas econômicas para coordenar a produção e a armazenagem.
            </p>
          </div>
        </div>
        <hr
          aria-hidden="true"
          className="m-0 w-full border-0 border-t border-borda"
        />
        {/* Abaixo de 484px de conteúdo os itens quebram em 2 colunas; o que sobra fica centralizado. */}
        <ul className="m-0 grid list-none grid-cols-2 gap-x-espaco-8 gap-y-espaco-6 p-0 @min-[484px]:grid-cols-3">
          {ganhos.map(({ icon, text }) => (
            <li
              data-reveal
              key={text}
              className="flex flex-col items-center gap-espaco-3 text-center last:odd:col-span-full @min-[484px]:items-start @min-[484px]:text-left @min-[484px]:last:odd:col-span-1"
            >
              <span aria-hidden="true" className="inline-flex text-destaque">
                {icon}
              </span>
              <p className="m-0 titulo text-texto">
                <Termos>{text}</Termos>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
