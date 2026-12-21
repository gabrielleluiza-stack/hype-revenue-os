import { z } from "zod";

/**
 * Configuração lida do ambiente (.env.local). Fonte única: nenhum outro arquivo lê process.env.
 *
 * DATA_SOURCE
 *   demo      dados fictícios, sem banco e SEM autenticação real. Só para uso local.
 *   supabase  Supabase local com Auth e RLS (entra na Etapa 6).
 *
 * DEMO_STORAGE (só com DATA_SOURCE=demo)
 *   file      arquivo em .demo-data/, compartilhado por quem usa este computador (padrão, uso local).
 *   memory    demonstração hospedada (D-19): cada visitante ganha uma cópia própria dos dados fictícios,
 *             na memória do servidor, que some quando o servidor reinicia. É o único jeito de o modo
 *             demonstração subir com NODE_ENV=production (ex.: Vercel). Continua sem autenticação e sem segurança.
 *
 * Não existe perfil de terminologia: os rótulos seguem docs/00-governance/glossary.md (D-11).
 */
const schema = z.object({
  DATA_SOURCE: z.enum(["demo", "supabase"]).default("demo"),
  NODE_ENV: z.enum(["development", "test", "production"]).default("development"),
  DEMO_STORAGE: z.enum(["file", "memory"]).default("file"),
});

export type AppConfig = {
  dataSource: "demo" | "supabase";
  nodeEnv: "development" | "test" | "production";
  demoStorage: "file" | "memory";
};

export function parseConfig(env: Record<string, string | undefined>): AppConfig {
  const parsed = schema.safeParse(env);
  if (!parsed.success) {
    const issues = parsed.error.issues.map((i) => `${i.path.join(".")}: ${i.message}`).join("; ");
    throw new Error(`Configuração inválida no .env.local: ${issues}`);
  }
  return {
    dataSource: parsed.data.DATA_SOURCE,
    nodeEnv: parsed.data.NODE_ENV,
    demoStorage: parsed.data.DEMO_STORAGE,
  };
}

/**
 * O modo demonstração não tem autenticação nem segurança. Em produção ele só sobe como
 * demonstração hospedada (DEMO_STORAGE=memory, D-19): dados fictícios isolados por visitante e
 * nada gravado em disco. O arquivo compartilhado de .demo-data/ nunca roda em produção.
 */
export function assertSafeToStart(config: AppConfig): void {
  if (config.dataSource === "demo" && config.nodeEnv === "production" && config.demoStorage !== "memory") {
    throw new Error(
      "DATA_SOURCE=demo não pode rodar com NODE_ENV=production gravando em arquivo: o modo demonstração não tem autenticação nem segurança. " +
        "Para uma demonstração hospedada (ex.: Vercel), defina DEMO_STORAGE=memory. Para uso local, `npm run dev`.",
    );
  }
}

/** Demonstração hospedada: dados por visitante, na memória (D-19). */
export const isHostedDemo = (c: AppConfig) => c.dataSource === "demo" && c.demoStorage === "memory";

export const config: AppConfig = parseConfig({
  DATA_SOURCE: process.env.DATA_SOURCE,
  NODE_ENV: process.env.NODE_ENV,
  DEMO_STORAGE: process.env.DEMO_STORAGE,
});
