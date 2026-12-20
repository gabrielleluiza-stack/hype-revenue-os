import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return (
    <div className="flex min-h-full flex-1 flex-col">
      <header className="border-b">
        <div className="mx-auto flex h-18 w-full max-w-5xl items-center px-5 sm:px-8">
          <Link href="/" className="flex items-center gap-3" aria-label="Voltar ao site">
            <Image src="/logo-hype.png" alt="" width={39} height={50} className="h-12 w-auto" />
            <span className="font-display text-lg font-bold">Revenue OS</span>
          </Link>
        </div>
      </header>
      <main id="conteudo" className="mx-auto flex w-full max-w-5xl flex-1 flex-col gap-8 px-5 py-12 sm:px-8">
        {children}
      </main>
    </div>
  );
}
