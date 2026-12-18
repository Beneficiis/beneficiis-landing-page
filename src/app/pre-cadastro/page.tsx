import type { Metadata } from "next";
import { PreCadastroScreen } from "@/features/pre-cadastro/screens/pre-cadastro-screen";

export const metadata: Metadata = {
  title: "Pré-cadastro",
  description:
    "Faça o pré-cadastro da sua empresa para acompanhar o lançamento da plataforma e garantir 30 dias de acesso gratuito.",
};

export default function PreCadastroPage() {
  return <PreCadastroScreen />;
}
