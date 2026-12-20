import "server-only";

import { cookies } from "next/headers";

import { config } from "@/core/config/env";
import { demoProfiles, type DemoProfile } from "@/demo/fixtures/profiles";

/**
 * Sessão do modo demonstração (D-12): o cookie guarda só o id de um perfil fictício.
 * NÃO é autenticação. Qualquer pessoa com acesso ao navegador escolhe qualquer perfil.
 * Na etapa do Supabase, este módulo ganha o adaptador com Supabase Auth.
 */
export const DEMO_SESSION_COOKIE = "hype_demo_profile";

export type SessionUser = DemoProfile & { kind: "demo" };

export function findDemoProfile(id: string | undefined): DemoProfile | undefined {
  return demoProfiles.find((p) => p.id === id);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  if (config.dataSource !== "demo") return null;
  const id = (await cookies()).get(DEMO_SESSION_COOKIE)?.value;
  const profile = findDemoProfile(id);
  return profile ? { ...profile, kind: "demo" } : null;
}
