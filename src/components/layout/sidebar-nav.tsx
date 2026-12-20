"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { APP_MODULES, moduleHref } from "@/components/layout/modules";
import { cn } from "@/lib/utils";

export function isActive(pathname: string, href: string, isRoot: boolean): boolean {
  return isRoot ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

export function SidebarNav({ org, onNavigate }: { org: string; onNavigate?: () => void }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Módulos" className="flex flex-col gap-0.5">
      {APP_MODULES.map((m) => {
        const href = moduleHref(org, m.slug);
        const active = isActive(pathname, href, m.slug === "");
        return (
          <Link
            key={m.slug || "home"}
            href={href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={cn(
              "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-secondary",
              active && "bg-accent font-semibold hover:bg-accent",
            )}
          >
            <m.icon className="size-4 shrink-0" aria-hidden />
            <span className="flex-1">{m.label}</span>
            {m.depth === "Prévia" && <span className="text-[10px] font-semibold uppercase text-muted-foreground">Prévia</span>}
          </Link>
        );
      })}
    </nav>
  );
}
