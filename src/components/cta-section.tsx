import Image, { type StaticImageData } from "next/image";
import { ArrowIcon } from "./arrow-icon";
import { ButtonLink } from "./button";
import { Section } from "./section";
import { preCadastro } from "./site-navigation";
import { Traduzir } from "@/features/idioma/components/traduzir";

type CtaSectionProps = {
  image?: string | StaticImageData;
};

const heading = (
  <h2 data-reveal id="h-chamada" className="h1">
    <Traduzir>Decisões melhores começam com informações mais claras.</Traduzir>
  </h2>
);

const description =
  "Realize o pré-cadastro da sua empresa e garanta acesso gratuito à plataforma da BENEFICIIS por um período experimental de 30 dias, sem compromisso de contratação futura.";

const desktopVeil =
  "linear-gradient(90deg, color-mix(in srgb, var(--grafite-950) 90%, transparent) 0%, color-mix(in srgb, var(--grafite-950) 74%, transparent) 42%, color-mix(in srgb, var(--grafite-950) 42%, transparent) 70%, color-mix(in srgb, var(--grafite-950) 18%, transparent) 100%)";

const mobileVeil = "color-mix(in srgb, var(--grafite-950) 72%, transparent)";

function PhotoCtaSection({ image }: { image: string | StaticImageData }) {
  return (
    <section
      aria-labelledby="h-chamada"
      className="relative isolate flex min-h-120 items-center overflow-hidden bg-grafite-950 min-[761px]:min-h-135"
    >
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <Image
          src={image}
          alt=""
          fill
          unoptimized
          className="object-cover object-[50%_30%] brightness-105 contrast-105"
        />
        <Image
          src={image}
          alt=""
          fill
          unoptimized
          className="scale-103 object-cover object-[50%_30%] blur-[4px] brightness-60 grayscale-60"
          style={{
            maskImage: "linear-gradient(90deg, #000 10%, transparent 38%)",
          }}
        />
        <div
          className="absolute inset-0 min-[761px]:hidden"
          style={{ background: mobileVeil }}
        />
        <div
          className="absolute inset-0 max-[760px]:hidden"
          style={{ background: desktopVeil }}
        />
      </div>
      <div className="relative z-2 wrap py-espaco-8">
        <div className="flex flex-col items-start gap-espaco-12 min-[761px]:max-w-150">
          <div className="flex flex-col gap-espaco-6">
            <Traduzir>{heading}</Traduzir>
            <p className="corpo-lg text-(--grafite-100)">
              <Traduzir>{description}</Traduzir>
            </p>
          </div>
          <ButtonLink
            href={preCadastro.href}
            className="group h-auto min-h-13 w-full text-base sm:h-11 sm:min-h-11 sm:w-auto sm:text-sm"
          >
            <Traduzir>{preCadastro.label}</Traduzir>
            <ArrowIcon />
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

export function CtaSection({ image }: CtaSectionProps) {
  if (image) return <PhotoCtaSection image={image} />;

  return (
    <Section tone="superficie" aria-labelledby="h-chamada">
      <div className="flex flex-col items-start gap-espaco-12 max-sm:items-center">
        <div className="flex max-w-[64ch] flex-col gap-espaco-6">
          <Traduzir>{heading}</Traduzir>
          <p className="corpo-lg text-texto-suave">
            <Traduzir>{description}</Traduzir>
          </p>
        </div>
        <ButtonLink
          href={preCadastro.href}
          size="lg"
          className="group max-sm:w-full"
        >
          <Traduzir>{preCadastro.label}</Traduzir>
          <ArrowIcon />
        </ButtonLink>
      </div>
    </Section>
  );
}
