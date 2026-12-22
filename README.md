# beneficiis-landing-page

Landing page da Beneficiis.

## Tecnologias

- [Next.js](https://nextjs.org) com App Router
- TypeScript
- [Tailwind CSS](https://tailwindcss.com)
- pnpm
- ESLint e Prettier

## Requisitos

- Node.js 24 (versão definida em `.nvmrc`)
- pnpm

## Como rodar

```bash
pnpm install
pnpm dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## Scripts

| Comando             | Descrição                             |
| ------------------- | ------------------------------------- |
| `pnpm dev`          | Inicia o servidor de desenvolvimento. |
| `pnpm build`        | Gera o build de produção.             |
| `pnpm start`        | Roda o build de produção.             |
| `pnpm lint`         | Verifica o código com o ESLint.       |
| `pnpm format`       | Formata o código com o Prettier.      |
| `pnpm format:check` | Verifica se o código está formatado.  |

## E-mail (Nodemailer)

Ao concluir o pré-cadastro, a rota `POST /api/pre-cadastro` envia um aviso ao
e-mail fixo `MAIL_TO`, com os dados da empresa e dos responsáveis. Quem fez o
pré-cadastro não recebe e-mail.

Copie `.env.example` para `.env.local` e preencha as variáveis `SMTP_*`,
`MAIL_TO` e, se quiser, `MAIL_FROM`.

Se o envio falhar, a rota tenta de novo antes de desistir. O número de
tentativas vem de `MAIL_RETRY_ATTEMPTS` (padrão 3) e a espera base entre elas
de `MAIL_RETRY_DELAY_MS` (padrão 500). A espera cresce a cada falha: com o
padrão, 500 ms depois da 1ª e 1000 ms depois da 2ª. Valores vazios ou inválidos
usam o padrão. Se todas as tentativas falharem, o pré-cadastro continua salvo e
o erro só aparece no log.

## Banco de dados (Supabase)

O pré-cadastro é gravado no Supabase pela rota `POST /api/pre-cadastro`
(`leads` para a empresa e `responsible` para cada responsável). Instale
`pnpm add @supabase/supabase-js` e preencha `SUPABASE_URL` e
`SUPABASE_SERVICE_ROLE_KEY` no `.env.local`. A chave `service_role` só pode
ser usada no servidor.

## Estrutura de pastas

O projeto segue a organização **Feature-first** definida pela NTI-SATC em
`development-processes-and-standards` (`frontend/structure.md`).

```text
beneficiis-landing-page/
├── public/            # Arquivos estáticos (imagens, ícones)
└── src/
    ├── app/           # Rotas, layouts e composição das páginas (App Router)
    ├── features/      # Uma pasta por funcionalidade (api, components, hooks, stores, types)
    ├── components/    # Componentes genéricos compartilhados
    ├── hooks/         # Hooks genéricos compartilhados
    ├── lib/           # Configuração de bibliotecas e serviços externos
    └── utils/         # Funções auxiliares puras e compartilhadas
```

As pastas são criadas conforme a necessidade, sem manter pastas vazias.

## Padrões de layout

<!--provisório, passar para outro lugar depois-->

### Botão principal da hero

O botão de chamada da hero (ex.: "Faça seu pré-cadastro") segue esta regra em
todas as páginas, mesmo quando o protótipo do Claude Design mostra outra
disposição:

| Tela                        | Disposição do botão                   |
| --------------------------- | ------------------------------------- |
| Celular (até 640px)         | Largura total                         |
| Tablet (641px a 860px)      | Largura do texto, **centralizado**    |
| Desktop (a partir de 861px) | Largura do texto, alinhado à esquerda |

Em Tailwind: `max-sm:w-full` no botão e `max-md:text-center` no elemento que o
envolve.

Exceção: na hero de **Planos**, o botão fica alinhado à esquerda também no
tablet (só `max-sm:w-full`, sem `max-md:text-center`).
