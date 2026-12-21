import { ClosingSection } from "@/components/closing-section";
import { nextLinks } from "../api/planos-data";
import { paragrafo } from "./planos-styles";

export function PlanosFinalSection() {
  return (
    <ClosingSection
      title="Prepare-se para decidir com mais inteligência."
      links={nextLinks}
    >
      <p data-reveal className={paragrafo}>
        Os planos de assinatura da BENEFICIIS estão em desenvolvimento.
      </p>
      <p data-reveal className={paragrafo}>
        Enquanto isso, você pode realizar seu pré-cadastro para acompanhar o
        lançamento da plataforma e receber informações sobre a disponibilidade
        das ferramentas.
      </p>
    </ClosingSection>
  );
}
