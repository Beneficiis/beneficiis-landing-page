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
