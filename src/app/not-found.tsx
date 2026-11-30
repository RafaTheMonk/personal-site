import Link from "next/link";

import { Burst } from "@/components/Comic";
import { SiteShell } from "@/components/SiteShell";

export default function NotFound() {
  return (
    <SiteShell locale="pt">
      <div className="mx-auto max-w-6xl px-5 py-20">
        <div className="panel relative max-w-2xl p-8 md:p-10">
          <Burst className="absolute -right-6 -top-10 size-28 text-xl" tone="red">
            404!
          </Burst>
          <h1 className="comic-title text-5xl md:text-6xl">Página não encontrada</h1>
          <p lang="en" className="mt-2 text-lg text-muted">
            Page not found
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/" className="comic-btn bg-yellow px-5 py-2.5 text-sm font-bold uppercase text-on-color">
              Voltar para o início
            </Link>
            <Link href="/en" lang="en" className="comic-btn bg-surface px-5 py-2.5 text-sm font-bold uppercase">
              Back to home
            </Link>
          </div>
        </div>
      </div>
    </SiteShell>
  );
}
