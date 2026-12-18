import type { Metadata } from "next";
import { PlanosScreen } from "@/features/planos/screens/planos-screen";

export const metadata: Metadata = {
  title: "Planos",
  description:
    "Inteligência econômica que acompanha as necessidades da sua empresa. Conheça os planos da BENEFICIIS.",
};

export default function PlanosPage() {
  return <PlanosScreen />;
}
