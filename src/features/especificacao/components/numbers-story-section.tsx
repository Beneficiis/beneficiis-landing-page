import Image from "next/image";
import { Realce } from "@/components/frase-realce";
import { Section } from "@/components/section";
import { Kicker } from "./kicker";
import { editorialTitle, paragraph } from "./text-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

export function NumbersStorySection() {
  return (
    <Section aria-labelledby="h-numbers-story">
      <div className="flex flex-col gap-5 md:grid md:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] md:items-stretch md:gap-x-10 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-x-espaco-16">
        <div className="contents md:flex md:flex-col md:gap-espaco-6">
          <div data-reveal className="order-1">
            <Kicker className="mb-espaco-4" />
            <h2
              id="h-numbers-story"
              className={`${editorialTitle} max-w-[20ch]`}
            >
              <Traduzir>
                Nem sempre os números{" "}
                <Realce tone="titulo">
                  <Traduzir>contam a história completa.</Traduzir>
                </Realce>
              </Traduzir>
            </h2>
          </div>
          <p data-reveal className={`${paragraph} order-2`}>
            <Traduzir>
              Conhecer os números é importante, mas entender o que eles revelam
              é essencial.
            </Traduzir>
          </p>
          <div className="order-4 flex max-w-[62ch] flex-col gap-espaco-4">
            <p data-reveal className={paragraph}>
              <Traduzir>
                Dois produtos podem apresentar preços de venda diferentes, assim
                como duas lojas podem gerar receitas distintas.
              </Traduzir>
            </p>
            <p
              data-reveal
              className="m-0 max-w-[42ch] border-l-3 border-destaque py-espaco-1 pl-espaco-4 font-display text-[19px] leading-[27px] font-medium text-titulo-destaque sm:text-2xl sm:leading-8 md:my-espaco-2 md:pl-espaco-6 md:max-lg:text-[21px] md:max-lg:leading-[29px]"
            >
              <Traduzir>
                Mas será que essas diferenças revelam, por si só, qual deles
                apresenta o melhor desempenho econômico?
              </Traduzir>
            </p>
            <p data-reveal className={paragraph}>
              <Traduzir>
                Avaliar apenas o faturamento, o preço de venda ou o custo
                individual pode limitar a compreensão dos resultados.
              </Traduzir>
            </p>
            <p data-reveal className={paragraph}>
              <Traduzir>
                A BENEFICIIS permite ir além dessas comparações, gerando índices
                que mostram o desempenho econômico relativo de cada produto ou
                espaço analisado.
              </Traduzir>
            </p>
          </div>
        </div>
        <figure className="relative order-3 m-0 my-espaco-3 aspect-4/3 overflow-hidden rounded-lg border border-borda sm:aspect-16/10 md:my-0 md:aspect-auto md:min-h-95">
          <Image
            src="/images/specification/numbers-story.jpg"
            alt=""
            fill
            sizes="(min-width: 861px) 45vw, 100vw"
            className="object-cover object-[52%_35%] md:object-[70%_35%]"
          />
        </figure>
      </div>
    </Section>
  );
}
