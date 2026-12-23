"use client";

import { useState } from "react";

import type { Ui } from "@/content/ui";
import { type ContactErrors, CONTACT_LIMITS, parseContact } from "@/lib/contact";

type Status = "idle" | "sending" | "sent" | "failed";

const inputClass =
  "w-full rounded-[3px] border border-line bg-surface px-3.5 py-2.5 text-[0.95rem] outline-none transition-shadow focus:shadow-[0_0_0_3px_color-mix(in_srgb,var(--blue)_35%,transparent)] aria-[invalid=true]:border-red";

export function ContactForm({ t }: { t: Ui["contact"] }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<ContactErrors>({});

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const values = Object.fromEntries(new FormData(form));
    const parsed = parseContact(values);
    if (!parsed.success) {
      setErrors(parsed.errors);
      return;
    }

    setErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  }

  const fields = [
    { name: "name", label: t.name, type: "text", autoComplete: "name", max: CONTACT_LIMITS.name.max },
    { name: "email", label: t.email, type: "email", autoComplete: "email", max: CONTACT_LIMITS.email.max },
  ] as const;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        {fields.map((field) => (
          <label key={field.name} className="block space-y-1.5">
            <span className="text-sm font-bold uppercase tracking-wide">{field.label}</span>
            <input
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              maxLength={field.max}
              aria-invalid={errors[field.name] ? true : undefined}
              className={inputClass}
            />
            {errors[field.name] ? <span className="text-sm font-semibold text-red">{t.errors[field.name]}</span> : null}
          </label>
        ))}
      </div>

      <label className="block space-y-1.5">
        <span className="text-sm font-bold uppercase tracking-wide">{t.message}</span>
        <textarea
          name="message"
          rows={5}
          maxLength={CONTACT_LIMITS.message.max}
          aria-invalid={errors.message ? true : undefined}
          className={`${inputClass} resize-y`}
        />
        {errors.message ? <span className="text-sm font-semibold text-red">{t.errors.message}</span> : null}
      </label>

      {/* Honeypot: invisível para pessoas, robô costuma preencher. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label>
          Website
          <input name="website" type="text" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button
          type="submit"
          disabled={status === "sending"}
          className="comic-btn bg-[#b52c1b] px-6 py-3 text-sm font-bold uppercase tracking-wide text-[#fffaf0] disabled:opacity-60"
        >
          {status === "sending" ? t.sending : t.send}
        </button>
        <p role="status" aria-live="polite" className="text-sm">
          {status === "sent" ? <span className="font-semibold text-live">{t.success}</span> : null}
          {status === "failed" ? <span className="font-semibold text-red">{t.failure}</span> : null}
        </p>
      </div>
    </form>
  );
}
