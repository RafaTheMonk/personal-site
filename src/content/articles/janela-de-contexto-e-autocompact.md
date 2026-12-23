Numa manhã dessas, abri o Claude Code para preparar uma aula e, de repente, me deparei com um aviso: **"Autocompact now defaults to 400k tokens"**. Ele me oferecia três opções: aplicar a mudança para todos os modelos, só para o Opus 5.5, ou manter o limite de 1 milhão de tokens.

A primeira reação foi a de muita gente: o que é isso, isso é novo, e eu deveria aceitar? Para responder direito, é preciso voltar um passo e entender o conceito que está por trás de tudo: a **janela de contexto**.

Neste artigo eu explico, do zero:

- o que é um token e o que é a janela de contexto de um modelo de linguagem;
- por que "mais contexto" não significa automaticamente "respostas melhores" (com base em pesquisa acadêmica);
- o que é o autocompact do Claude Code e o que mudou agora;
- quando faz sentido aceitar o padrão de 400k e quando vale manter 1M.

Spoiler: para a maioria das pessoas o padrão de 400k está bom, e o 1M ainda compensa em refatoração grande e em investigação longa. Mas a resposta depende de como você trabalha, e entender o mecanismo vale mais do que decorar a configuração.

## O cerne: token e janela de contexto

Um modelo de linguagem não lê palavras: ele lê **tokens**, pedaços de texto que podem ser uma palavra inteira, parte dela ou um sinal de pontuação. Em média, um token corresponde a cerca de três quartos de uma palavra em inglês, e em português costuma render um pouco menos.

A **janela de contexto** é tudo o que o modelo consegue "enxergar" ao gerar uma resposta. A documentação da Anthropic a define como todo o texto que o modelo pode consultar ao responder, incluindo a própria resposta, e a compara à memória de trabalho do modelo, separada do que ele aprendeu no treinamento.

O detalhe que muita gente não percebe: **o modelo não tem memória entre mensagens**. A cada nova mensagem, todo o histórico da conversa é reenviado. Segundo a documentação, em cada turno a entrada é o histórico completo mais a mensagem nova, e a resposta gerada vira parte da entrada do turno seguinte. Por isso o contexto só cresce.

Num agente de programação como o Claude Code, entram na janela:

- o prompt de sistema e as instruções do projeto (como o CLAUDE.md);
- cada mensagem sua e cada resposta do modelo;
- o conteúdo de cada arquivo lido, cada saída de comando no terminal, cada resultado de ferramenta;
- as definições das ferramentas disponíveis (incluindo servidores MCP);
- o raciocínio do modelo (thinking), em vários modelos atuais.

Na prática, uma sessão de 2 horas refatorando um projeto Java pode acumular centenas de milhares de tokens só com arquivos lidos e logs de build.

**Quanto cabe?** Hoje, na API da Anthropic, os modelos atuais (como Opus 5.5, Sonnet 5.5 e Haiku 5.5) têm janela padrão de 1 milhão de tokens, e o Opus e o Sonnet já chegam a esse tamanho desde a versão 4.6. Os modelos mais antigos ficam em 200 mil. No Claude Code, o Opus 4.6 e o Sonnet 4.6 só usam 1 milhão pela variante \[1m\]. Para comparação: em maio de 2023, a empresa anunciava com entusiasmo a expansão de 9 mil para 100 mil tokens. De 9 mil para 1 milhão, a janela cresceu mais de 100 vezes em pouco mais de três anos.

## Por que contexto maior não é sempre melhor

Se a janela tem 1 milhão de tokens, por que não usar tudo? Porque há três custos escondidos: qualidade, dinheiro e tempo.

### 1. Qualidade: o modelo não presta atenção igual em tudo

Em 2023, pesquisadores de Stanford, UC Berkeley e Samaya AI publicaram **"Lost in the Middle"** (Liu et al., publicado na revista TACL em 2024). Eles testaram modelos em tarefas de perguntas e respostas sobre vários documentos e descobriram uma curva em formato de U: o desempenho é melhor quando a informação relevante está no **começo** ou no **fim** do contexto, e cai bastante quando ela está no **meio**. Além disso, o desempenho piorava conforme o contexto ficava mais longo, mesmo em modelos feitos para contextos longos.

