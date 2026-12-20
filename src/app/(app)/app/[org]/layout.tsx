import Image from "next/image";
import Link from "next/link";
import { notFound, redirect } from "next/navigation";

import { MobileNav } from "@/components/layout/mobile-nav";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { TopBar } from "@/components/layout/top-bar";
import { getSessionUser } from "@/core/identity/session";
import { listOrganizationsFor, resolveActiveOrganization } from "@/core/tenant/organizations";

export default async function OrganizationLayout({ children, params }: LayoutProps<"/app/[org]">) {
  const { org: slug } = await params;
  const user = await getSessionUser();
  if (!user) redirect(`/entrar?next=/app/${encodeURIComponent(slug)}`);

  // ADR-004/005: organização que não existe ou da qual o usuário não é membro responde 404.
  const org = resolveActiveOrganization(user, slug);
  if (!org) notFound();

  const organizations = listOrganizationsFor(user).map(({ slug, name }) => ({ slug, name }));

  return (
    <div className="flex flex-1">
      <aside className="sticky top-0 hidden h-dvh w-64 shrink-0 flex-col gap-6 overflow-y-auto border-r p-4 lg:flex">
        <Link href={`/app/${org.slug}`} className="flex items-center gap-3 px-2 pt-2" aria-label="Command Center">
          <Image src="/logo-hype.png" alt="" width={31} height={40} className="h-10 w-auto" />
          <span className="font-display text-base font-bold">Revenue OS</span>
        </Link>
        <SidebarNav org={org.slug} />
      </aside>
      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          current={{ slug: org.slug, name: org.name }}
          organizations={organizations}
          user={{ name: user.name, roleLabel: user.roleLabel, jobTitle: user.jobTitle }}
        />
        <main id="conteudo" className="flex-1 px-4 pb-28 pt-6 sm:px-6 lg:px-10 lg:pb-12">
          {children}
        </main>
      </div>
      <MobileNav org={org.slug} />
    </div>
  );
}
