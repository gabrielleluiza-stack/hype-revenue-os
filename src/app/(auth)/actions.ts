"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";

import { config } from "@/core/config/env";
import { safeNext } from "@/core/identity/safe-next";
import { DEMO_SANDBOX_COOKIE, DEMO_SESSION_COOKIE, findDemoProfile } from "@/core/identity/session";
import { resetDemoDb } from "@/demo/store";

const enterSchema = z.object({
  profileId: z.string().min(1),
  next: z.string().optional(),
});

/** Entra no modo demonstração com um perfil fictício (D-12). Não é autenticação. */
export async function enterDemo(formData: FormData) {
  if (config.dataSource !== "demo") throw new Error("O modo demonstração está desligado (DATA_SOURCE diferente de demo).");
  const input = enterSchema.parse({
    profileId: formData.get("profileId"),
    next: formData.get("next") ?? undefined,
  });
  if (!findDemoProfile(input.profileId)) throw new Error("Perfil de demonstração desconhecido.");

  const jar = await cookies();
  const options = { httpOnly: true, sameSite: "lax" as const, secure: config.nodeEnv === "production", path: "/", maxAge: 60 * 60 * 12 };
  jar.set(DEMO_SESSION_COOKIE, input.profileId, options);
  // Demonstração hospedada (D-19): cada navegador ganha a própria cópia dos dados fictícios.
  // Trocar de perfil mantém a cópia, para ver a mesma empresa por outro papel.
  if (config.demoStorage === "memory" && !jar.get(DEMO_SANDBOX_COOKIE)) jar.set(DEMO_SANDBOX_COOKIE, crypto.randomUUID(), options);
  redirect(safeNext(input.next));
}

export async function signOut() {
  const jar = await cookies();
  const sandbox = jar.get(DEMO_SANDBOX_COOKIE)?.value;
  if (sandbox) resetDemoDb(sandbox);
  jar.delete(DEMO_SANDBOX_COOKIE);
  jar.delete(DEMO_SESSION_COOKIE);
  redirect("/entrar");
}
