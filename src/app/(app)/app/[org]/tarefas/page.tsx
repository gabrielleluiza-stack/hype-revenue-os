import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/feedback/module-placeholder";

export const metadata: Metadata = { title: "Minhas tarefas" };

export default function TarefasPage() {
  return <ModulePlaceholder slug="tarefas" />;
}
