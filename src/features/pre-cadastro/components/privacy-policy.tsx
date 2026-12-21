import type { ReactNode } from "react";
import { Traduzir } from "@/features/idioma/components/traduzir";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="flex flex-col gap-espaco-2">
      <h3 className="m-0 titulo">
        <Traduzir>{title}</Traduzir>
      </h3>
      {children}
    </div>
  );
}

function P({ children }: { children: ReactNode }) {
  return (
    <p className="m-0 corpo-sm text-texto-suave">
      <Traduzir>{children}</Traduzir>
    </p>
  );
}

export function PrivacyPolicy() {
  return (
    <div className="flex flex-col gap-espaco-4">
      <Block title="1. Responsável pelo tratamento dos dados">
        <P>
          A BENEFICIIS Ferramentas Aplicadas à Tomada de Decisão Ltda, inscrita
          no CNPJ sob o nº 67.622.718/0001-90, é a controladora responsável pelo
          tratamento dos dados pessoais coletados por meio deste formulário.
        </P>
      </Block>
      <Block title="2. Dados coletados, finalidades e bases legais">
        <P>
          São coletados o nome e o CNPJ da empresa e os nomes, cargos, e-mails e
          telefones dos responsáveis informados.
        </P>
        <P>
          Esses dados são tratados para administrar o pré-cadastro, comunicar o
          lançamento da plataforma e disponibilizar o acesso gratuito, com base
          na execução de procedimentos preliminares relacionados a contrato, a
          pedido do titular, nos termos do artigo 7º, V, da LGPD.
        </P>
        <P>
          Mediante autorização específica do responsável principal, também
          poderão ser enviadas newsletters, informações institucionais e
          conteúdos comerciais, por e-mail ou WhatsApp, conforme as opções
          selecionadas, com base no consentimento do titular, nos termos do
          artigo 7º, I, da LGPD.
        </P>
        <P>
          Os dados do responsável adicional serão utilizados apenas para
          contatos relacionados ao pré-cadastro, à comunicação do lançamento e
          ao acesso à plataforma, sem inclusão em listas de comunicações
          comerciais.
        </P>
      </Block>
      <Block title="3. Autorizações e cancelamento">
        <P>
          As autorizações para recebimento de conteúdos por e-mail e WhatsApp
          são facultativas e independentes e não condicionam o pré-cadastro. O
          responsável principal poderá cancelá-las a qualquer momento, de forma
          gratuita, pelo e-mail de contato da BENEFICIIS.
        </P>
      </Block>
      <Block title="4. Armazenamento, segurança e compartilhamento">
        <P>
          Os dados serão armazenados eletronicamente, com acesso restrito e
          medidas adequadas de segurança.
        </P>
        <P>
          Poderão ser tratados por prestadores de serviços tecnológicos
          necessários ao funcionamento do pré-cadastro e das comunicações, como
          serviços de hospedagem, e-mail e WhatsApp Business. No caso das
          comunicações pelo WhatsApp, os dados serão também processados pelo
          WhatsApp e pela Meta, conforme as políticas desses serviços.
        </P>
        <P>
          Parte desses prestadores, entre eles o WhatsApp e a Meta, pode
          armazenar ou processar dados fora do Brasil, caracterizando
          transferência internacional de dados, realizada em conformidade com os
          artigos 33 e seguintes da LGPD. A BENEFICIIS permanece responsável
          pelas decisões relativas ao tratamento dos dados.
        </P>
      </Block>
      <Block title="5. Período de conservação">
        <P>
          Os dados serão conservados pelo período necessário à administração do
          pré-cadastro e à disponibilização do acesso gratuito. Após esse
          período, poderão ser mantidos enquanto necessários às comunicações
          autorizadas ou ao cumprimento de obrigações legais.
        </P>
      </Block>
      <Block title="6. Direitos dos titulares">
        <P>
          Os titulares poderão exercer os direitos previstos no artigo 18 da
          LGPD, entre eles a confirmação do tratamento, o acesso, a correção, a
          portabilidade, a anonimização, o bloqueio ou a eliminação dos dados
          nas hipóteses legais, a informação sobre o compartilhamento e a
          revogação do consentimento, quando aplicável.
        </P>
      </Block>
      <Block title="7. Encarregado e canal de contato">
        <P>
          O encarregado pelo tratamento dos dados pessoais é Marcelo Azevedo
          Benetti. Para esclarecimentos, solicitações relacionadas aos dados
          pessoais ou cancelamento de comunicações, entre em contato pelo e-mail{" "}
          <a href="mailto:contato@beneficiis.com.br">
            contato@beneficiis.com.br
          </a>
          .
        </P>
      </Block>
    </div>
  );
}
