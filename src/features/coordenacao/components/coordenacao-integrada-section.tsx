import Image from "next/image";
import { informacoes } from "../api/coordenacao-data";
import { Traduzir } from "@/features/idioma/components/traduzir";

/** Véu da direita para a esquerda: o texto fica à direita, sobre o escuro. */
const desktopVeil =
  "linear-gradient(270deg, color-mix(in srgb, var(--fundo-profundo) 94%, transparent) 0%, color-mix(in srgb, var(--fundo-profundo) 86%, transparent) 40%, color-mix(in srgb, var(--fundo-profundo) 45%, transparent) 66%, color-mix(in srgb, var(--fundo-profundo) 10%, transparent) 100%)";

/**
 * Véu uniforme até 1279px: abaixo disso o bloco de texto (600px) cobre mais da
 * metade da foto e o degradê fica claro demais atrás dele.
 */
const solidVeil = "color-mix(in srgb, var(--fundo-profundo) 84%, transparent)";

/**
 * Banner "Uma visão integrada de toda a operação" (`.integrada-banner`).
 * No protótipo o min-height de 520px não inclui o padding (content-box), então
 * a altura total é 520 + 2×64 = 648px no celular e 520 + 2×48 = 616px no desktop.
 */
export function CoordenacaoIntegradaSection() {
  return (
    <section
      aria-labelledby="h-integrada"
      className="relative isolate flex min-h-162 items-center overflow-hidden bg-grafite-950 py-espaco-16 md:min-h-154 md:py-espaco-12"
    >
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <Image
          src="/images/coordenacao/visao-integrada.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-[20%_50%]"
        />
        <div
          className="absolute inset-0 xl:hidden"
          style={{ background: solidVeil }}
        />
        <div
          className="absolute inset-0 max-xl:hidden"
          style={{ background: desktopVeil }}
        />
      </div>
      <div className="relative z-2 wrap w-full">
        <div className="flex flex-col gap-espaco-6 md:ml-auto md:max-w-150">
          <div className="flex flex-col gap-espaco-4">
            <h2 data-reveal id="h-integrada" className="m-0 h1">
              <Traduzir>Uma visão integrada de toda a operação</Traduzir>
            </h2>
            <p data-reveal className="m-0 corpo-lg text-texto">
              <Traduzir>
                Ao conectar fornecedores, unidades e destinos, a BENEFICIIS
                considera quatro informações essenciais:
              </Traduzir>
            </p>
          </div>
          <ul
            data-reveal
            className="m-0 flex list-none flex-col gap-espaco-3 p-0"
          >
            {informacoes.map((item) => (
              <li key={item} className="flex items-start gap-espaco-3">
                <span
                  aria-hidden="true"
                  className="mt-[9px] size-2 flex-none rounded-full bg-destaque"
                />
                <span>
                  <Traduzir>{item}</Traduzir>
                </span>
              </li>
            ))}
          </ul>
          <p data-reveal className="m-0 corpo-lg text-texto">
            <Traduzir>
              O resultado é uma análise integrada que permite identificar
              alternativas para reduzir o custo total da empresa.
            </Traduzir>
          </p>
        </div>
      </div>
    </section>
  );
}
