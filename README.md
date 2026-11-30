# Rafael Brito, portfólio

Site pessoal em português e inglês: https://rafathemonk-portfolio.vercel.app

Next.js 16, React 19, TypeScript e Tailwind 4. Todas as páginas são geradas no build; só o formulário de contato roda no servidor.

## Editar o conteúdo

Todo o texto do site fica em `src/content`, com português e inglês lado a lado. O TypeScript avisa se faltar um dos dois idiomas, e os testes conferem datas, links e imagens.

| Arquivo | O que tem |
|---|---|
| `profile.ts` | topo do site, apresentação e os cards de "Agora" |
| `projects.ts` | projetos. Com `featured: true` aparece na home; com `details` ganha página própria em `/projects/<slug>` |
| `experience.ts` | experiências, com datas no formato `AAAA-MM` (sem `end` aparece como atual) |
| `more.ts` | prêmios, artigos, formação, certificados, comunidades e idiomas |
| `ui.ts` | textos da interface (botões, títulos, mensagens do formulário) |

Imagens de projeto vão em `public/projects`, de preferência em `.webp` com até 1600 px de largura.

Depois de editar:

```bash
npm run check   # lint, tipos e testes
git commit -am "conteúdo: ..." && git push
```

O push na `main` publica sozinho na Vercel.

## Rodar na máquina

```bash
npm install
npm run dev     # http://localhost:3000
```

## Formulário de contato

`src/app/api/contact/route.ts` valida a mensagem e repassa para um canal do Discord pela variável `WEBHOOK_URL`, configurada na Vercel. Sem ela, o formulário responde que o contato está indisponível. Tem campo isca contra robô e não deixa a mensagem mencionar `@everyone`.

## Rotas

- `/` e `/en`: home em português e em inglês
- `/projects` e `/en/projects`: todos os projetos
- `/projects/<slug>` e `/en/projects/<slug>`: página de cada projeto com detalhes
- `/opengraph-image` e `/en/opengraph-image`: imagem de prévia para LinkedIn e WhatsApp, gerada no build