Em julho de 2025, a empresa Chroma publicou o relatório técnico **"Context Rot"**, testando 18 modelos de ponta, entre eles GPT-4.1, Claude 4, Gemini 2.5 e Qwen3. A conclusão: os modelos não usam o contexto de forma uniforme, e ficam cada vez menos confiáveis conforme a entrada cresce, mesmo em tarefas simples. O relatório também mostrou que testes populares como o "agulha no palheiro" (achar uma frase escondida num texto longo) medem só uma habilidade estreita, e por isso notas perfeitas neles não garantem bom desempenho em tarefas reais. Um estudo da LMU Munique com a Adobe Research (benchmark NoLiMa) chegou a resultados parecidos.

A própria Anthropic incorporou o termo: a documentação oficial diz que mais contexto não é automaticamente melhor e que precisão e recuperação de informação caem conforme o número de tokens cresce. No artigo de engenharia sobre _context engineering_, a empresa explica a raiz do problema: a arquitetura Transformer relaciona cada token com todos os outros, e com _n_ tokens isso dá _n²_ relações. Quanto maior o contexto, mais "esticada" fica a atenção do modelo. Por isso a Anthropic fala em um **orçamento de atenção** finito, com retornos decrescentes.

### 2. Dinheiro e limites de uso

Como todo o histórico é reenviado a cada mensagem, uma sessão com 800 mil tokens manda algo próximo de 800 mil tokens de entrada **por mensagem**. O cache de prompt barateia bastante esses tokens repetidos, mas eles não somem. Como lembra a documentação, o cache muda quanto você paga por eles, não o espaço que ocupam na janela, e mesmo com desconto eles continuam custando alguma coisa a cada mensagem.

Para quem está num plano por assinatura com limite de uso (Pro, Max ou Ultra), isso significa bater no limite muito mais rápido em sessões longas.

### 3. Tempo

Mais tokens de entrada significam mais processamento antes da primeira palavra da resposta. O cache de prompt reduz bastante esse tempo, porque o trecho repetido não é processado do zero, mas não elimina o efeito. Em sessões gigantes, a latência ainda aumenta de forma perceptível.

**Resumindo:** a janela de 1M é uma capacidade, não uma meta. É como RAM: ter 64 GB não significa que seu programa deva usar tudo.

## O que é o autocompact, e o que mudou agora

**Compactar** é substituir o histórico da conversa por um resumo estruturado. Em vez de carregar 400 mil tokens de conversa, o Claude Code passa a carregar o resumo mais o essencial, e a sessão continua sem você perder o fio da meada.

**O autocompact não é novo.** A compactação automática existe há bastante tempo no Claude Code: quando a conversa se aproximava do limite da janela, ela rodava sozinha para a sessão não travar. O que é novo é **o ponto em que ela dispara**.

Na versão 2.1.334, lançada no dia 1 de dezembro de 2026, o padrão mudou nos modelos com janela nativa de 1M (Opus 4.7 em diante, Sonnet 5 em diante, Haiku 5.5 e os modelos Fable). Eles passaram a usar um limite chamado auto, que a Anthropic diz ajustar por modelo buscando o melhor equilíbrio entre custo e desempenho, e que hoje vale 400k. Antes, a compactação rodava perto de 967 mil tokens; agora, roda perto de 367 mil. A diferença de uns 33 mil tokens é a mesma nos dois casos, porque a compactação dispara um pouco antes do limite configurado. A justificativa oficial é direta: compactando antes, as requisições seguintes ficam menores e sessões longas gastam menos tokens. Lydia Hallie, da Anthropic, anunciou a mudança dizendo que ela deve ajudar no uso de quem faz sessões longas. Segundo o changelog, a mudança está sendo liberada aos poucos, então nem todo mundo viu o aviso ao mesmo tempo.

### O que sobrevive a uma compactação

Segundo a documentação do Claude Code, depois de compactar:

- o prompt de sistema, o CLAUDE.md da raiz do projeto e a memória automática são recarregados do disco;
- o plano escrito no _plan mode_ é recarregado;
- até 5 arquivos lidos ou editados recentemente são relidos (arquivos acima de 5 mil tokens voltam só como referência ao caminho);
- skills usadas na sessão voltam, com limite de tamanho;
- **todo o resto vira resumo**: a conversa, as saídas de comandos, o raciocínio intermediário.

É aí que mora o risco: um detalhe que você explicou na conversa (e não está em nenhum arquivo) pode ser resumido de um jeito que perde nuances.

### As três opções do aviso

