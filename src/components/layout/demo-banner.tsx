import { TriangleAlert } from "lucide-react";

/** Faixa obrigatória enquanto DATA_SOURCE=demo (D-12); na demonstração hospedada, o texto muda (D-19). */
export function DemoBanner({ hosted = false }: { hosted?: boolean }) {
  return (
    <div role="note" className="border-b border-sun/20 bg-sun/10 px-4 py-2 text-center text-xs font-medium text-sun sm:text-sm">
      <TriangleAlert className="mr-1.5 inline size-4 align-[-3px]" aria-hidden />
      {hosted
        ? "Demonstração pública: sem login e sem segurança. Dados fictícios; suas alterações são só suas e podem sumir. Não digite dados reais."
        : "Modo demonstração: sem autenticação e sem segurança. Dados fictícios, só neste computador."}
    </div>
  );
}
