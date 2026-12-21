import { ClosingSection } from "@/components/closing-section";
import { nextLinks } from "../api/planos-data";
import { paragrafo } from "./planos-styles";
import { Traduzir } from "@/features/idioma/components/traduzir";

export function PlanosFinalSection() {
  return (
    <ClosingSection
      title="Prepare-se para decidir com mais inteligência."
      links={nextLinks}
    >
      <p data-reveal className={paragrafo}>
        <Traduzir>
          Os planos de assinatura da BENEFICIIS estão em desenvolvimento.
        </Traduzir>
      </p>
      <p data-reveal className={paragrafo}>
        <Traduzir>
          Enquanto isso, você pode realizar seu pré-cadastro para acompanhar o
          lançamento da plataforma e receber informações sobre a disponibilidade
          das ferramentas.
        </Traduzir>
      </p>
    </ClosingSection>
  );
}
