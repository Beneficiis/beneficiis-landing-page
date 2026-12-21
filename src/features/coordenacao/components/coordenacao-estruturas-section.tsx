import { ButtonLink } from "@/components/button";
import { Card } from "@/components/card";
import { Realce } from "@/components/frase-realce";
import { Section } from "@/components/section";
import { preCadastro } from "@/components/site-navigation";
import { ArrowIcon } from "@/components/arrow-icon";
import { botaoPreCadastro } from "./coordenacao-styles";
import { PorIdioma, Termos } from "@/features/idioma/components/termos";

const textoDisplay = "m-0 corpo-lg font-display text-texto";
const cardTitulo =
  "m-0 font-display text-[17px] leading-6 font-medium text-texto sm:text-xl sm:leading-7";
const cardTexto = "m-0 text-texto-suave";

/** "Soluções para diferentes estruturas de operação." (`.estr`) */
export function CoordenacaoEstruturasSection() {
  return (
    <Section tone="profundo" aria-labelledby="h-estruturas">
      <div className="flex flex-col items-center gap-espaco-12">
        <div className="flex w-full max-w-250 flex-col items-center gap-espaco-6 text-center md:gap-espaco-16">
          <h2 data-reveal id="h-estruturas" className="m-0 max-w-[22ch] h1">
            Soluções para diferentes estruturas de operação.
          </h2>
          <div className="grid w-full grid-cols-1 gap-espaco-4 text-left md:grid-cols-2 md:gap-espaco-12">
            <p data-reveal className={textoDisplay}>
              <PorIdioma
                pt={
                  <>
                    Sua empresa possui uma <Realce>única unidade</Realce> de
                    produção ou armazenagem?
                  </>
                }
                en={
                  <>
                    Sua empresa possui uma única{" "}
                    <Realce>production or storage unit</Realce>?
                  </>
                }
              />{" "}
              Ou administra <Realce>diferentes unidades</Realce>, fornecedores e
              destinos?
            </p>
            <p data-reveal className={textoDisplay}>
              O Serviço de Coordenação possui{" "}
              <Realce>seis configurações de análise</Realce>, organizadas
              conforme as{" "}
              <Realce>
                <Termos>relações entre os lugares</Termos>
              </Realce>{" "}
              envolvidos.
            </p>
          </div>
        </div>
        <ul className="m-0 grid w-full max-w-250 list-none grid-cols-1 gap-espaco-6 p-0 md:grid-cols-2">
          <Card data-reveal as="li" className="p-espaco-6 md:p-espaco-8">
            <h3 className={cardTitulo}>
              Para empresas com <Realce>uma unidade</Realce>
            </h3>
            <div className="mt-espaco-1 flex flex-col gap-espaco-3 border-t border-borda pt-espaco-4">
              <p className={cardTexto}>
                <Termos>
                  As análises podem considerar diferentes fornecedores que
                  abastecem uma mesma unidade ou diferentes destinos que recebem
                  seus produtos.
                </Termos>
              </p>
            </div>
          </Card>
          <Card data-reveal as="li" className="p-espaco-6 md:p-espaco-8">
            <h3 className={cardTitulo}>
              Para empresas com <Realce>duas ou mais unidades</Realce>
            </h3>
            <div className="mt-espaco-1 flex flex-col gap-espaco-3 border-t border-borda pt-espaco-4">
              <p className={cardTexto}>
                <Termos>
                  As ferramentas permitem coordenar múltiplos fornecedores,
                  unidades de produção ou armazenagem e locais receptores.
                </Termos>
              </p>
              <p className={cardTexto}>
                <Termos>
                  É possível analisar toda a estrutura ou concentrar a avaliação
                  em relações específicas.
                </Termos>
              </p>
            </div>
          </Card>
        </ul>
        <p
          data-reveal
          className="m-0 max-w-[64ch] text-center corpo-lg text-texto"
        >
          Se a sua empresa possui uma ou várias unidades, as configurações
          permitem analisar diferentes relações de compra, produção, armazenagem
          e distribuição.
        </p>
        <ButtonLink
          href={preCadastro.href}
          size="lg"
          className={botaoPreCadastro}
        >
          {preCadastro.label}
          <ArrowIcon />
        </ButtonLink>
      </div>
    </Section>
  );
}
