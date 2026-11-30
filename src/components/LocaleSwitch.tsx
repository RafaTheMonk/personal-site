"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { switchLocalePath } from "@/lib/i18n";

export function LocaleSwitch({ label, short }: { label: string; short: string }) {
  const pathname = usePathname();

  return (
    <Link
      href={switchLocalePath(pathname)}
      aria-label={label}
      title={label}
      className="grid h-9 min-w-9 place-items-center rounded-full border border-line px-2.5 font-mono text-xs font-medium text-muted transition-colors hover:border-accent hover:text-fg"
    >
      {short}
    </Link>
  );
}
