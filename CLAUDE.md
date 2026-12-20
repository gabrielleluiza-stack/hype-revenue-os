# Hype Revenue OS — instruções para o Claude Code

@AGENTS.md

## O que é

SaaS multi-tenant que liga estratégia, métricas, reunião semanal e CRM. Nesta fase roda só localmente.
Comprador: empresas de software com time pequeno (D-03). CRM é próprio (D-01); HubSpot só no futuro (D-02).

## Onde estão as decisões

Leia `docs/README.md`. As decisões de arquitetura (ADR-001 a 008) mandam sobre qualquer padrão genérico.

## Regras que nunca mudam sem ADR

1. Estrutura `src/core`, `src/domains`, `src/capabilities` (ADR-001). Outro módulo só importa um domínio pelo `index.ts`. O lint bloqueia o resto.
2. O navegador nunca escreve dados direto. Toda escrita é um comando de domínio no servidor (Server Action), validado com Zod e passando por `authorize()` (ADR-003, ADR-005).
3. Todo registro de negócio tem `organization_id`. Todo repositório recebe o contexto da organização e filtra por ele (ADR-004). Recurso fora do escopo responde 404, não 403.
4. Pessoa (`org_people`) é diferente de usuário (ADR-006). Tarefas são uma entidade única (ADR-007). Metas vivem só no motor de métricas (ADR-008).
5. Código e banco usam termos neutros (`priorities`, `issues`, `meetings`, `vision`). Rótulos exibidos vêm de `core/terminology`. Nunca gere textos, modelos ou materiais oficiais da EOS.
6. `process.env` só é lido em `src/core/config/env.ts`.

## Honestidade do modo demonstração

- `DATA_SOURCE=demo` não tem autenticação nem segurança. Nunca escreva texto, comentário ou tela que sugira o contrário.
- A faixa de modo demonstração aparece em toda a área privada enquanto `DATA_SOURCE=demo`.
- Execuções de agentes e ações externas de automação são simuladas e sempre sinalizadas.
- Nenhum botão sem comportamento: execute um comando, navegue, ou explique por que a ação ainda não existe.

## Como trabalhar

- Interface em português do Brasil; identificadores de código em inglês.
- Antes de entregar: `npm run check` (lint, tipos, testes unitários e build). Para fluxos de tela: `npm run test:e2e`.
- Dados demonstrativos só em `src/demo`, tipados com os tipos de domínio.
- Sem dependências de serviços pagos.
