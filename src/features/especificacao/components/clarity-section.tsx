import { Realce } from "@/components/frase-realce";
import { Section } from "@/components/section";
import { editorialTitle, paragraph } from "./text-styles";
import { Termos } from "@/features/idioma/components/termos";

export function ClaritySection() {
  return (
    <Section
      tone="profundo"
      aria-label="Como a BENEFICIIS ajuda"
      className="md:pt-espaco-16"
    >
      <div className="mx-auto flex max-w-[70ch] flex-col items-center gap-espaco-6 text-center">
        <p data-reveal className={`${editorialTitle} max-w-[26ch]`}>
          Mais clareza sobre seus resultados.
          <br />
          <Realce tone="titulo">
            <Termos>Mais precisão para melhorar seu desempenho.</Termos>
          </Realce>
        </p>
        <div
          data-reveal
          className="flex max-w-[62ch] flex-col gap-espaco-4 text-left"
        >
          <p className={paragraph}>
            <Termos>
              Para entender os resultados de uma empresa, é preciso olhar além
              dos números isolados e compreender a relação entre custos,
              despesas, preços e receitas.
            </Termos>
          </p>
          <p className={paragraph}>
            <Termos>
              A BENEFICIIS desenvolveu uma ferramenta que permite comparar o
              desempenho econômico de diferentes produtos ou espaços,
              identificando ineficiências e fornecendo informações para orientar
              melhorias.
            </Termos>
          </p>
        </div>
      </div>
    </Section>
  );
}
