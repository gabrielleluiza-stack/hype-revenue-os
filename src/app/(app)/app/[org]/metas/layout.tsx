import { ModuleHeader } from "@/components/layout/module-header";
import { findModule } from "@/components/layout/modules";

export default function MetasLayout({
  children,
}: LayoutProps<"/app/[org]/metas">) {
  return (
    <div className="flex flex-col gap-6">
      <ModuleHeader module={findModule("metas")} />
      {children}
    </div>
  );
}
