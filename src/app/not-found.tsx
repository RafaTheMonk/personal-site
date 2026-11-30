import Link from "next/link";

import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell locale="pt">
      <div className="mx-auto max-w-5xl px-5 py-28">
        <p className="font-mono text-sm text-accent">404</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight">Página não encontrada</h1>
        <p lang="en" className="mt-2 text-lg text-muted">
          Page not found
        </p>
        <div className="mt-8 flex gap-4">
          <Link href="/" className="text-accent underline-offset-4 hover:underline">
            Voltar para o início
          </Link>
          <Link href="/en" lang="en" className="text-accent underline-offset-4 hover:underline">
            Back to home
          </Link>
        </div>
      </div>
    </SiteShell>
  );
}
