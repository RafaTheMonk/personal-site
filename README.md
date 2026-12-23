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
| `more.ts` | prêmios, lista de artigos, formação, certificados, comunidades e idiomas |
| `articles/<slug>.md` | texto de cada artigo, em Markdown, com o mesmo `slug` da lista em `more.ts` |
| `ui.ts` | textos da interface (botões, títulos, mensagens do formulário) |

Imagens de projeto vão em `public/projects`, de preferência em `.webp` com até 1600 px de largura.

Depois de editar:

```bash
npm run check   # lint, tipos e testes
git commit -am "conteúdo: ..." && git push
```

O push na `main` publica sozinho na Vercel.

## Currículo em PDF

A página `/cv` (e `/en/cv`) monta o currículo com o mesmo conteúdo do site, e os PDFs `public/Rafael-Brito-CV-PT.pdf` e `-EN.pdf` saem dela. Quando mudar algo que aparece no currículo (experiências, projetos em destaque, prêmios, formação, certificados, competências, idiomas, e-mail), o `npm test` avisa que os PDFs ficaram velhos. Aí:

```bash
npm run cv      # build com a URL de produção, imprime as duas páginas com o Chromium e atualiza public/cv.json
git add public/Rafael-Brito-CV-*.pdf public/cv.json
```

Precisa do Chromium (ou Chrome, ou Brave) instalado; outro caminho vai em `CHROME=/caminho`.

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
- `/cv` e `/en/cv`: currículo numa página só, com o botão de baixar o PDF
- `/opengraph-image` e `/en/opengraph-image`: imagem de prévia para LinkedIn e WhatsApp, gerada no build
