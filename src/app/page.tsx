import { CheckCircle2, Circle } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { config } from "@/core/config/env";

/**
 * Página provisória da Etapa 0. Ela será substituída pelo site institucional na Etapa 1.
 * Não tem botões: só mostra que o projeto roda e em que configuração.
 */

const STAGES = [
  { id: 0, name: "Base do projeto", done: true },
  { id: 1, name: "Site institucional e navegação da área privada", done: false },
  { id: 2, name: "Dados demonstrativos e núcleo (organizações, permissões)", done: false },
  { id: 3, name: "MVP: reunião semanal, prioridades, metas e tarefas", done: false },
  { id: 4, name: "MVP: CRM essencial", done: false },
  { id: 5, name: "Prévias: Performance, Portfolio, Automations, AI Agents", done: false },
  { id: 6, name: "Supabase local com login real e RLS", done: false },
];

export default function Home() {
  const isDemo = config.dataSource === "demo";

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col gap-8 px-5 py-14 sm:px-8 sm:py-20">
      <header className="flex flex-col gap-4">
        <Badge variant="accent">Ambiente local · Etapa 0</Badge>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl">Hype Revenue OS</h1>
        <p className="max-w-xl text-lg text-muted-foreground">
          A base do projeto está rodando. As próximas etapas trazem o site institucional, a área privada e os módulos.
        </p>
      </header>

      <Card>
        <CardHeader>
          <CardTitle>Configuração atual</CardTitle>
          <CardDescription>Lida do .env.local, ou os padrões quando ele não existe. Veja o README para trocar.</CardDescription>
        </CardHeader>
        <CardContent>
          <dl className="grid gap-3 text-sm sm:grid-cols-[180px_1fr]">
            <dt className="font-semibold">Fonte de dados</dt>
            <dd data-testid="data-source">
              {config.dataSource}
              {isDemo && (
                <span className="text-muted-foreground"> — dados fictícios, sem banco e sem autenticação real</span>
              )}
            </dd>
            <dt className="font-semibold">Terminologia</dt>
            <dd data-testid="terminology">{config.terminology}</dd>
          </dl>
        </CardContent>
      </Card>

      <section aria-labelledby="etapas" className="flex flex-col gap-4">
        <h2 id="etapas" className="text-2xl font-bold">
          Etapas do plano
        </h2>
        <ol className="flex flex-col gap-2">
          {STAGES.map((stage) => (
            <li key={stage.id} className="flex items-start gap-3">
              {stage.done ? (
                <CheckCircle2 className="mt-0.5 size-5 shrink-0 text-status-on-track" aria-label="concluída" />
              ) : (
                <Circle className="mt-0.5 size-5 shrink-0 text-muted-foreground" aria-label="pendente" />
              )}
              <span>
                <span className="font-semibold">Etapa {stage.id}.</span> {stage.name}
              </span>
            </li>
          ))}
        </ol>
      </section>
    </main>
  );
}
