import { Card } from "@/components/card";
import { Section } from "@/components/section";
import { PreCadastroForm } from "../components/pre-cadastro-form";
import { PorIdioma, Traduzir } from "@/features/idioma/components/traduzir";

const benefits = [
  "Nesse período, você poderá realizar análises e explorar gratuitamente as diferentes aplicações das nossas ferramentas.",
  "Descubra como elas podem ajudar você a tomar decisões mais vantajosas para o seu negócio.",
  "Tudo isso sem compromisso de contratação futura.",
];

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function ClockIcon() {
  return (
    <svg
      aria-hidden="true"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="flex-none text-destaque"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </svg>
  );
}

export function PreCadastroScreen() {
  return (
    <Section aria-labelledby="h-hero" className="flex-1">
      <div className="grid items-start gap-espaco-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-x-12">
        <div className="@container flex min-w-0 flex-col gap-espaco-6 md:pt-espaco-6">
          <span
            aria-hidden="true"
            className="block h-[3px] w-11 rounded-xs bg-destaque"
          />
          <h1
            id="h-hero"
            className="display text-titulo-destaque md:text-[length:min(56px,13cqi)] md:leading-[1.07]"
          >
            <PorIdioma
              pt={
                <>
                  <span className="block whitespace-nowrap text-texto">
                    Pré-Cadastro
                  </span>
                  <span translate="no" className="block">
                    BENEFICIIS
                  </span>
                </>
              }
              en={
                <>
                  <span translate="no" className="block">
                    BENEFICIIS
                  </span>
                  <span className="block whitespace-nowrap text-texto">
                    Pre-Registration
                  </span>
                </>
              }
            />
          </h1>
          <p className="max-w-[36ch] font-display text-lg leading-7 font-medium text-texto-suave">
            <Traduzir>
              Enquanto os planos de assinatura da BENEFICIIS estão em
              desenvolvimento, faça o pré-cadastro da sua empresa para
              acompanhar o lançamento da plataforma e garantir 30 dias de acesso
              gratuito.
            </Traduzir>
          </p>

          <Card interactive={false} className="gap-espaco-4 p-5">
            <p className="m-0 flex flex-wrap items-baseline gap-espaco-2 border-b border-borda pb-espaco-3">
              <span className="font-display text-[32px] leading-[38px] font-medium tracking-[-0.015em] text-titulo-destaque">
                <Traduzir>30 dias</Traduzir>
              </span>
              <span className="font-display text-base leading-6 font-medium text-texto">
                <Traduzir>de acesso gratuito</Traduzir>
              </span>
            </p>
            <ul className="m-0 flex list-none flex-col gap-espaco-3 p-0">
              {benefits.map((text, i) => (
                <li
                  key={text}
                  className={`flex items-start gap-espaco-2 corpo-sm ${
                    i === benefits.length - 1
                      ? "font-semibold text-texto"
                      : "text-texto-suave"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="grid h-[22px] w-5 flex-none place-items-center text-destaque"
                  >
                    <CheckIcon />
                  </span>
                  <span>
                    <Traduzir>{text}</Traduzir>
                  </span>
                </li>
              ))}
            </ul>
          </Card>

          <div
            role="note"
            className="flex items-center gap-espaco-3 rounded-md bg-[color-mix(in_srgb,var(--destaque)_10%,var(--superficie))] px-espaco-4 py-espaco-3"
          >
            <ClockIcon />
            <span className="flex flex-col gap-0.5">
              <span className="text-xs leading-4 font-semibold tracking-[0.08em] text-texto-suave uppercase">
                <Traduzir>Lançamento</Traduzir>
              </span>
              <span className="font-display text-[17px] leading-6 font-medium text-titulo-destaque">
                <Traduzir>Nossos planos estarão disponíveis em breve.</Traduzir>
              </span>
            </span>
          </div>
        </div>

        <PreCadastroForm />
      </div>
    </Section>
  );
}
