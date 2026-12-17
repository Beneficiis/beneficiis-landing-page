import { CtaSection } from "@/components/cta-section";
import { Section } from "@/components/section";

export default function Home() {
  return (
    <>
      <Section className="flex-1" aria-labelledby="h-hero">
        <h1 id="h-hero" className="display text-titulo-destaque">
          BENEFICIIS
        </h1>
        <p className="mt-espaco-4 max-w-[64ch] corpo-lg text-texto-suave">
          Ferramentas que Geram Benefícios Logísticos e Eficiência Econômica.
        </p>
      </Section>
      <CtaSection />
    </>
  );
}
