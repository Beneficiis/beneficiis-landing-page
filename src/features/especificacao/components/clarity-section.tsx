"use client";

import { Realce } from "@/components/frase-realce";
import { Section } from "@/components/section";
import { editorialTitle, paragraph } from "./text-styles";
import { Traduzir, useTraduzir } from "@/features/idioma/components/traduzir";

export function ClaritySection() {
  const t = useTraduzir();
  return (
    <Section
      tone="profundo"
      aria-label={t("Como a BENEFICIIS ajuda")}
      className="md:pt-espaco-16"
    >
      <div className="mx-auto flex max-w-[70ch] flex-col items-center gap-espaco-6 text-center">
        <p data-reveal className={`${editorialTitle} max-w-[26ch]`}>
          <Traduzir>Mais clareza sobre seus resultados.</Traduzir>
          <br />
          <Realce tone="titulo">
            <Traduzir>Mais precisão para melhorar seu desempenho.</Traduzir>
          </Realce>
        </p>
        <div
          data-reveal
          className="flex max-w-[62ch] flex-col gap-espaco-4 text-left"
        >
          <p className={paragraph}>
            <Traduzir>
              Para entender os resultados de uma empresa, é preciso olhar além
              dos números isolados e compreender a relação entre custos,
              despesas, preços e receitas.
            </Traduzir>
          </p>
          <p className={paragraph}>
            <Traduzir>
              A BENEFICIIS desenvolveu uma ferramenta que permite comparar o
              desempenho econômico de diferentes produtos ou espaços,
              identificando ineficiências e fornecendo informações para orientar
              melhorias.
            </Traduzir>
          </p>
        </div>
      </div>
    </Section>
  );
}
