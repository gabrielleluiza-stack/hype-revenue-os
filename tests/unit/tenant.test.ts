import { describe, expect, it } from "vitest";

import { listOrganizationsFor, resolveActiveOrganization } from "@/core/tenant/organizations";
import { demoProfiles } from "@/demo/fixtures/profiles";

const byId = (id: string) => demoProfiles.find((p) => p.id === id)!;

describe("organização ativa (ADR-004)", () => {
  it("resolve a organização quando o usuário é membro", () => {
    expect(resolveActiveOrganization(byId("demo-member"), "nuvem-agil")?.name).toBe("Nuvem Ágil Software");
  });

  it("devolve null para organização de que o usuário não é membro, como se não existisse", () => {
    expect(resolveActiveOrganization(byId("demo-member"), "litoral-dados")).toBeNull();
    expect(resolveActiveOrganization(byId("demo-member"), "nao-existe")).toBeNull();
  });

  it("lista só as organizações do usuário", () => {
    expect(listOrganizationsFor(byId("demo-member")).map((o) => o.slug)).toEqual(["nuvem-agil"]);
    expect(listOrganizationsFor(byId("demo-admin")).map((o) => o.slug)).toEqual(["nuvem-agil", "litoral-dados"]);
  });

  it("todos os perfis de demonstração têm e-mail fictício (.example)", () => {
    for (const p of demoProfiles) expect(p.email).toMatch(/\.example$/);
  });
});
