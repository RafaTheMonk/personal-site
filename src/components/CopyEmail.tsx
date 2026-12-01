"use client";

import { useEffect, useState } from "react";

import { MailIcon } from "./icons";

/**
 * E-mail visível com botão de copiar. Recrutador costuma querer colar o
 * endereço no sistema dele em vez de usar o formulário. Sem permissão de
 * área de transferência, o botão abre o programa de e-mail.
 */
export function CopyEmail({ email, copy, copied }: { email: string; copy: string; copied: string }) {
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!done) return;
    const timer = window.setTimeout(() => setDone(false), 2000);
    return () => window.clearTimeout(timer);
  }, [done]);

  async function onCopy() {
    try {
      await navigator.clipboard.writeText(email);
      setDone(true);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  }

  return (
    <div className="space-y-2">
      <a href={`mailto:${email}`} className="flex items-start gap-2 break-all hover:text-red">
        <MailIcon className="mt-0.5 size-4" /> {email}
      </a>
      <button
        type="button"
        onClick={onCopy}
        className="comic-btn bg-yellow px-3 py-1 text-xs font-bold uppercase tracking-wide text-on-color"
      >
        {done ? copied : copy}
      </button>
      <span aria-live="polite" className="sr-only">
        {done ? copied : ""}
      </span>
    </div>
  );
}
