import { TriangleAlert } from "lucide-react";

/** Faixa obrigatória enquanto DATA_SOURCE=demo (D-12). */
export function DemoBanner() {
  return (
    <div role="note" className="bg-foreground px-4 py-2 text-center text-xs font-semibold text-background sm:text-sm">
      <TriangleAlert className="mr-1.5 inline size-4 align-[-3px] text-sun" aria-hidden />
      Modo demonstração: sem autenticação e sem segurança. Dados fictícios, só neste computador.
    </div>
  );
}
