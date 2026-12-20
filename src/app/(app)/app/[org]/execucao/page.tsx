import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/feedback/module-placeholder";

export const metadata: Metadata = { title: "Execução" };

export default function ExecucaoPage() {
  return <ModulePlaceholder slug="execucao" />;
}
