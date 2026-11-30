import { afterEach, describe, expect, it, vi } from "vitest";

import { POST } from "@/app/api/contact/route";
import { parseContact } from "@/lib/contact";

const valid = { name: "Ana", email: "ana@example.com", message: "Oi, vi seu portfólio." };

function request(body: unknown) {
  return new Request("http://localhost/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
}

describe("parseContact", () => {
  it("aceita dados válidos e tira espaços", () => {
    const result = parseContact({ ...valid, name: "  Ana  " });
    expect(result).toEqual({ success: true, data: { ...valid, website: "" } });
  });

  it("marca os campos errados", () => {
    const result = parseContact({ name: "A", email: "sem-arroba", message: "" });
    expect(result).toEqual({ success: false, errors: { name: true, email: true, message: true } });
  });

  it("aguenta corpo que não é objeto", () => {
    expect(parseContact(null).success).toBe(false);
  });
});

describe("POST /api/contact", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("responde 503 sem o webhook configurado", async () => {
    vi.stubEnv("WEBHOOK_URL", "");
    expect((await POST(request(valid))).status).toBe(503);
  });

  it("recusa dado inválido sem chamar o Discord", async () => {
    vi.stubEnv("WEBHOOK_URL", "https://discord.example/webhook");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect((await POST(request({ name: "" }))).status).toBe(400);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("finge sucesso para robô e não manda nada", async () => {
    vi.stubEnv("WEBHOOK_URL", "https://discord.example/webhook");
    const fetchMock = vi.fn();
    vi.stubGlobal("fetch", fetchMock);
    expect((await POST(request({ ...valid, website: "spam.com" }))).status).toBe(200);
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("repassa para o Discord sem permitir menções", async () => {
    vi.stubEnv("WEBHOOK_URL", "https://discord.example/webhook");
    const fetchMock = vi.fn().mockResolvedValue(new Response(null, { status: 204 }));
    vi.stubGlobal("fetch", fetchMock);
    expect((await POST(request({ ...valid, message: "@everyone oi" }))).status).toBe(200);
    const sent = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(sent.allowed_mentions).toEqual({ parse: [] });
  });

  it("devolve 502 quando o Discord falha", async () => {
    vi.stubEnv("WEBHOOK_URL", "https://discord.example/webhook");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue(new Response("erro", { status: 500 })));
    vi.spyOn(console, "error").mockImplementation(() => {});
    expect((await POST(request(valid))).status).toBe(502);
  });
});
