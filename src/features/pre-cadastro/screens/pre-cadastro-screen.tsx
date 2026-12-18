import { Card } from "@/components/card";
import { Section } from "@/components/section";
import { PreCadastroForm } from "../components/pre-cadastro-form";

function CheckIcon() {
  return (
    <svg
      aria-hidden="true"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="mt-0.5 flex-none text-destaque"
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

/** Página de pré-cadastro: apresentação à esquerda e formulário à direita. */
export function PreCadastroScreen() {
  return (
    <Section aria-labelledby="h-hero" className="flex-1">
      <div className="grid items-start gap-espaco-8 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] md:gap-x-12">
        <div className="flex min-w-0 flex-col gap-espaco-6 md:pt-espaco-6">
          <span
            aria-hidden="true"
            className="block h-[3px] w-11 rounded-xs bg-destaque"
          />
          <h1 id="h-hero" className="display text-titulo-destaque">
            <span className="text-texto">Pré-Cadastro</span>{" "}
            <span translate="no">BENEFICIIS</span>
          </h1>
          <p className="max-w-[36ch] font-display text-lg leading-7 font-medium text-texto-suave">
            Faça o pré-cadastro da sua empresa para acompanhar o lançamento da
            plataforma e garantir 30 dias de acesso gratuito.
          </p>

          <Card interactive={false} className="gap-espaco-4 p-5">
            <p className="m-0 flex flex-wrap items-baseline gap-espaco-2 border-b border-borda pb-espaco-3">
              <span className="font-display text-[32px] leading-[38px] font-medium tracking-[-0.015em] text-titulo-destaque">
                30 dias
              </span>
              <span className="font-display text-base leading-6 font-medium text-texto">
                de acesso gratuito
              </span>
            </p>
            <p className="m-0 flex items-start gap-espaco-2 corpo-sm text-texto-suave">
              <CheckIcon />
              <span>
                Nesse período, você poderá realizar análises e explorar as
                nossas ferramentas, sem compromisso de contratação futura.
              </span>
            </p>
          </Card>

          <div
            role="note"
            className="flex items-center gap-espaco-3 rounded-md bg-[color-mix(in_srgb,var(--destaque)_10%,var(--superficie))] px-espaco-4 py-espaco-3"
          >
            <ClockIcon />
            <span className="flex flex-col gap-0.5">
              <span className="text-xs leading-4 font-semibold tracking-[0.08em] text-texto-suave uppercase">
                Lançamento
              </span>
              <span className="font-display text-[17px] leading-6 font-medium text-titulo-destaque">
                Nossos planos estarão disponíveis em breve.
              </span>
            </span>
          </div>
        </div>

        <PreCadastroForm />
      </div>
    </Section>
  );
}
