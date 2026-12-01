"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { switchLocalePath } from "@/lib/i18n";

export function LocaleSwitch({ label, short }: { label: string; short: string }) {
  const pathname = usePathname();

  return (
    <Link
      href={switchLocalePath(pathname)}
      aria-label={`${short}, ${label}`}
      title={label}
      className="comic-btn grid h-9 min-w-9 place-items-center bg-yellow px-2.5 font-mono text-xs font-bold text-on-color"
    >
      {short}
    </Link>
  );
}
