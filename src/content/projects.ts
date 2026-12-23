import type { Localized } from "@/lib/i18n";

export type Project = {
  /** Vira a URL da página do projeto: /projects/<slug>. */
  slug: string;
  name: string;
  year: string;
  kind: Localized;
  tagline: Localized;
  stack: string[];
  /** Números curtos que aparecem no card. */
  highlights?: Localized<string[]>;
  /** Imagem em public/projects. */
  image?: { src: string; alt: Localized };
  /** Vídeo curto em public/projects, sem som. Na página, entra no lugar da imagem, que vira a capa dele. */
  video?: { src: string; caption: Localized };
  links?: { site?: string; code?: string; article?: string };
  /** Aparece na home. Os outros ficam só em /projects. */
  featured?: boolean;
  /** Fora dos destaques da home, mas ainda no currículo. */
  cv?: boolean;
  /** Sem detalhes, o projeto não ganha página própria e o card leva ao link. */
  details?: {
    problem: Localized;
    built: Localized<string[]>;
    /** Por que foi feito assim: a escolha, o que ficou de fora e o motivo. */
    decisions?: Localized<{ title: string; text: string }[]>;
    results?: Localized<string[]>;
  };
};

export const projects: Project[] = [
  {
    slug: "lens",
    name: "LENS",
    year: "2026",
    featured: true,
    kind: { pt: "Produto em produção", en: "Live product" },
    tagline: {
      pt: "Sistema de gestão da Liga Empreendedora da UFBA, em produção desde outubro de 2026.",
      en: "Management system for Liga Empreendedora at UFBA, in production since October 2026.",
    },
    stack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Supabase", "Sentry", "Vitest"],
    highlights: {
      pt: ["Acesso por cargo com segundo fator", "Row Level Security no banco", "Auditoria que o app não altera"],
      en: ["Role-based access with 2FA", "Row Level Security in the database", "Audit trail the app cannot change"],
    },
    image: {
      src: "/projects/lens.webp",
      alt: {
        pt: "Painel do LENS com dados de demonstração",
        en: "LENS dashboard with demo data",
      },
    },
    video: {
      src: "/projects/lens-demo.mp4",
      caption: {
        pt: "Painel, projetos, funil, agenda e membros. Pessoas e empresas são fictícias.",
        en: "Dashboard, projects, pipeline, calendar and members. People and companies are fictional. Interface in Portuguese.",
      },
    },
    details: {
      problem: {
        pt: "A Liga precisava de um lugar só para membros, projetos, parceiros e processo seletivo, que guardasse o histórico de uma gestão para a outra e tratasse dado pessoal com cuidado.",
        en: "The organization needed one place for members, projects, partners and recruiting, keeping the history from one board to the next and handling personal data with care.",
      },
      built: {
        pt: [
          "Login com Google ou e-mail sem cadastro aberto. Só entra quem foi cadastrado, e o vínculo com a conta é feito por um código de primeiro acesso",
          "Permissão que sai do cargo e é checada no servidor contra o registro concreto, com segundo fator para quem pode apagar ou exportar dado pessoal",
          "Toda escrita passa por validação, transação e registro em auditoria que a própria aplicação não consegue alterar nem apagar",
          "Presença nas reuniões pelo celular, com código ou QR no telão",
          "Quadro de tarefas com arrastar e soltar por mouse, toque e teclado, atualizado em tempo real entre quem está olhando",
        ],
        en: [
          "Google or email sign-in with no open registration. Only registered people get in, linked to their account by a first-access code",
          "Permissions derived from each person's role and checked on the server against the actual record, with 2FA for anyone who can delete or export personal data",
          "Every write goes through validation, a transaction and an audit log the application itself cannot change or delete",
          "Meeting attendance from the phone, with a code or a QR on the big screen",
          "Task board with drag and drop by mouse, touch and keyboard, updated live for everyone looking at it",
        ],
      },
      decisions: {
        pt: [
          {
            title: "Histórico em tabela própria",
            text: "A gestão da Liga troca todo ano. Se cargo e diretoria fossem só um campo no cadastro, cada mudança apagaria a anterior. Com o histórico separado dá para saber quem foi diretor de quê e quando.",
          },
          {
            title: "Um módulo de referência, sem CRUD genérico",
            text: "Cada módulo novo copia a forma do módulo de membros. São mais linhas, mas quem assume o código no ano seguinte não precisa aprender uma abstração minha antes de mexer.",
          },
          {
            title: "Supabase Auth no lugar de login próprio",
            text: "Uma versão com senha e sessão feitas em casa chegou a existir e foi desfeita. Com o serviço pronto, a Liga não guarda hash de senha nem precisa manter esse código.",
          },
        ],
        en: [
          {
            title: "History in its own tables",
            text: "The organization's board changes every year. If position and department were just fields on the member record, each change would erase the previous one. With separate history, you can tell who led what and when.",
          },
          {
            title: "One reference module, no generic CRUD",
            text: "Every new module copies the shape of the members module. It takes more lines, but whoever takes over next year doesn't have to learn an abstraction of mine before changing anything.",
          },
          {
            title: "Supabase Auth instead of a custom login",
            text: "A version with home-made passwords and sessions existed and was rolled back. With a managed service, the organization stores no password hashes and has no login code to maintain.",
          },
        ],
      },
      results: {
        pt: [
          "No ar desde 11 de outubro de 2026 com os membros da Liga",
          "Infraestrutura em plano gratuito, custo zero por mês",
          "Erros monitorados no Sentry sem dado pessoal nos eventos",
        ],
        en: [
          "Live since October 11, 2026 with the organization's members",
          "Runs on free tiers, zero monthly cost",
          "Errors monitored in Sentry with no personal data in the events",
        ],
      },
    },
  },
  {
    slug: "regua-de-fogo",
    name: "Régua de Fogo",
    year: "2026",
    featured: true,
    kind: { pt: "NASA Space Apps, finalista", en: "NASA Space Apps finalist" },
    tagline: {
      pt: "Corrige a troca de satélite no histórico de queimadas da NASA para a Bahia, de 2003 até hoje.",
      en: "Corrects the satellite switch in NASA's wildfire record for Bahia, from 2003 to today.",
    },
    stack: ["Python", "NumPy", "JavaScript", "ECharts", "Leaflet", "NASA FIRMS"],
    highlights: {
      pt: ["Erro de 7,2% por mês", "Correlação de 0,985 com o INPE", "Funcionou em 9 de 11 regiões"],
      en: ["7.2% monthly error", "0.985 correlation with INPE", "Worked in 9 of 11 regions"],
    },
    image: {
      src: "/projects/regua-de-fogo.webp",
      alt: { pt: "Página inicial da Régua de Fogo", en: "Régua de Fogo home page" },
    },
    links: {
      site: "https://regua-queimadas.vercel.app",
      code: "https://github.com/RafaTheMonk/calendario-queimadas",
    },
    details: {
      problem: {
        pt: "Em 2012 os focos de queimada na Bahia saltaram de 26.477 para 210.941. O fogo não aumentou desse jeito, o que mudou foi o satélite. O VIIRS enxerga focos menores e conta umas seis vezes mais que o MODIS, então quem junta as duas séries sem cuidado vê um salto que nunca existiu.",
        en: "In 2012 wildfire detections in Bahia jumped from 26,477 to 210,941. Fire did not grow like that, the satellite changed. VIIRS sees smaller fires and counts about six times more than MODIS, so anyone joining both series naively sees a jump that never happened.",
      },
      built: {
        pt: [
          "12 taxas mensais de conversão entre MODIS e VIIRS, calculadas nos anos em que os dois satélites funcionaram juntos, porque chuva e seca mudam a conta",
          "Histórico desde 2003 convertido para a escala nova, com faixa de incerteza onde os dados não batem",
          "Teste em anos que o método nunca tinha visto e comparação com os dados do INPE, que não passam pelo método",
          "Site aberto e sem cadastro, com calendário do fogo, mês atual comparado com o normal, área desenhada no mapa e focos de qualquer dia",
        ],
        en: [
          "12 monthly conversion rates between MODIS and VIIRS, computed over the years both satellites flew together, because rain and drought change the ratio",
          "The record back to 2003 converted to the new scale, with an uncertainty band where the data disagree",
          "Validation on years the method had never seen, plus a comparison with INPE data, which never goes through the method",
          "An open site with no sign-up: fire calendar, current month against normal, any area drawn on the map and the detections of any day",
        ],
      },
      decisions: {
        pt: [
          {
            title: "Uma taxa por mês, e não uma só",
            text: "A diferença entre os satélites vai de 5,7 vezes em agosto a 9,6 em janeiro. Com uma taxa única o erro no teste era de 9,2%. Com doze, caiu para 7,2%.",
          },
          {
            title: "O método mais simples, mesmo com outro à frente",
            text: "De sete métodos comparados, uma mistura chegou a 6,6%. A vantagem ainda podia ser acaso, então o número principal ficou com a taxa mensal, que é mais fácil de explicar e conferir.",
          },
          {
            title: "Faixa de incerteza antes de 2012",
            text: "Os dois satélites MODIS discordam entre si nesse período e não existe VIIRS para conferir. Por isso o site mostra uma faixa, e não um número com cara de certeza.",
          },
        ],
        en: [
          {
            title: "One rate per month instead of a single one",
            text: "The gap between the satellites goes from 5.7 times in August to 9.6 in January. A single rate had a 9.2% error on the test. Twelve rates brought it down to 7.2%.",
          },
          {
            title: "The simpler method, even with another one ahead",
            text: "Out of seven methods compared, a blend reached 6.6%. That edge could still be chance, so the main number uses the monthly rate, which is easier to explain and check.",
          },
          {
            title: "An uncertainty band before 2012",
            text: "The two MODIS satellites disagree in that period and there is no VIIRS to check against. So the site shows a band instead of a number that looks certain.",
          },
        ],
      },
      results: {
        pt: [
          "Erro de 7,2% por mês nos anos de teste",
          "Correlação de 0,985 com o INPE",
          "O mesmo código funcionou em 9 de 11 regiões do mundo",
          "Entre as finalistas em Salvador, com a equipe Timeout Zero",
        ],
        en: [
          "7.2% monthly error on the test years",
          "0.985 correlation with INPE",
          "The same code worked in 9 of 11 regions of the world",
          "Among the finalists in Salvador, with team Timeout Zero",
        ],
      },
    },
  },
  {
    slug: "justina-ai",
    name: "Justina AI",
    year: "2025",
    featured: true,
    kind: { pt: "Hackathon+ TJBA, entre os vencedores", en: "TJBA Hackathon+, among the winners" },
    tagline: {
      pt: "Assistente jurídico pelo WhatsApp que orienta pequenas causas antes de virarem processo.",
      en: "WhatsApp legal assistant that guides small claims before they turn into lawsuits.",
    },
    stack: ["n8n", "Gemini 2.5 Pro", "WAHA", "PostgreSQL"],
    highlights: {
      pt: ["Linguagem simples", "Texto, áudio e imagem", "Atende 24 horas"],
      en: ["Plain language", "Text, audio and images", "Available 24/7"],
    },
    image: {
      src: "/projects/justina-ai.webp",
      alt: {
        pt: "Fluxo do Justina AI: a mensagem do WhatsApp vira texto, passa pelo agente com Gemini e volta como resposta",
        en: "Justina AI flow: the WhatsApp message becomes text, goes through the Gemini agent and returns as a reply",
      },
    },
    links: { code: "https://github.com/RafaTheMonk/HackatonTJBA" },
    details: {
      problem: {
        pt: "Muita causa pequena vira processo porque a pessoa não sabe que existe caminho mais rápido, como PROCON ou CEJUSC, nem entende a linguagem do judiciário.",
        en: "Many small claims become lawsuits because people don't know there are faster paths, such as consumer protection agencies or court mediation centers, and don't understand legal language.",
      },
      built: {
        pt: [
          "Fluxo no n8n que recebe a mensagem do WhatsApp pelo WAHA e responde em linguagem simples",
          "Gemini 2.5 Pro para entender texto, áudio e imagem e manter o tom de voz",
          "Memória da conversa e histórico em PostgreSQL",
          "Encaminhamento para canais como PROCON, CEJUSC e plataformas oficiais de resolução de conflito",
        ],
        en: [
          "An n8n workflow that receives WhatsApp messages through WAHA and answers in plain language",
          "Gemini 2.5 Pro to understand text, audio and images and keep a consistent voice",
          "Conversation memory and history in PostgreSQL",
          "Referral to consumer protection, court mediation centers and official dispute resolution platforms",
        ],
      },
      results: {
        pt: ["Premiado entre os três melhores pela comissão julgadora do Hackathon+ do TJBA, em outubro de 2025"],
        en: ["Ranked among the top three by the judging panel of the TJBA Hackathon+, October 2025"],
      },
    },
  },
  {
    slug: "verificador-juridico-ia",
    name: "Verificador Jurídico IA",
    year: "2026",
    featured: true,
    kind: { pt: "API REST", en: "REST API" },
    tagline: {
      pt: "Confere se o julgado citado numa petição existe, o que ele diz e se serve para o argumento. Feito para pegar alucinação de IA.",
      en: "Checks whether a case cited in a legal brief exists, what it says and whether it fits the argument. Built to catch AI hallucinations.",
    },
    stack: ["JavaScript", "Node.js", "Datajud CNJ", "DJEN", "Gemini"],
    highlights: {
      pt: ["Pipeline em 4 camadas", "Do mais barato ao mais caro"],
      en: ["4-layer pipeline", "Cheapest checks first"],
    },
    image: {
      src: "/projects/verificador-juridico-ia.webp",
      alt: {
        pt: "Verificador recomendando remover um número de processo inventado",
        en: "The checker recommending the removal of a made-up case number",
      },
    },
    links: {
      site: "https://verificador-juridico-ia.vercel.app",
      code: "https://github.com/RafaTheMonk/verificador-juridico-ia",
    },
    details: {
      problem: {
        pt: "IA generativa já é usada para redigir peças, e um problema documentado é citar julgado que parece real e não existe, ou que existe e não serve para o argumento.",
        en: "Generative AI is already used to draft legal documents, and a documented problem is citing cases that look real but don't exist, or that exist and don't support the argument.",
      },
      built: {
        pt: [
          "Leitura local do número do processo com conferência do dígito verificador (ISO 7064), sem gastar chamada externa",
          "Checagem de existência no Datajud do CNJ, no STJ e no Diário de Justiça Eletrônico Nacional, trocando de fonte quando uma falha ou bloqueia",
          "Extração do conteúdo pelos movimentos do processo ou pelo texto publicado da decisão, com o resultado e as súmulas aplicadas",
          "Adequação ao argumento por regras ou pelo Gemini em duas passagens",
          "Recomendação final entre manter, corrigir, revisar, substituir ou remover a citação",
        ],
        en: [
          "Local parsing of the case number with check-digit validation (ISO 7064), before any external call",
          "Existence check against the CNJ Datajud API, the STJ and the national electronic court gazette, switching sources when one fails or blocks access",
          "Content extraction from the case movements or from the published text of the decision, with the outcome and the precedents applied",
          "Fit to the argument by rules or by Gemini in two passes",
          "A final recommendation to keep, fix, review, replace or remove the citation",
        ],
      },
      decisions: {
        pt: [
          {
            title: "Do mais barato ao mais caro",
            text: "O dígito verificador é conferido na própria aplicação, antes de qualquer consulta de existência. Um número inventado costuma cair ali.",
          },
          {
            title: "Fonte fora do ar não vira \"não existe\"",
            text: "Quando o tribunal bloqueia ou não responde, o sistema tenta outra fonte. Se ainda assim não der para confirmar, recomenda revisar à mão, e não remover a citação.",
          },
          {
            title: "Regras por padrão, IA opcional",
            text: "A adequação ao argumento funciona só com regras. O Gemini entra quando está ligado, então o serviço não depende dele para responder.",
          },
        ],
        en: [
          {
            title: "Cheapest checks first",
            text: "The check digit is validated inside the application, before any existence lookup. A made-up number usually fails right there.",
          },
          {
            title: "An unavailable source never means \"does not exist\"",
            text: "When a court blocks access or doesn't answer, the system tries another source. If it still can't confirm, it recommends a manual review instead of removing the citation.",
          },
          {
            title: "Rules by default, AI optional",
            text: "The fit to the argument works with rules alone. Gemini joins in when enabled, so the service doesn't depend on it to answer.",
          },
        ],
      },
      results: {
        pt: [
          "Pega número de processo inventado pelo dígito verificador, sem consulta externa",
          "Aponta UF errada, recurso não conhecido e decisão de 1º grau citada como precedente",
          "Recurso do STJ só é conferido se teve publicação a partir de dezembro de 2024. Antes disso a resposta é revisar à mão",
        ],
        en: [
          "Catches made-up case numbers through the check digit, with no external call",
          "Flags a wrong state, an appeal that was not heard and a trial court ruling cited as precedent",
          "STJ appeals are only checked if they had a publication from December 2024 on. Older ones get a manual review answer",
        ],
      },
    },
  },
  {
    slug: "tutor-de-matematica",
    name: "Tutor de matemática com IA",
    year: "2026",
    cv: true,
    kind: { pt: "Código aberto e artigo", en: "Open source and article" },
    tagline: {
      pt: "Tutor que roda no Claude Code e um harness em Python que mede se um modelo mais barato dá conta do mesmo trabalho.",
      en: "A tutor running on Claude Code and a Python harness that measures whether a cheaper model can do the same job.",
    },
    stack: ["Python", "Claude Code", "Markdown"],
    highlights: {
      pt: ["40 de 40 na prova de correção", "90% dos tokens são cache"],
      en: ["40 out of 40 on the grading test", "90% of tokens are cache reads"],
    },
    image: {
      src: "/projects/tutor-de-matematica.webp",
      alt: { pt: "Capa do artigo sobre o tutor de matemática", en: "Cover of the article about the math tutor" },
    },
    links: {
      code: "https://github.com/RafaTheMonk/trilha-de-estudos",
      article: "https://www.linkedin.com/pulse/tutor-de-matem%C3%A1tica-com-ia-como-economizar-rafael-brito-bltjf/",
    },
    details: {
      problem: {
        pt: "Chat livre com IA pode atrapalhar o aprendizado. Num estudo com cerca de mil alunos (Bastani et al., PNAS 2025), o GPT-4 usado como chat livre reduziu a nota em 17%, enquanto tutoria estruturada trouxe ganho. Eu queria a versão estruturada, e saber se ela fica barata.",
        en: "Free-form AI chat can hurt learning. In a study with about a thousand students (Bastani et al., PNAS 2025), GPT-4 used as an open chat lowered grades by 17%, while structured tutoring helped. I wanted the structured version, and to know if it can be cheap.",
      },
      built: {
        pt: [
          "Protocolo em Markdown que organiza cada sessão, com uma nota por assunto e gabarito escondido",
          "Status de cada assunto que só sobe com evidência, ou seja, exercício resolvido sozinho e certo",
          "Toda conta de exemplo e de gabarito conferida em Python antes de ser salva",
          "Revisão espaçada no começo de cada sessão",
          "Harness que mede o custo por turno e aplica a mesma prova de correção, com 9 erros plantados, a cada modelo",
        ],
        en: [
          "A Markdown protocol that structures each session, with one note per topic and hidden answer keys",
          "Topic status that only goes up with evidence, meaning an exercise solved alone and correctly",
          "Every worked example and answer key checked in Python before being saved",
          "Spaced repetition at the start of each session",
          "A harness that measures cost per turn and runs the same grading test, with 9 planted mistakes, on each model",
        ],
      },
      results: {
        pt: [
          "Opus, Sonnet e Haiku acertaram 40 de 40 na prova de correção",
          "Cerca de 90% dos tokens são contexto relido do cache, então o Sonnet economiza de 35% a 45%",
        ],
        en: [
          "Opus, Sonnet and Haiku all scored 40 out of 40 on the grading test",
          "About 90% of tokens are cached context, so Sonnet saves 35% to 45%",
        ],
      },
    },
  },
  {
    slug: "transcritor",
    name: "Transcritor",
    year: "2026",
    cv: true,
    kind: { pt: "Código aberto", en: "Open source" },
    tagline: {
      pt: "Transcreve vídeo e áudio no próprio computador, sem mandar nada para a internet, e gera legendas prontas.",
      en: "Transcribes video and audio on your own computer, sending nothing to the internet, and outputs ready subtitles.",
    },
    stack: ["Python", "faster-whisper", "FFmpeg"],
    highlights: {
      pt: ["5 min de vídeo em ~13 s com GPU", "Legendas .srt e .vtt"],
      en: ["5 min of video in ~13 s on GPU", ".srt and .vtt subtitles"],
    },
    image: {
      src: "/projects/transcritor.webp",
      alt: { pt: "Janela do Transcritor com uma transcrição pronta", en: "Transcritor window with a finished transcription" },
    },
    links: { code: "https://github.com/RafaTheMonk/transcritor" },
  },
  {
    slug: "leitor-md",
    name: "Leitor MD",
    year: "2026",
    kind: { pt: "Código aberto", en: "Open source" },
    tagline: {
      pt: "Acha todos os .md da pasta pessoal e mostra com formatação, busca sem acento e links entre arquivos.",
      en: "Finds every .md file in your home folder and renders it, with accent-insensitive search and links between files.",
    },
    stack: ["Python", "JavaScript"],
    highlights: {
      pt: ["3 mil arquivos em ~2 s", "Sem dependências"],
      en: ["3,000 files in ~2 s", "No dependencies"],
    },
    image: {
      src: "/projects/leitor-md.webp",
      alt: { pt: "Tela do Leitor MD", en: "Leitor MD screen" },
    },
    links: { code: "https://github.com/RafaTheMonk/leitor-md" },
  },
  {
    slug: "whatsapp-linux",
    name: "WhatsApp Linux",
    year: "2026",
    kind: { pt: "Código aberto", en: "Open source" },
    tagline: {
      pt: "WhatsApp Web como app de desktop no Linux, com bandeja e notificações, em .deb e AppImage.",
      en: "WhatsApp Web as a Linux desktop app, with tray and notifications, shipped as .deb and AppImage.",
    },
    stack: ["JavaScript", "Python", "Shell"],
    links: { code: "https://github.com/RafaTheMonk/whatsapp-linux" },
  },
  {
    slug: "masa",
    name: "MASA",
    year: "2025",
    kind: { pt: "Hackathon Sprint UCSAL, vencedor", en: "UCSAL Hackathon Sprint winner" },
    tagline: {
      pt: "IA contra a insegurança alimentar infantil. Sugere alimentos mais baratos e nutritivos e mapeia a demanda por bairro em Salvador.",
      en: "AI against child food insecurity. Suggests cheaper, more nutritious food and maps demand by neighborhood in Salvador.",
    },
    stack: ["JavaScript", "Node.js", "Netlify Functions", "Gemini 2.5 Pro"],
  },
  {
    slug: "microsservicos-fabrica",
    name: "Microsserviços da Fábrica de Software",
    year: "2026",
    kind: { pt: "Projeto em equipe", en: "Team project" },
    tagline: {
      pt: "Migração de um monólito para microsserviços com gateway, service discovery e um banco por serviço.",
      en: "Migration from a monolith to microservices with a gateway, service discovery and one database per service.",
    },
    stack: ["Java 21", "Spring Boot", "Spring Cloud", "PostgreSQL", "JWT"],
  },
  {
    slug: "cms-headless-java",
    name: "CMS headless em Java",
    year: "2026",
    kind: { pt: "Projeto acadêmico", en: "Academic project" },
    tagline: {
      pt: "API REST de conteúdo acadêmico em Java puro, com o servidor HTTP do próprio JDK e PostgreSQL.",
      en: "Academic content REST API in plain Java, using the JDK's own HTTP server and PostgreSQL.",
    },
    stack: ["Java 21", "PostgreSQL", "Maven"],
    links: { code: "https://github.com/RafaTheMonk/cms-headless" },
  },
  {
    slug: "pos-vendas-android",
    name: "Pós-vendas Android",
    year: "2026",
    kind: { pt: "Projeto acadêmico", en: "Academic project" },
    tagline: {
      pt: "App Android para o pós-venda de uma concessionária de seminovos, com clientes, veículos, ocorrências e garantia.",
      en: "Android app for a used-car dealer's after-sales, with customers, vehicles, issues and warranty.",
    },
    stack: ["Java", "Android", "SQLite"],
    links: { code: "https://github.com/RafaTheMonk/app-pos-vendas-android" },
  },
];

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function projectsWithPage(): Project[] {
  return projects.filter((project) => project.details);
}
