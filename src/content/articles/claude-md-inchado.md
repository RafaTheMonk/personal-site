## Escalei um projeto pela primeira vez e tive um problema com isso

## O arquivo que ajuda a IA a entender seu projeto pode estar te atrapalhando

Se você usa Claude Code (ou qualquer agente de IA com um arquivo de contexto, tipo CLAUDE.md, AGENTS.md, `.cursorrules`), provavelmente já viveu isso sem perceber.

Esse arquivo é a "memória de projeto" do agente. **Tecnicamente, ele é _prepended_ colado no início de cada turno da conversa e persiste na janela de contexto pela sessão inteira.** Ele não é carregado preguiçosamente (lazy-loaded) nem descartado quando deixa de ser útil: uma vez na sessão, fica lá até o fim. É lido por inteiro antes mesmo da IA olhar uma linha de código. É onde você documenta a arquitetura, as convenções, os comandos, os "cuidados" do projeto. Quando bem feito, é o que faz a IA acertar de primeira em vez de chutar.

O problema é que ele cresce. E cresce de um jeito traiçoeiro.

## O problema

Comecei meu CLAUDE.md enxuto. A cada feature nova do meu bot, eu adicionava "só mais um parágrafo" explicando a mecânica. Dias depois, o arquivo tinha 53 KB, cerca de 15 mil tokens.

O detalhe que muita gente não percebe: esse arquivo é um **custo fixo por sessão**. Um CLAUDE.md de 15 mil tokens custa 15 mil tokens quer você troque 2 mensagens, quer troque 200. Não importa se hoje eu só quero corrigir um typo a IA primeiro engole 15 mil tokens de mecânica de combate, fórmula de fome de pet virtual, regras de mercado de itens... coisas irrelevantes pra tarefa do momento.

Vale uma ressalva técnica honesta sobre custo: o **prompt caching** atenua o lado financeiro. Como o conteúdo do arquivo é estável entre turnos, do segundo turno em diante ele é cobrado na taxa bem mais barata de _cache-read_, não na de input cheio. Então o custo em dólar é menor do que a contagem bruta de tokens sugere.

Mas e esse é o ponto central, **cache não devolve espaço de janela.** O arquivo continua ocupando os mesmos ~15 mil tokens de contexto em toda mensagem, esteja cacheado ou não. O desconto é no preço, não no espaço.

O efeito:

- **Menos janela de contexto sobrando pro trabalho real.** O cache não muda isso.
- **Mais custo por interação.** Mitigado pelo cache, mas não zerado.
- **Sinal diluído (context rot).** Esse é o pior. A performance de um LLM degrada conforme a janela enche a IA começa a "esquecer" instruções anteriores e a errar mais. Quanto mais texto, mais difícil pra IA achar o que importa. Instrução crítica fica enterrada no meio de detalhe que só importa de vez em quando. **Ou seja: não é só uma questão de custo, é uma questão de qualidade.**

Tinha virado um manual de feature, não um guia de projeto.

## A causa raiz

O CLAUDE.md acumulava dois tipos de informação muito diferentes, sem distinção:

1. **Convenções e mapa:** como adicionar um comando, padrão de persistência, estilo de mensagem, estrutura de arquivos. Isso vale pra QUALQUER tarefa.
2. **Mecânica profunda de cada feature:** as regras detalhadas de cada sistema. Isso só importa quando você mexe NAQUELA feature.

O tipo 1 merece estar sempre no contexto. O tipo 2 não. Mas estavam juntos, e o tipo 2 (que cresce sem parar) afogava o tipo 1.

## A solução: padrão "router"

A ideia é simples e funciona pra qualquer arquivo de contexto de IA: **o** CLAUDE.md vira um índice fino, não uma enciclopédia.

- Ele mantém só o que é transversal: mapa de arquivos, convenções, como rodar, como contribuir.
- A mecânica profunda de cada feature sai pra documentos separados (`docs/feature-x.md`).
- No lugar de cada bloco gigante, fica um ponteiro de 2 linhas: "mexeu na feature X? leia `docs/feature-x.md`".

A mudança técnica é que isso transforma um custo _fixo_ num custo _sob demanda_. O índice fino é o único peso garantido em toda sessão; o documento detalhado só entra na janela quando a tarefa realmente toca aquela área a IA o lê seletivamente referenciando o caminho. No resto do tempo, o contexto fica leve. É a diferença entre **eager loading** (carregar tudo sempre) e **lazy loading** (carregar quando precisa), aplicada a documentação.

## O resultado

No meu caso:

- CLAUDE.md: de ~53 KB para ~27 KB. Queda de **49%**.
- Cerca de **7,7 mil tokens a menos** carregados e, mais importante, _liberados da janela_ em toda sessão.
- **Zero perda de informação.** Nada foi apagado, só reorganizado pra ser lido sob demanda.

E de quebra, ao reorganizar, percebi que vários itens novos nem estavam documentados. O arquivo inchado escondia as próprias lacunas.

## O que levar pra casa

Trate o arquivo de contexto da sua IA como você trata um README, não como um diário:

1. **Separe "sempre relevante" de "às vezes relevante".** O primeiro fica no arquivo principal. O segundo vira doc linkado.
2. **Se um bloco só importa quando você mexe numa feature específica, ele não pertence ao contexto global.**
3. **Revise o tamanho de tempos em tempos.** Uma referência prática que circula entre quem usa essas ferramentas é manter o arquivo abaixo de ~5 mil tokens; se passou disso de forma consistente, provavelmente tem gordura pra cortar.
4. **Menos é mais.** O objetivo do arquivo não é documentar tudo, é fazer a IA acertar rápido. O alvo é o _mínimo de contexto necessário_ para a tarefa isso maximiza performance, eficiência de token e custo ao mesmo tempo. Texto demais atrapalha os três.

Contexto é um recurso finito e caro. Gastá-lo com informação que quase nunca é usada é o equivalente a entrar numa reunião e ler o manual inteiro da empresa antes de cada pergunta.

O bom arquivo de contexto não é o mais completo. É o que coloca a informação certa, na hora certa, sem desperdiçar o resto.
