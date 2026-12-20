import type { Metadata } from "next";

import { ModulePlaceholder } from "@/components/feedback/module-placeholder";

export const metadata: Metadata = { title: "Metas" };

export default function MetasPage() {
  return <ModulePlaceholder slug="metas" />;
}
