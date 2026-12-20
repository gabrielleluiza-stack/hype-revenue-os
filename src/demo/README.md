# demo

Dados demonstrativos (Etapa 2). Só os adaptadores `infra/demo` de cada domínio leem esta pasta.

- `fixtures/`: dados fictícios tipados com os tipos de domínio. Duas organizações, para testar isolamento.
- `generators/`: séries temporais determinísticas (semente fixa, datas relativas a hoje).
- `store.ts`: armazenamento em memória no servidor, salvo em `.demo-data/` (fora do Git). `npm run demo:reset` restaura.

Regras: nomes e e-mails claramente fictícios (domínios `.example`), nenhum dado real de cliente, nenhum texto ou modelo oficial da EOS.
