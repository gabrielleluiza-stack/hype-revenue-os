# Pontos pendentes e próximos passos

> Fonte: https://claude.ai/artifact/2EHA4JtpqjxGs4MCKT4LA1

As duas primeiras linhas abaixo destravam a E1; as demais podem ser resolvidas durante ela. Com elas, o próximo passo é o spike de ADR-003 e as primeiras migrations da Fundação.

| ID | Pendente | Quem decide | Bloqueia |
| --- | --- | --- | --- |
| — | Aprovar ADR-001 a ADR-008: concluído em 19/12/2026 | Gabrielle | Todas as migrations |
| D-11 | Resolvida em 19/12/2026: sem licença, EOS como base conceitual. Próximo passo: validação jurídica de PI antes do primeiro piloto pago | Gabrielle / sócios | Material comercial e primeiro piloto pago |
| D-05 | Tamanho e perfil da equipe de desenvolvimento | Gabrielle | Datas da E1 em diante |
| D-10 | Metas não funcionais: nº esperado de organizações e usuários no primeiro ano, disponibilidade, RPO/RTO | Gabrielle + engenharia | Plano do Supabase, particionamento |
| L-18 | Prazos de retenção (auditoria, eventos, dados de ex-colaboradores) | Jurídico | Políticas de retenção da E4 |
| MT-01 | Dono de linha do painel com escopo `own` não lança valor de sujeito equipe ou departamento: pela matriz, `own` compara só `person_id` e `entered_by`. Ser dono da linha deve bastar para lançar naquela linha? Hoje os dados de demonstração dão essas linhas a quem tem escopo de departamento | Gabrielle | Quem lança cada linha do painel semanal |
| MT-02 | [Hipótese] em uso: o catálogo de métricas é lido por quem tem `metrics.value.read` ou `metrics.definition.manage` (a matriz não tem permissão de leitura de definições) | Gabrielle | Visibilidade do catálogo |
| MT-03 | [Hipótese] em uso: `metric_definitions` ganhou `department_id` e `team_id`, que a matriz usa no escopo `department` de `metrics.definition.manage`, mas o dicionário da E2 não lista. Precisa entrar no dicionário antes das migrations | Gabrielle | Migration de `metric_definitions` |

**Próximos artefatos, na ordem (atualizado em 20/12/2026):**

1. Resultado do spike de ADR-003 (opção A ou B) e ADR-011 (worker e fila). Ainda pendente.
2. `permission-matrix.yaml`: concluído, com Fundação e E2 (`docs/05-security/permission-matrix.yaml`).
3. Migrations da Fundação e suíte pgTAP de isolamento, geradas a partir de `docs/04-data/data-dictionary-foundation.md`. Liberado depois do item 1.
4. Especificação da E2: concluída e aprovada em 19/12/2026 (`docs/02-domains/execution/spec.md`).
