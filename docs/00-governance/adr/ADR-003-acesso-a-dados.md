# ADR-003 — Caminho de acesso a dados e transações

> Fonte: https://claude.ai/artifact/2EHA4JtpqjxGs4MCKT4LA1

**Status:** Aprovado em 19/12/2026 na direção. A escolha entre as opções A e B depende do spike de 3 dias.

**Contexto.** Comandos de negócio precisam gravar mudança, auditoria e evento na mesma transação. O RLS precisa continuar valendo mesmo quando a requisição vem do servidor.

**Decisão.**

1. O navegador nunca escreve direto no banco. Toda escrita passa por um comando de domínio no servidor (Server Action ou Route Handler), validado com Zod.
2. O navegador não lê tabelas de negócio direto. A exceção são assinaturas Realtime aprovadas caso a caso. O papel `anon` não recebe nenhum grant em tabelas de negócio.
3. O servidor acessa o Postgres por uma das duas opções abaixo. As duas executam como o papel `authenticated`, com as claims do usuário, então o RLS sempre se aplica:
   - **Opção A (recomendada):** conexão Postgres direta pelo pooler com um query builder tipado (Drizzle ou Kysely). Cada requisição abre uma transação, executa `set local role authenticated` e `set_config('request.jwt.claims', <claims verificadas>, true)`, roda o comando e faz commit. A lógica fica em TypeScript, fácil de testar e de o Claude Code manter.
   - **Opção B:** comandos atômicos como funções Postgres chamadas via RPC pelo cliente Supabase com o token do usuário. Mais seguro por padrão, mas a regra de negócio migra para PL/pgSQL.
4. As claims vindas do token são verificadas no servidor antes de serem aplicadas à sessão. Nunca se confia em claims enviadas pelo cliente.

**Critérios do spike (para escolher entre A e B).**

- `auth.uid()` e as políticas funcionam com `set local` dentro de transação no pooler em modo transação.
- Latência p95 abaixo de 150 ms num comando típico (mover negócio + histórico + auditoria + outbox).
- Teste negativo: um usuário da org A tentando escrever na org B recebe erro em ambas as opções.
- Nenhum vazamento de `role` ou de claims entre requisições que reutilizam a mesma conexão.

**Consequências.** Esta decisão exige uma camada `core/db` com `withUserTransaction(user, fn)` e `withServiceTransaction(reason, fn)`. Esta última só é permitida no worker, e cada uso é auditado.
