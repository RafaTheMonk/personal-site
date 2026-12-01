// Gera os PDFs do currículo (PT e EN) a partir das páginas /cv e /en/cv.
//
//   npm run cv
//
// Faz o build com a URL de produção (para os links do PDF saírem certos),
// sobe o site numa porta livre, imprime as duas páginas com o Chromium sem
// janela e grava em public/ junto com o public/cv.json, que guarda de qual
// conteúdo os PDFs saíram. O teste src/test/cv.test.ts compara esse registro
// com o conteúdo atual e acusa quando os PDFs ficam velhos.
import { spawn, spawnSync } from "node:child_process";
import { existsSync, mkdtempSync, rmSync, statSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://rafathemonk-portfolio.vercel.app";
const PORT = Number(process.env.CV_PORT ?? 3123);
const ROOT = new URL("..", import.meta.url).pathname;
const PAGES = [
  { path: "/cv", file: "public/Rafael-Brito-CV-PT.pdf" },
  { path: "/en/cv", file: "public/Rafael-Brito-CV-EN.pdf" },
];

function findChrome() {
  const candidates = [process.env.CHROME, "chromium", "google-chrome-stable", "google-chrome", "brave"].filter(Boolean);
  for (const name of candidates) {
    if (spawnSync("which", [name]).status === 0 || existsSync(name)) return name;
  }
  throw new Error("Chromium não encontrado. Instale ou aponte com CHROME=/caminho/do/navegador");
}

function run(cmd, args, env) {
  const result = spawnSync(cmd, args, { cwd: ROOT, stdio: "inherit", env: { ...process.env, ...env } });
  if (result.status !== 0) throw new Error(`${cmd} ${args.join(" ")} falhou`);
}

async function waitFor(url) {
  for (let i = 0; i < 100; i++) {
    try {
      const res = await fetch(url);
      if (res.ok) return res.text();
    } catch {
      // ainda subindo
    }
    await new Promise((r) => setTimeout(r, 200));
  }
  throw new Error(`${url} não respondeu`);
}

const chrome = findChrome();
const env = { NEXT_PUBLIC_SITE_URL: SITE_URL, NEXT_TELEMETRY_DISABLED: "1" };

console.log(`build com a URL ${SITE_URL}`);
run("npx", ["next", "build"], env);

const server = spawn("npx", ["next", "start", "-p", String(PORT)], {
  cwd: ROOT,
  stdio: "ignore",
  env: { ...process.env, ...env },
  detached: true,
});

try {
  const base = `http://localhost:${PORT}`;
  const html = await waitFor(`${base}/cv`);
  const hash = html.match(/<meta name="cv-content-hash" content="([0-9a-f]+)"/)?.[1];
  if (!hash) throw new Error("a página /cv não tem a meta cv-content-hash");

  for (const page of PAGES) {
    const profile = mkdtempSync(join(tmpdir(), "cv-pdf-"));
    const out = join(ROOT, page.file);
    run(chrome, [
      "--headless=new",
      "--disable-gpu",
      "--no-first-run",
      `--user-data-dir=${profile}`,
      "--no-pdf-header-footer",
      "--virtual-time-budget=5000",
      `--print-to-pdf=${out}`,
      `${base}${page.path}`,
    ]);
    rmSync(profile, { recursive: true, force: true });
    console.log(`${page.file}: ${Math.round(statSync(out).size / 1024)} KB`);
  }

  writeFileSync(join(ROOT, "public/cv.json"), `${JSON.stringify({ hash, site: SITE_URL }, null, 2)}\n`);
  console.log(`public/cv.json: conteúdo ${hash}`);
} finally {
  // derruba o next start e os filhos dele
  process.kill(-server.pid, "SIGTERM");
}
