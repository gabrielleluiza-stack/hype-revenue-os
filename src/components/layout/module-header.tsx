import { Badge } from "@/components/ui/badge";
import type { AppModule } from "@/components/layout/modules";

export function ModuleHeader({ module, children }: { module: AppModule; children?: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-3 border-b pb-6 sm:flex-row sm:items-end sm:justify-between">
      <div className="flex flex-col gap-2">
        <div className="flex items-center gap-2">
          <module.icon className="size-6" aria-hidden />
          <h1 className="text-2xl font-bold sm:text-3xl">{module.label}</h1>
          <Badge variant={module.depth === "MVP" ? "accent" : "outline"}>{module.depth}</Badge>
        </div>
        <p className="max-w-2xl text-muted-foreground">{module.summary}</p>
      </div>
      {children}
    </div>
  );
}