- **Apply (all models):** todos os modelos de 1M passam para auto (400k), e os tamanhos salvos antes são descartados.
- **Apply (só o modelo atual):** só o modelo atual vai para auto; os demais mantêm o que tinham ou ficam fixos em 1M.
- **Keep 1M:** seus tamanhos salvos ficam, e os modelos que estavam em auto ganham 1M salvo.

Se você fechar o aviso sem escolher, nada é salvo, e os modelos em auto passam a compactar perto de 400k. A decisão é reversível a qualquer momento com `/autocompact 1M` ou `/autocompact auto`.

O 400k também não é um teto absoluto. Segundo a documentação, quando o prompt de sistema, as ferramentas e os arquivos de instrução passam de uns 180 mil tokens, o limite sobe para aquela conversa. Uma conversa retomada que já tinha passado de 400 mil fica em 1M até compactar. E tarefas agendadas no app Desktop ou na nuvem, ambientes self-hosted e versões anteriores à 2.1.334 continuam em 1M.

A mudança não foi unânime: menos de um dia depois, um usuário abriu uma issue no repositório oficial do Claude Code pedindo que o padrão voltasse a ser a janela inteira e que a Anthropic publicasse a avaliação que embasou os 400k. Vale acompanhar.

## Existe um interesse comercial por trás disso?

Sim, e ele não está escondido. A própria Anthropic diz que o objetivo é reduzir o custo de sessões longas. O que vale perguntar é **para quem** esse custo cai, e se a qualidade paga a conta.

### Quem ganha com a mudança

Depende de como você paga:

- **Na assinatura (Pro, Max, Ultra, Team):** você paga um valor fixo, e quem arca com o custo de processar seus tokens é a Anthropic. Sessões que reenviam 900 mil tokens a cada mensagem são caras de servir. Compactar antes reduz o gasto de computação da empresa **e** faz sua cota render mais. Aqui os interesses estão, em boa parte, alinhados.
- **Na API (pago por token):** em sessões longas, compactar antes tende a significar que você compra **menos** tokens, mesmo pagando pela chamada que gera o resumo. Nesse cenário, a mudança reduz a receita da empresa. Isso enfraquece a tese de que o objetivo seria simplesmente cobrar mais.

### O contexto: computação é um recurso disputado

A capacidade de computação tem sido um gargalo declarado. Em maio de 2026, a Anthropic dobrou os limites de 5 horas do Claude Code e atribuiu isso a um novo acordo de computação com a SpaceX. Meses depois, quando terminou um aumento temporário dos limites semanais, análises apontaram que, na prática, usuários intensivos ficaram com menos capacidade do que tinham no verão. E em outubro de 2026 o Claude Code passou a compactar sessões paradas antes de o cache expirar, também com o argumento de economizar uso.

Ou seja, o padrão de 400k faz parte de uma série de ajustes para fazer a mesma infraestrutura atender mais gente. Isso é gestão de capacidade, uma decisão comercial legítima, e não um segredo.

### As críticas que fazem sentido

A issue aberta no repositório oficial levanta pontos concretos:

- **Falta de evidência:** a Anthropic não publicou dados comparando sucesso de tarefas em 400k e em 1M, nem o custo líquido depois de resumir, reler arquivos e refazer trabalho perdido.
- **Padrão vs. opção:** quem pede a janela inteira argumenta que economizar deveria ser escolha do usuário, e não o padrão.
- **Opção de saída frágil:** o `/autocompact 1m` vale por versão de modelo, então o 400k pode voltar a cada modelo novo. A própria documentação confirma isso, já que o tamanho fica salvo para aquela versão e uma versão lançada depois começa sem valor salvo.
- **Comunicação fraca:** parte dos usuários só viu um aviso de uma linha.

No momento em que escrevo, a issue não tinha resposta da equipe da Anthropic.

### Minha leitura

As duas coisas podem ser verdade ao mesmo tempo. O argumento de qualidade é real e independente da Anthropic: "Lost in the Middle" e "Context Rot" vieram da academia e de outra empresa. E o argumento de custo também é real, e favorece a Anthropic.

O problema não é haver interesse comercial, mas a decisão ter sido tomada sem os dados que permitiriam ao usuário avaliar a troca. Na dúvida, faça o que um bom engenheiro faria: meça. Compare sessões parecidas nas duas configurações e veja se o modelo "esquece" coisas importantes depois da compactação.

## Quando usar 400k e quando manter 1M

