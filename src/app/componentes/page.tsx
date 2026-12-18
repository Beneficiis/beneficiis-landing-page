import type { Metadata } from "next";
import { Accordion, AccordionItem } from "@/components/accordion";
import { HeroCarousel } from "@/components/hero-carousel";
import { PlanCard, PlanGrid, PlansTable } from "@/components/plans";
import { Tabs } from "@/components/tabs";
import { FormPlayground } from "@/features/componentes/components/form-playground";
import { Button, ButtonLink } from "@/components/button";
import { Card, CardGrid, IconCard, Panel, ThemeCard } from "@/components/card";
import { CtaSection } from "@/components/cta-section";
import { FraseRealce, Realce } from "@/components/frase-realce";
import { HeroFoto } from "@/components/hero-foto";
import { NumberedCard, NumberedCardGrid } from "@/components/numbered-card";
import { Section } from "@/components/section";
import {
  BuildingIcon,
  LayersIcon,
  TargetIcon,
  TrendIcon,
} from "@/features/componentes/components/demo-icons";
import { ButtonPlayground } from "@/features/componentes/components/button-playground";
import {
  buttonSizes,
  buttonVariants,
} from "@/features/componentes/components/button-options";

export const metadata: Metadata = {
  title: "Componentes",
  robots: { index: false, follow: false },
};

const tones = ["padrao", "profundo", "superficie"] as const;

