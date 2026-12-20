import { Construction } from "lucide-react";

import { ModuleHeader } from "@/components/layout/module-header";
import { findModule } from "@/components/layout/modules";

/**
 * Estado provisório de um módulo na Etapa 1: diz o que vem e quando.
 * Sem botões: nada aqui finge ter uma ação que ainda não existe.
 */
export function ModulePlaceholder({ slug }: { slug: string }) {
  const appModule = findModule(slug);
  return (
    <div className="flex flex-col gap-8">
      <ModuleHeader module={appModule} />
      <section
        aria-labelledby="em-construcao"
        className="flex flex-col gap-4 rounded-2xl border-2 border-dashed p-6 sm:p-8"
      >
        <div className="flex items-center gap-3">
          <Construction className="size-6 shrink-0" aria-hidden />
          <h2 id="em-construcao" className="text-xl font-bold">
            Este módulo ganha dados e ações na Etapa {appModule.stage}
          </h2>
        </div>
        <p className="text-muted-foreground">Telas previstas:</p>
        <ul className="grid gap-2 sm:grid-cols-2">
          {appModule.screens.map((s) => (
            <li key={s} className="rounded-xl bg-secondary px-4 py-3 text-sm font-medium">
              {s}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
