import { describe, expect, it } from "vitest";

import { assertSafeToStart, parseConfig } from "@/core/config/env";

describe("configuração do ambiente", () => {
  it("usa demo por padrão", () => {
    expect(parseConfig({})).toEqual({ dataSource: "demo", nodeEnv: "development", demoStorage: "file" });
  });

  it("aceita supabase", () => {
    expect(parseConfig({ DATA_SOURCE: "supabase" }).dataSource).toBe("supabase");
  });

  it("recusa valores desconhecidos com mensagem em português", () => {
    expect(() => parseConfig({ DATA_SOURCE: "firebase" })).toThrow(/Configuração inválida/);
  });

  it("impede o modo demonstração em produção", () => {
    const config = parseConfig({ DATA_SOURCE: "demo", NODE_ENV: "production" });
    expect(() => assertSafeToStart(config)).toThrow(/não pode rodar com NODE_ENV=production/);
  });

  it("D-19: em produção, a demonstração só sobe com dados na memória, por visitante", () => {
    expect(() => assertSafeToStart(parseConfig({ DATA_SOURCE: "demo", NODE_ENV: "production", DEMO_STORAGE: "memory" }))).not.toThrow();
    expect(() => assertSafeToStart(parseConfig({ DATA_SOURCE: "demo", NODE_ENV: "production", DEMO_STORAGE: "file" }))).toThrow(/DEMO_STORAGE=memory/);
    expect(() => parseConfig({ DEMO_STORAGE: "disco" })).toThrow(/Configuração inválida/);
  });

  it("permite o modo demonstração em desenvolvimento", () => {
    expect(() => assertSafeToStart(parseConfig({ NODE_ENV: "development" }))).not.toThrow();
  });
});
