import { Card } from "@/components/card";
import { Section } from "@/components/section";
import { beneficios } from "../api/coordenacao-data";
import { Termos } from "@/features/idioma/components/termos";

/**
 * "Quais benefícios sua empresa pode obter?" (`.esp-aplic-grade`)
 * 1 coluna até 560px, 2 até 1060px (o último, sozinho, fica centralizado
 * com a largura de uma coluna) e 5 lado a lado acima disso.
 */
export function CoordenacaoBeneficiosSection() {
  return (
    <Section aria-labelledby="h-beneficios">
      <div className="flex flex-col gap-espaco-12">
        <h2 data-reveal id="h-beneficios" className="m-0 h1">
          Quais benefícios sua empresa pode obter?
        </h2>
        <ul className="m-0 grid list-none grid-cols-1 gap-espaco-4 p-0 min-[561px]:grid-cols-2 lg:grid-cols-5">
          {beneficios.map(({ icon, title, text }) => (
            <Card
              data-reveal
              key={title}
              as="li"
              className="min-[561px]:max-lg:last:odd:col-span-full min-[561px]:max-lg:last:odd:w-[calc((100%_-_var(--espaco-4))/2)] min-[561px]:max-lg:last:odd:justify-self-center lg:px-5"
            >
              <span aria-hidden="true" className="inline-flex text-destaque">
                {icon}
              </span>
              <h3 className="m-0 titulo text-texto max-sm:text-[17px]">
                <Termos>{title}</Termos>
              </h3>
              <p className="m-0 text-texto-suave">
                <Termos>{text}</Termos>
              </p>
            </Card>
          ))}
        </ul>
      </div>
    </Section>
  );
}
