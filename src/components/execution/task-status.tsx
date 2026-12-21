import { Ban, CircleCheck, CircleDashed, CircleDot, OctagonPause } from "lucide-react";

import { cn } from "@/lib/utils";

type Status = "open" | "in_progress" | "blocked" | "done" | "canceled";

const STYLE: Record<Status, { label: string; icon: typeof CircleDot; className: string }> = {
  open: { label: "Aberta", icon: CircleDashed, className: "border-foreground/40" },
  in_progress: { label: "Em andamento", icon: CircleDot, className: "border-status-on-track text-status-on-track" },
  blocked: { label: "Bloqueada", icon: OctagonPause, className: "border-status-at-risk text-status-at-risk" },
  done: { label: "Concluída", icon: CircleCheck, className: "border-status-on-track bg-status-on-track text-white" },
  canceled: { label: "Cancelada", icon: Ban, className: "border-status-no-data text-status-no-data" },
};

/** Status de tarefa com ícone e texto: nunca só cor (spec E2, acessibilidade). */
export function TaskStatusBadge({ status, className }: { status: Status; className?: string }) {
  const s = STYLE[status];
  return (
    <span className={cn("inline-flex w-fit shrink-0 items-center gap-1 rounded-full border-2 px-2.5 py-0.5 text-xs font-semibold", s.className, className)}>
      <s.icon className="size-3.5" aria-hidden />
      {s.label}
    </span>
  );
}
