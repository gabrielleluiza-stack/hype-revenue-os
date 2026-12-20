"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { cn } from "@/lib/utils";

export function SectionTabs({ base, tabs, label = "Seções das configurações" }: { base: string; tabs: { href: string; label: string }[]; label?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label={label} className="-mx-4 overflow-x-auto px-4 sm:mx-0 sm:px-0">
      <ul className="flex w-max gap-2">
        {tabs.map((tab) => {
          const href = tab.href ? `${base}/${tab.href}` : base;
          const active = tab.href
            ? pathname.startsWith(href)
            : pathname === base || !tabs.some((t) => t.href && pathname.startsWith(`${base}/${t.href}`));
          return (
            <li key={tab.href}>
              <Link
                href={href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "inline-flex h-10 items-center rounded-full border px-4 text-sm font-semibold transition",
                  active ? "border-foreground bg-foreground text-background" : "hover:border-foreground",
                )}
              >
                {tab.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
