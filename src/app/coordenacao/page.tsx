import type { Metadata } from "next";
import { CoordenacaoScreen } from "@/features/coordenacao/screens/coordenacao-screen";

export const metadata: Metadata = {
  title: "Coordenação da Produção e da Armazenagem",
  description:
    "Mais eficiência em cada etapa. Menos custos para sua empresa. Conheça o Serviço de Coordenação da Produção e da Armazenagem da BENEFICIIS.",
};

export default function CoordenacaoPage() {
  return <CoordenacaoScreen />;
}
