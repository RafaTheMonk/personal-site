import { NextResponse } from "next/server";

import { parseContact } from "@/lib/contact";

/** Recebe o formulário de contato e repassa para um canal do Discord. */
export async function POST(request: Request) {
  const webhookUrl = process.env.WEBHOOK_URL;
  if (!webhookUrl) {
    console.error("[contato] WEBHOOK_URL não está configurada.");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const body = await request.json().catch(() => null);
  const parsed = parseContact(body);
  if (!parsed.success) {
    return NextResponse.json({ ok: false, errors: parsed.errors }, { status: 400 });
  }

  const { name, email, message, website } = parsed.data;

  // Robô preencheu o honeypot: responde sucesso para ele não insistir,
  // mas não manda nada para o Discord.
  if (website) return NextResponse.json({ ok: true });

  const discordResponse = await fetch(webhookUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      // nada digitado no formulário pode virar @everyone ou @here
      allowed_mentions: { parse: [] },
      embeds: [
        {
          title: "Mensagem pelo portfólio",
          color: 0x8cc8d8,
          timestamp: new Date().toISOString(),
          fields: [
            { name: "Nome", value: name, inline: true },
            { name: "E-mail", value: email, inline: true },
            { name: "Mensagem", value: message.slice(0, 1024) },
          ],
        },
      ],
    }),
  });

  if (!discordResponse.ok) {
    console.error(
      `[contato] Discord respondeu ${discordResponse.status}:`,
      (await discordResponse.text()).slice(0, 300),
    );
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