Para a maioria das pessoas, o padrão de 400k é uma boa escolha. Ele economiza cota, tende a manter o modelo mais focado e ainda deixa muito espaço para trabalhar. Vale lembrar que isso é recomendação prática, não resultado medido, já que a Anthropic não publicou a comparação entre os dois limites. O 1M compensa em casos específicos, em que perder detalhe custa mais do que gastar tokens.

**Fique no 400k, o padrão**

- **Plano com limite de uso (Pro, Max, Ultra) e sessões longas:** cada mensagem reenvia menos tokens, e a cota dura mais.
- **Tarefas do dia a dia, como feature, bug pontual, testes e documentação:** 400k já é muito espaço, e contexto enxuto reduz o _context rot_.

**Considere 1M**

- **Refatoração grande, com muitos arquivos que dependem uns dos outros:** o modelo precisa enxergar muita coisa ao mesmo tempo.
- **Investigação de bug com logs extensos e pistas espalhadas:** um resumo pode apagar a pista que importava.
- **Análise de um documento ou de uma base de código inteira de uma vez:** o conteúdo precisa caber inteiro.

**Avalie caso a caso**

- **Uso via API paga por token, onde custo não é problema:** sem cota, o ganho do 400k é só de foco e latência.

### Boas práticas que valem mais do que o número

Independentemente do limite escolhido, alguns hábitos fazem mais diferença:

1. **Use `/clear` ao trocar de assunto.** A própria documentação recomenda: conversa antiga atrapalha os arquivos que você vai precisar e custa tokens em toda mensagem.
2. **Compacte você mesmo, com foco.** Rodar `/compact foco na correção do bug de autenticação` antes de começar uma etapa nova faz o resumo guardar o que **você** considera importante, e não o que o processo automático adivinha.
3. **Guarde decisões em arquivos, não só na conversa.** O CLAUDE.md e o plano do _plan mode_ sobrevivem à compactação. Regra de negócio importante explicada só no chat pode virar uma linha de resumo.
4. **Delegue leituras grandes a subagentes.** Eles leem os arquivos na janela deles e devolvem só um resumo para a sua.
5. **Meça antes de opinar.** O comando `/context` mostra quanto da janela está ocupado e com o quê. Rodar `/autocompact` sem valor mostra o limite atual.

### Os comandos em uma linha

- `/autocompact auto`: volta ao padrão ajustado pela Anthropic (hoje, 400k nos modelos de 1M);
- `/autocompact 1M`: usa a janela inteira no modelo atual;
- `/autocompact 600k`: qualquer valor a partir de 100k;
- `claude --autocompact 1M`: só para esta execução, sem salvar;
- `/compact <instruções>`: compacta agora, guiando o resumo;
- `/clear`: zera a conversa.

## Não é só a Anthropic: o problema é do setor

A compactação virou uma peça padrão de qualquer agente que roda por muito tempo. As grandes empresas de IA atacam o mesmo problema, com estratégias diferentes:

- **Anthropic (API):** além do Claude Code, a API oferece compactação no servidor, que a documentação aponta como a estratégia principal para conversas longas e fluxos com agentes. Há também a _edição de contexto_, que limpa resultados antigos de ferramentas e blocos de raciocínio.
- **OpenAI:** a Responses API tem compactação no servidor, disparada quando o contexto passa de um limite configurado (`compact_threshold`), e um endpoint separado (`/responses/compact`) para compactar manualmente. A documentação descreve a compactação como uma forma de equilibrar qualidade, custo e latência em conversas longas. Agentes de código como o Codex usam esse mecanismo.
- **Google:** a documentação de contexto longo do Gemini aposta mais em **cache de contexto**. É outro mecanismo, que barateia entradas repetidas mas não libera espaço na janela. O conselho de fundo, porém, é o mesmo: se você não precisa passar certos tokens para o modelo, o melhor é não passá-los.

### De prompt engineering para context engineering

Tudo isso aponta para uma mudança de mentalidade. Em 2025, a Anthropic passou a falar em **engenharia de contexto** como a evolução natural da engenharia de prompt. A ideia: o desafio deixou de ser só escrever o prompt certo e passou a ser decidir, a cada passo, quais informações entram na janela limitada do modelo. O objetivo é encontrar o menor conjunto de tokens com o máximo de sinal.