export default function ComponentesPage() {
  return (
    <>
      <Section aria-labelledby="h-intro">
        <h1 id="h-intro" className="h1 text-titulo-destaque">
          Componentes
        </h1>
        <p className="mt-espaco-4 max-w-[64ch] corpo-lg text-texto-suave">
          Página de teste. O Header, o Menu mobile e o Footer já estão ativos
          nesta página: redimensione a janela (celular até 640px, tablet até
          1060px) e use o hambúrguer para testar o menu.
        </p>
      </Section>

      <HeroFoto labelledBy="h-hero-servico" variant="servico">
        <h2 id="h-hero-servico" className="display">
          Coordenação da <Realce tone="titulo">Produção</Realce> e da{" "}
          <Realce tone="titulo">Armazenagem</Realce>
        </h2>
        <p className="h3 text-titulo-destaque">
          Mais eficiência em cada etapa. Menos custos para sua empresa.
        </p>
        <p className="corpo-lg text-texto-suave">
          HeroFoto, variante servico (sem foto: fundo neutro). Acima de 860px o
          texto fica sobre a foto; abaixo, a foto vai para cima do conteúdo.
        </p>
        <div>
          <ButtonLink href="/pre-cadastro" size="lg" className="max-md:w-full">
            Faça seu pré-cadastro
          </ButtonLink>
        </div>
      </HeroFoto>

      <HeroFoto labelledBy="h-hero-pagina" variant="pagina" bottomVeil>
        <h2 id="h-hero-pagina" className="display">
          <Realce tone="titulo">Benefícios</Realce> das Nossas{" "}
          <Realce tone="titulo">Soluções</Realce>
        </h2>
        <p className="corpo-lg text-texto-suave">
          HeroFoto, variante pagina, com véu inferior (bottomVeil).
        </p>
      </HeroFoto>

      <FraseRealce>
        <Realce>Inteligência econômica</Realce> para decisões mais{" "}
        <Realce>vantajosas</Realce>.
      </FraseRealce>

      <Section tone="profundo" aria-labelledby="h-button">
        <h2 id="h-button" className="mb-espaco-8 h2">
          Button
        </h2>

        <h3 className="mb-espaco-4 h3">Variantes e tamanhos</h3>
        <div className="grid gap-espaco-6 overflow-x-auto">
          {buttonVariants.map((variant) => (
            <div
              key={variant}
              className="flex flex-wrap items-center gap-espaco-6"
            >
              <code className="w-36 corpo-sm text-texto-sutil">{variant}</code>
              {buttonSizes.map((size) => (
                <Button key={size} variant={variant} size={size}>
                  Botão {size}
                </Button>
              ))}
            </div>
          ))}
        </div>

        <h3 className="mt-espaco-12 mb-espaco-4 h3">Desabilitado</h3>
        <div className="flex flex-wrap items-center gap-espaco-6">
          {buttonVariants.map((variant) => (
            <Button key={variant} variant={variant} disabled>
              {variant}
            </Button>
          ))}
        </div>

        <h3 className="mt-espaco-12 mb-espaco-4 h3">Como link (ButtonLink)</h3>
        <div className="flex flex-wrap items-center gap-espaco-6">
          <ButtonLink href="/pre-cadastro" size="lg">
            Faça seu pré-cadastro
          </ButtonLink>
          <ButtonLink href="/solucoes" variant="texto" size="lg">
            Conheça nossas soluções
          </ButtonLink>
          <ButtonLink href="/coordenacao" variant="texto-destaque">
            Conheça o Serviço de Coordenação
          </ButtonLink>
        </div>

        <h3 className="mt-espaco-12 mb-espaco-4 h3">Teste interativo</h3>
        <ButtonPlayground />
      </Section>

      <Section aria-labelledby="h-cards">
        <h2 id="h-cards" className="mb-espaco-8 h2">
          Cards
        </h2>
        <p className="mb-espaco-8 max-w-[64ch] corpo text-texto-suave">
          Passe o mouse sobre os cartões: a borda fica amarela e o cartão sobe
          3px. Redimensione a janela para ver as colunas mudarem.
        </p>

        <h3 className="mb-espaco-4 h3">Card (base)</h3>
        <div className="max-w-sm">
          <Card>
            <h4 className="titulo text-titulo-destaque">Título do cartão</h4>
            <p className="corpo text-texto-suave">
              Superfície com borda e raio de 12px. Aceita qualquer conteúdo.
            </p>
          </Card>
        </div>

        <h3 className="mt-espaco-12 mb-espaco-4 h3">
          IconCard em CardGrid (4 colunas)
        </h3>
        <CardGrid>
          <IconCard as="li" icon={LayersIcon} title="Análise integrada">
            Diferentes custos, quantidades e informações são considerados em
            conjunto.
          </IconCard>
          <IconCard as="li" icon={TargetIcon} title="Precisão para decidir">
            Ferramentas próprias transformam dados em resultados fundamentados.
          </IconCard>
          <IconCard as="li" icon={TrendIcon} title="Decisões econômicas">
            Mais clareza sobre custos e alternativas de produção e armazenagem.
          </IconCard>
          <IconCard as="li" icon={BuildingIcon} title="Visão da operação">
            Uma leitura completa de fornecedores, unidades e destinos.
          </IconCard>
        </CardGrid>

        <h3 className="mt-espaco-12 mb-espaco-4 h3">ThemeCard (lista com ✓)</h3>
        <div className="grid gap-espaco-6 md:grid-cols-2">
          <ThemeCard
            icon={BuildingIcon}
            title="Fornecedores e compras"
            items={[
              "Compare fornecedores pelo custo total, não só pelo preço.",
              "Defina quanto comprar de cada fornecedor.",
              "Reduza custos de transporte e estoque.",
            ]}
          />
          <ThemeCard
            icon={TrendIcon}
            title="Vendas e mercado consumidor"
            items={[
              "Entenda onde estão os seus clientes.",
              "Planeje a distribuição com mais clareza.",
            ]}
          />
        </div>

        <h3 className="mt-espaco-12 mb-espaco-4 h3">Panel</h3>
        <div className="grid gap-espaco-4 md:grid-cols-2">
          <Panel>
            <h4 className="h3 text-titulo-destaque">Coordenação</h4>
            <p className="corpo-lg text-texto-suave">
              Painel maior, sem efeito de hover, para blocos de serviço.
            </p>
            <ButtonLink href="/coordenacao" variant="texto-destaque">
              Conheça o Serviço de Coordenação
            </ButtonLink>
          </Panel>
          <Panel>
            <h4 className="h3 text-titulo-destaque">Especificação</h4>
            <p className="corpo-lg text-texto-suave">
              O padding é 24px até 860px e 32px acima.
            </p>
            <ButtonLink href="/especificacao" variant="texto-destaque">
              Conheça o Serviço de Especificação
            </ButtonLink>
          </Panel>
        </div>
      </Section>

      <Section tone="profundo" aria-labelledby="h-numerado">
        <h2 id="h-numerado" className="mb-espaco-8 h2">
          NumberedCard
        </h2>
        <NumberedCardGrid>
          <NumberedCard
            index="01"
            title="Pontos fornecedores"
            description={[
              "São as empresas das quais seu negócio adquire matérias-primas, insumos ou produtos destinados à produção ou à armazenagem.",
              "A análise permite avaliar fornecedores considerando os custos envolvidos na operação, e não apenas o preço de compra.",
            ]}
          />
          <NumberedCard
            index="02"
            title="Unidades de produção ou armazenagem"
            subtitle="Com subtítulo opcional"
            description={[
              "São os lugares da sua empresa responsáveis pela fabricação ou pelo armazenamento dos produtos.",
            ]}
          />
          <NumberedCard
            index="03"
            title="Locais receptores"
            description={[
              "São os destinos dos produtos, como empresas compradoras ou pontos de venda da própria organização.",
              "A análise considera os custos e as rotas de transporte para orientar decisões relacionadas à distribuição.",
            ]}
          />
        </NumberedCardGrid>
      </Section>

      <HeroCarousel
        label="Destaques de demonstração"
        interval={6000}
        slides={[
          {
            children: (
              <>
                <h2 className="max-w-[16ch] display">
                  <Realce>Inteligência econômica</Realce> para decisões mais{" "}
                  <Realce>vantajosas</Realce>.
                </h2>
                <p className="corpo-lg text-texto-suave">
                  HeroCarousel, slide 1. Troca sozinho; passe o mouse para
                  pausar.
                </p>
                <div>
                  <ButtonLink
                    href="/pre-cadastro"
                    size="lg"
                    className="max-md:w-full"
                  >
                    Faça seu pré-cadastro
                  </ButtonLink>
                </div>
              </>
            ),
          },
          {
            children: (
              <>
                <h2 className="max-w-[16ch] display">
                  Mais <Realce>clareza</Realce> para decidir.
                </h2>
                <p className="corpo-lg text-texto-suave">Slide 2.</p>
              </>
            ),
          },
          {
            children: (
              <>
                <h2 className="max-w-[16ch] display">
                  Decisões <Realce>isoladas</Realce> podem custar{" "}
                  <Realce>caro</Realce>.
                </h2>
                <p className="corpo-lg text-texto-suave">Slide 3.</p>
              </>
            ),
          },
        ]}
      />

      <Section aria-labelledby="h-interativos">
        <h2 id="h-interativos" className="mb-espaco-8 h2">
          Accordion, Tabs, Field e Dialog
        </h2>

        <h3 className="mb-espaco-4 h3">Accordion</h3>
        <Accordion className="max-w-2xl">
          <AccordionItem
            defaultOpen
            title="Equilíbrio entre a sua demanda e o mercado fornecedor"
            points={[
              "Priorização automática dos fornecedores e das unidades mais baratas.",
              "Redução direta do custo total quando houver excedente de lugares.",
            ]}
          />
          <AccordionItem
            title="Decisões com base em custos reais"
            points={["Compare alternativas pelo custo total da operação."]}
          />
          <AccordionItem
            title="Visão integrada da operação"
            points={["Fornecedores, unidades e destinos em uma só análise."]}
          />
        </Accordion>

        <h3 className="mt-espaco-12 mb-espaco-4 h3">Tabs: sublinhado</h3>
        <Tabs
          label="Porte da empresa"
          tabs={[
            {
              label: "Uma unidade",
              content: (
                <p className="corpo text-texto-suave">
                  Conteúdo para uma unidade. Use as setas do teclado para trocar
                  de aba.
                </p>
              ),
            },
            {
              label: "Duas ou mais unidades",
              content: (
                <p className="corpo text-texto-suave">
                  Conteúdo para várias unidades.
                </p>
              ),
            },
          ]}
        />

        <h3 className="mt-espaco-12 mb-espaco-4 h3">Tabs: segmentado</h3>
        <Tabs
          variant="segmentado"
          label="Porte da operação"
          tabs={[
            {
              label: "Uma unidade",
              content: <p className="corpo text-texto-suave">Painel 1.</p>,
            },
            {
              label: "Duas ou mais unidades",
              content: <p className="corpo text-texto-suave">Painel 2.</p>,
            },
          ]}
        />

        <h3 className="mt-espaco-12 mb-espaco-4 h3">
          Field, Checkbox e Dialog
        </h3>
        <FormPlayground />
      </Section>

      <Section tone="profundo" aria-labelledby="h-planos">
        <h2 id="h-planos" className="mb-espaco-8 h2">
          PlanCard e PlansTable
        </h2>
        <PlanGrid>
          <PlanCard
            name="Uno"
            amount="1"
            unit="análise"
            period="Validade de 24 horas"
            renewal="Sem renovação automática."
            tagline="Comece com uma análise."
            description="Ideal para conhecer a ferramenta ou investigar uma situação específica."
          />
          <PlanCard
            name="Despertar"
            amount="11"
            unit="análises"
            period="30 dias"
            renewal="Renovação automática."
            tagline="Para começar a rotina."
            description="Para quem quer criar o hábito de analisar custos."
          />
          <PlanCard
            name="Desenvolvimento"
            amount="23"
            unit="análises"
            period="30 dias"
            renewal="Renovação automática."
            tagline="Mais frequência."
            description="Para operações com decisões frequentes."
          />
          <PlanCard
            name="Lapidação"
            amount="48"
            unit="análises"
            period="30 dias"
            renewal="Renovação automática."
            tagline="Refine os resultados."
            description="Para comparar cenários com profundidade."
          />
          <PlanCard
            name="Consolidação"
            amount="100"
            unit="análises"
            period="30 dias"
            renewal="Renovação automática."
            tagline="Uso contínuo."
            description="Para quem usa a ferramenta no dia a dia."
          />
        </PlanGrid>
        <div className="mt-espaco-12">
          <PlansTable
            caption="Compare os planos"
            columns={[
              "Uno",
              "Despertar",
              "Desenvolvimento",
              "Lapidação",
              "Consolidação",
            ]}
            rows={[
              {
                label: "Análises disponíveis",
                highlight: true,
                values: ["1", "11", "23", "48", "100"],
              },
              {
                label: "Período",
                values: [
                  "24 horas",
                  "30 dias",
                  "30 dias",
                  "30 dias",
                  "30 dias",
                ],
              },
              {
                label: "Renovação",
                values: [
                  "Não automática",
                  "Automática",
                  "Automática",
                  "Automática",
                  "Automática",
                ],
              },
            ]}
          />
        </div>
      </Section>

      <Section aria-labelledby="h-section">
        <h2 id="h-section" className="mb-espaco-8 h2">
          Section
        </h2>
        <p className="mb-espaco-6 corpo text-texto-suave">
          Fundos disponíveis: padrao, profundo e superficie. O padding vertical
          é 64px até 860px e 96px acima.
        </p>
        <div className="grid gap-espaco-4">
          {tones.map((tone) => (
            <div
              key={tone}
              className="overflow-hidden rounded-md border border-borda"
            >
              <Section tone={tone} className="py-espaco-8!">
                <code className="corpo-sm text-texto-suave">
                  tone=&quot;{tone}&quot;
                </code>
              </Section>
            </div>
          ))}
        </div>
      </Section>

      <CtaSection />
    </>
  );
}
