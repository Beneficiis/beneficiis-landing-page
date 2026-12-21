import type { Metadata } from "next";
import { SpecificationScreen } from "@/features/especificacao/screens/specification-screen";

export const metadata: Metadata = {
  title: "Especificação",
  description:
    "Especificação do Desempenho Econômico: compare produtos e espaços, identifique ineficiências e defina metas com a BENEFICIIS.",
};

export default function EspecificacaoPage() {
  return <SpecificationScreen />;
}
