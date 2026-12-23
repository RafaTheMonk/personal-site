import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Bangers, Geist, Geist_Mono } from "next/font/google";

import { bookPages } from "@/lib/book";
import { site } from "@/lib/site";

import "./globals.css";

const sans = Geist({ subsets: ["latin"], variable: "--font-geist-sans", display: "swap" });
const mono = Geist_Mono({ subsets: ["latin"], variable: "--font-geist-mono", display: "swap" });
// letreiro de HQ, só nos títulos
const comic = Bangers({ weight: "400", subsets: ["latin", "latin-ext"], variable: "--font-bangers", display: "swap" });

// Roda antes da pintura: escolhe o tema sem piscar e decide se a tela de
// entrada toca (só na home, uma vez por sessão, nunca com movimento reduzido).
// Com #hash na home, marca a página que o livro mostra antes de o React chegar.
const themeScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem("theme");if(t!=="light"&&t!=="dark"){t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}d.dataset.theme=t}catch(e){d.dataset.theme="dark"}try{var p=location.pathname.replace(/\\/$/,"")||"/";if((p==="/"||p==="/en")&&!sessionStorage.getItem("intro")&&!matchMedia("(prefers-reduced-motion: reduce)").matches){d.dataset.intro="play";sessionStorage.setItem("intro","1")}if(p==="/"||p==="/en"){var h=location.hash.slice(1);if(${JSON.stringify(bookPages.slice(1))}.indexOf(h)>=0)d.dataset.open=h}}catch(e){}})()`;

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.name, template: `%s | ${site.name}` },
  authors: [{ name: site.name, url: site.links.linkedin }],
  creator: site.name,
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8efd9" },
    { media: "(prefers-color-scheme: dark)", color: "#121318" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${comic.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="min-h-dvh bg-bg text-fg">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
