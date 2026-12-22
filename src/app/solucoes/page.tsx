import type { Metadata } from "next";
import { SolucoesScreen } from "@/features/solucoes/screens/solucoes-screen";

export const metadata: Metadata = {
  title: "Soluções",
  description:
    "Os benefícios que colocam sua empresa à frente por meio de decisões mais vantajosas com as ferramentas da BENEFICIIS.",
};

export default function SolucoesPage() {
  return <SolucoesScreen />;
}
