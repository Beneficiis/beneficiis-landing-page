import Image, { type StaticImageData } from "next/image";
import { ButtonLink } from "./button";
import { Section } from "./section";
import { preCadastro } from "./site-navigation";

type CtaSectionProps = {
  /** Foto à direita (a partir de 861px), com véu escuro sobre o texto. */
  image?: string | StaticImageData;
};

export function CtaSection({ image }: CtaSectionProps) {
  return (
    <Section
      tone="superficie"
      aria-labelledby="h-chamada"
      className={
        image
          ? "relative isolate overflow-hidden bg-fundo-profundo md:flex md:min-h-[min(58vw,880px)] md:items-center"
          : ""
      }
    >
      {image && (
        <div aria-hidden="true" className="absolute inset-0 z-0 max-md:hidden">
          <Image
            src={image}
            alt=""
            fill
            sizes="100vw"
            className="object-cover object-[50%_30%]"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(270deg, transparent 34%, color-mix(in srgb, var(--fundo-profundo) 60%, transparent) 50%, color-mix(in srgb, var(--fundo-profundo) 90%, transparent) 62%, var(--fundo-profundo) 68%, var(--fundo-profundo) 100%)",
            }}
          />
        </div>
      )}
      <div
        className={`flex flex-col items-start gap-espaco-12 max-sm:items-center ${
          image ? "relative z-2 md:max-w-[calc(50%_-_24px)]" : ""
        }`}
      >
        <div className="flex max-w-[64ch] flex-col gap-espaco-6">
          <h2 id="h-chamada" className="h1">
            Decisões melhores começam com informações mais claras.
          </h2>
          <p className="corpo-lg text-texto-suave">
            Realize o pré-cadastro da sua empresa e garanta acesso gratuito à
            plataforma da BENEFICIIS por um período experimental de 30 dias, sem
            compromisso de contratação futura.
          </p>
        </div>
        <ButtonLink href={preCadastro.href} size="lg" className="max-sm:w-full">
          {preCadastro.label}
        </ButtonLink>
      </div>
    </Section>
  );
}
