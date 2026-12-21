import "server-only";

import { cookies } from "next/headers";

import type { Assurance } from "@/core/authorization";
import { config } from "@/core/config/env";
import { readDemoDb, type Sandbox } from "@/demo/store";

/**
 * Sessão do modo demonstração (D-12): o cookie guarda só o id de um perfil fictício.
 * NÃO é autenticação. Qualquer pessoa com acesso ao navegador escolhe qualquer perfil.
 * Na etapa do Supabase, este módulo ganha o adaptador com Supabase Auth.
 */
export const DEMO_SESSION_COOKIE = "hype_demo_profile";
/** Demonstração hospedada (D-19): id aleatório da cópia de dados do visitante. Não identifica ninguém. */
export const DEMO_SANDBOX_COOKIE = "hype_demo_sandbox";

export type SessionUser = {
  id: string;
  fullName: string;
  email: string;
  kind: "demo";
  /** Sem MFA na demonstração; ver Assurance em core/authorization. */
  assurance: Assurance;
  /** Cópia de dados do visitante na demonstração hospedada (D-19); null no modo arquivo. */
  sandbox: Sandbox;
};

export function findDemoProfile(id: string | undefined) {
  return readDemoDb().profiles.find((p) => p.id === id);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  if (config.dataSource !== "demo") return null;
  const jar = await cookies();
  const id = jar.get(DEMO_SESSION_COOKIE)?.value;
  const sandbox = config.demoStorage === "memory" ? (jar.get(DEMO_SANDBOX_COOKIE)?.value ?? null) : null;
  // Na demonstração hospedada, sem cópia de dados não há sessão: volta para a escolha de perfil.
  if (config.demoStorage === "memory" && !sandbox) return null;
  const profile = findDemoProfile(id);
  return profile ? { id: profile.id, fullName: profile.full_name, email: profile.email, kind: "demo", assurance: "demo", sandbox } : null;
}
