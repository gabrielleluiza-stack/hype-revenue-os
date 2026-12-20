import { demoOrganizations, type DemoOrganization } from "@/demo/fixtures/organizations";

export type Organization = DemoOrganization;

type Member = { organizations: string[] };

/** Organizações em que o usuário é membro. */
export function listOrganizationsFor(user: Member): Organization[] {
  return demoOrganizations.filter((org) => user.organizations.includes(org.slug));
}

/**
 * Organização ativa (ADR-004): vem da URL e é conferida contra os vínculos do usuário.
 * Retorna null quando a organização não existe OU o usuário não é membro,
 * para que a rota responda 404 nos dois casos e não revele que ela existe.
 */
export function resolveActiveOrganization(user: Member, slug: string): Organization | null {
  if (!user.organizations.includes(slug)) return null;
  return demoOrganizations.find((org) => org.slug === slug) ?? null;
}