Um exemplo concreto: o Claude Code não carrega o repositório inteiro no contexto. Ele usa ferramentas para buscar os arquivos na hora em que precisa deles. É a mesma lógica de um bom desenvolvedor, que não decora o código todo, mas sabe onde procurar.

Vista assim, a mudança para 400k é uma tentativa de aplicar engenharia de contexto como padrão, deixando a janela inteira disponível para quando ela realmente for necessária. Se 400k é o ponto certo, só os dados vão dizer, e esses a Anthropic ainda não publicou.

## Conclusão

Como na RAM, ter muita janela é ótimo, mas usar tudo sem necessidade deixa a sessão lenta e cara. A pesquisa acadêmica e as próprias empresas de IA concordam que contexto demais degrada a qualidade. Só que compactar também tem preço, porque todo resumo perde detalhe. O 400k é a aposta da Anthropic de que, na maioria das sessões, o primeiro problema pesa mais que o segundo. Pode ser uma boa aposta, mas por enquanto é uma aposta, e ela também reduz o custo de servir sessões longas.

Por enquanto, **aceitei o padrão de 400k, mas ainda estou testando** o contexto reduzido no meu dia a dia. Ainda não tenho uma conclusão sobre o impacto real na qualidade: estou observando se o modelo perde detalhes importantes depois de compactar e ajusto quando a tarefa pede. Pretendo voltar aqui para contar o que observei. Mais importante do que o número, porém, é o hábito: limpar o contexto entre tarefas, compactar com intenção e guardar o que importa em arquivos, não só na conversa.

## Referências

**Documentação oficial**

- Anthropic. [Context windows](https://platform.claude.com/docs/en/build-with-claude/context-windows). Claude Platform Docs.
- Anthropic. [Model configuration: Context window and auto-compaction](https://code.claude.com/docs/en/model-config). Claude Code Docs.
- Anthropic. [Explore the context window](https://code.claude.com/docs/en/context-window). Claude Code Docs.
- Anthropic. [Effective context engineering for AI agents](https://www.anthropic.com/engineering/effective-context-engineering-for-ai-agents). Engineering at Anthropic, 2025.
- Anthropic. [Introducing 100K Context Windows](https://www.anthropic.com/news/100k-context-windows). 2023.
- OpenAI. [Compaction](https://developers.openai.com/api/docs/guides/compaction). OpenAI API Docs.
- Google. [Long context](https://ai.google.dev/gemini-api/docs/long-context). Gemini API Docs.

**Pesquisa**

- Liu, N. F. et al. [Lost in the Middle: How Language Models Use Long Contexts](https://aclanthology.org/2024.tacl-1.9/). _Transactions of the Association for Computational Linguistics_, v. 12, p. 157-173, 2024. [arXiv:2307.03172](https://arxiv.org/abs/2307.03172).
- Hong, K.; Troynikov, A.; Huber, J. [Context Rot: How Increasing Input Tokens Impacts LLM Performance](https://research.trychroma.com/context-rot). Chroma Technical Report, jul. 2025.
- Modarressi, A. et al. [NoLiMa: Long-Context Evaluation Beyond Literal Matching](https://proceedings.mlr.press/v267/modarressi25a.html). _Proceedings of the 42nd International Conference on Machine Learning (ICML)_, PMLR v. 267, p. 44554-44570, 2025.

**Anúncio e discussão da mudança**

- Lydia Hallie (Anthropic). [Anúncio do autocompact em 400k](https://x.com/lydiahallie/status/2127937350835806672). X, dez. 2026.
- [Issue #113413: auto-compact default cut from ~1M to ~400K](https://github.com/anthropics/claude-code/issues/113413). GitHub, anthropics/claude-code.
- Anthropic. [Changelog do Claude Code](https://code.claude.com/docs/en/changelog), versão 2.1.334. 1 dez. 2026.

**Contexto de capacidade e limites**

- Anthropic. [Higher usage limits for Claude and a compute deal with SpaceX](https://www.anthropic.com/news/higher-limits-spacex). 6 maio 2026.
- Android Headlines. [Anthropic's Claude Code Usage Cap Update Actually Hides a Quiet Downgrade](https://www.androidheadlines.com/2026/08/anthropic-claude-code-weekly-limits-update.html). Ago. 2026.
- Sébastien Dubois. [Claude Code idle compaction: cheaper to resume, but from a summary](https://www.dsebastien.net/2026-10-16-claude-code-idle-compaction-cheaper-to-resume-but-from-a-summary/). Out. 2026.
