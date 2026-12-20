import * as React from "react";

import { cn } from "@/lib/utils";

/** Select nativo: funciona sem JavaScript, no celular abre o seletor do sistema. */
function NativeSelect({ className, ...props }: React.ComponentProps<"select">) {
  return (
    <select
      data-slot="native-select"
      className={cn(
        "h-11 w-full min-w-0 rounded-xl border border-input bg-background px-3 text-base outline-none disabled:opacity-50 aria-invalid:border-2 aria-invalid:border-destructive",
        className,
      )}
      {...props}
    />
  );
}

export { NativeSelect };
