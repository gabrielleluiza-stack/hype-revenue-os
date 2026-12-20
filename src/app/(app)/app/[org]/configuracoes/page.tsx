import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/feedback/module-placeholder";

export const metadata: Metadata = { title: "Configurações" };

export default function ConfiguracoesPage() {
  return <ModulePlaceholder slug="configuracoes" />;
}
