# Hype Revenue OS

Aplicação web do Hype Revenue OS: site institucional e área privada com Command Center, execução (prioridades, reunião semanal, issues, tarefas), metas, CRM, Performance, Portfolio, Automations e AI Agents.

Nesta fase o projeto roda **só no seu computador**. Não precisa de domínio, hospedagem nem serviço pago.

## Rodar localmente

Requisito: [Node.js](https://nodejs.org) 22 ou superior.

```bash
npm install
npm run dev
```

Abra http://localhost:3000.

Opcional: `npm run setup` cria um `.env.local` para você ajustar a configuração. Sem ele, valem os padrões abaixo.

## Modos de dados

| `DATA_SOURCE` | O que é | Segurança |
| --- | --- | --- |
| `demo` (padrão) | Dados fictícios de uma empresa de software. Alterações ficam só no seu computador | **Nenhuma.** Não há login real. Serve para ver e testar a experiência |
| `supabase` | Supabase local com login por e-mail e senha e isolamento entre organizações no banco | Real (disponível a partir da Etapa 6) |

O modo `demo` se recusa a iniciar com `NODE_ENV=production`. Use sempre `npm run dev` para a demonstração.

`TERMINOLOGY` escolhe os rótulos da camada de execução: `neutral` (padrão) ou `eos`. O uso comercial dos termos EOS depende de licença da EOS Worldwide.

## Comandos

| Comando | Para quê |
| --- | --- |
| `npm run dev` | Servidor de desenvolvimento |
| `npm run lint` | Lint, incluindo as fronteiras entre módulos |
| `npm run typecheck` | Checagem de tipos |
| `npm run test` | Testes unitários (Vitest) |
| `npm run test:e2e` | Testes de navegador (Playwright) em desktop, tablet e celular. Na primeira vez: `npx playwright install chromium` |
| `npm run check` | Lint, tipos, testes e build de uma vez |

## Estrutura

```
src/
├── app/            rotas (site público, entrada, área privada)
├── core/           configuração, organização ativa, sessão, autorização, terminologia
├── domains/        org, metrics, execution, crm, portfolio, performance
├── capabilities/   automation, agents, integrations
├── components/     ui (shadcn/ui) e componentes compartilhados
├── demo/           dados demonstrativos
└── lib/            utilitários
```

Cada pasta tem um README com as regras dela. Decisões de arquitetura: `docs/README.md`.

## Etapas

0. Base do projeto ✅
1. Site institucional e navegação da área privada
2. Dados demonstrativos e núcleo (organizações, permissões)
3. MVP: reunião semanal, prioridades, metas e tarefas
4. MVP: CRM essencial
5. Prévias: Performance, Portfolio, Automations, AI Agents
6. Supabase local com login real e RLS
