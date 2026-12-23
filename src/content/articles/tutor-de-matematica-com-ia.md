Para o conteúdo atual da minha trilha de álgebra linear, sim. Opus 5.5, Sonnet 5.5 e Haiku 5.5 corrigiram 40 de 40 itens de uma prova com erros plantados, e o Haiku custou 1/30 do Opus. Conto aqui como montei o tutor, o que a pesquisa diz e como medi.

## O tutor: um protocolo antes de um modelo

O tutor roda no Claude Code em cima de uma pasta local de arquivos Markdown. Quem manda nele não é o modelo, é um arquivo de protocolo, o CLAUDE.md, que o Claude Code lê no começo de cada sessão.

O protocolo define quatro regras:

1. **Cada assunto vira uma nota numerada**, com resumo, exemplos, as dúvidas reais que eu fiz na conversa e exercícios com gabarito escondido.
2. **Uma linha do tempo registra cada sessão**: as perguntas, o que ficou claro, os acertos e os erros.
3. **O status só sobe com evidência.** Um assunto passa de "visto" para "praticando" quando eu resolvo exercício, e para "dominado" quando resolvo sozinho e acerto.
4. **Toda conta é conferida em Python antes de ser salva**, nos exemplos e nos gabaritos.

A ideia de botar o esforço no protocolo veio da pesquisa. Em Bastani et al. (PNAS, 2025), quase mil alunos de matemática do ensino médio usaram GPT-4. Quem usou o chat livre foi melhor nos exercícios, mas tirou 17% a menos na prova feita sem IA. A versão com guardrails, que dava dicas graduais e tinha o gabarito e os erros comuns no prompt, não teve esse prejuízo.

Dois ensaios randomizados mostram o outro lado. Em Kestin et al. (Scientific Reports, 2025), 194 alunos de física em Harvard aprenderam mais, em menos tempo, com um tutor de IA estruturado do que numa aula de aprendizagem ativa. Em De Simone et al. (Banco Mundial, 2025), seis semanas de tutoria com GPT-4 na Nigéria renderam 0,31 desvio-padrão, o que os autores comparam a um ano e meio a dois de escola comum.

Os três estudos usaram GPT-4, um modelo de 2023. O que separou ganho de prejuízo foi o desenho da tutoria, não a potência do modelo. Essa foi a pista para a pergunta deste artigo.

## Para onde vão os tokens de uma sessão

No plano por assinatura eu não pago por token, pago em limite de uso. Então medi os tokens e usei o preço de API só como régua para comparar os modelos.

O Claude Code guarda cada sessão num log JSONL, com o uso de tokens de cada chamada ao modelo. Somando uma sessão de estudo, cerca de 90% dos tokens (1,1 milhão de 1,27 milhão) eram contexto relido do cache: o prompt do sistema, as instruções e a conversa até ali. O texto que o modelo escreveu foi só uns 1%.

Isso muda a conta. O Sonnet 5.5 custa metade do Opus 5.5 por token de entrada e de saída. Mas a leitura de cache custa os mesmos US$ 0,20 por milhão nos dois. Como ela domina a sessão, a economia real por turno ficou entre 35% e 45%, e não 50%. O Haiku 5.5 é outra ordem de grandeza: por volta de 1/30 do custo do Opus.

Um efeito colateral: responder mais curto quase não economiza nada, porque a saída é uma fatia mínima do total. O que pesa é o tamanho do contexto e o preço do modelo.

Nos benchmarks gerais, a distância entre eles é menor do que o preço sugere. No Artificial Analysis Intelligence Index, Opus 5.5 marca 58, Sonnet 5.5 marca 56 e Haiku 5.5 marca 43.

## O risco que importa: corrigir o aluno

Explicar multiplicação de matrizes não é difícil para nenhum modelo atual. A parte delicada de um tutor é outra: olhar a resposta do aluno, achar onde ele errou e não inventar erro onde não tem.

A pesquisa aponta exatamente esse ponto. O MathTutorBench (Macina et al., EMNLP 2025) mede separadamente a capacidade de resolver e a de ensinar. O resultado é que uma não garante a outra, e que a tutoria piora em diálogos longos. Outro estudo de 2025, "LLMs cannot spot math errors", mostra que mesmo modelos de ponta têm dificuldade para apontar o primeiro passo errado numa solução de estudante, mesmo quando recebem a solução correta.

Por isso a pergunta virou mais específica. Não era "o modelo menor sabe álgebra linear?", e sim "o modelo menor pega os meus erros?". Na trilha, isso já tinha aparecido de verdade: numa sessão eu chamei de "extremidades" os elementos espelhados pela diagonal, e o tutor precisou acertar a resposta e corrigir o conceito ao mesmo tempo.

## O harness: duas medidas, uma decisão

Para responder com dados, escrevi um harness em Python com duas partes. Uma mede o custo nas sessões reais, e a outra aplica a mesma prova de correção a cada modelo.

As duas medidas são independentes: o custo vem do uso real, e a qualidade vem de uma prova que não muda entre os modelos.

O `medir.py` lê os logs do Claude Code e separa cada sessão em turnos, um por mensagem minha. Os turnos de pesquisa na web, de git e de manutenção do próprio harness ficam fora do custo de estudo. O preço sai por modelo, contando a gravação de cache com TTL de 1 hora (2x a entrada) e a faixa do Haiku acima de 100 mil tokens de prompt (5x).

O script também confere o processo. Ele verifica se houve conta em Python antes de cada nota salva, se as notas têm as seções do protocolo e se cada entrada da linha do tempo diz qual modelo conduziu a sessão. Tudo vai para um `sessoes.json`, porque o Claude Code apaga os logs depois de 30 dias.

O `bancada.py` é a prova fixa. São 7 casos e 20 itens tirados dos exercícios da própria trilha, 9 deles com erro plantado: erro de sinal, produto elemento a elemento no lugar de linha por coluna, raiz esquecida e propriedade da transposta invertida. Os outros 11 itens estão certos, para medir falso alarme. Todos os gabaritos foram conferidos em Python.

Cada caso roda num `claude -p` isolado: sem ferramentas, sem MCP, sem salvar sessão e numa pasta vazia. Assim, o único fator que muda é o modelo. Ele devolve um JSON por item, dizendo se a resposta está certa e qual seria a certa, e o script compara com o gabarito. Cada caso roda duas vezes, porque a resposta varia de uma execução para outra.

## Resultado de base: empate no teto

Na primeira rodada, em 05/11/2026, os três modelos acertaram tudo. Cada um corrigiu os 7 casos duas vezes, num total de 40 itens com 18 erros plantados. Os custos são a preço de API:

- **Opus 5.5:** 40 de 40 itens, 18 de 18 erros pegos, nenhum falso alarme. A prova custou US$ 0,47, com 5,9 segundos por correção.
- **Sonnet 5.5:** 40 de 40 itens, 18 de 18 erros pegos, nenhum falso alarme. A prova custou US$ 0,21, com 6,2 segundos por correção.
- **Haiku 5.5:** 40 de 40 itens, 18 de 18 erros pegos, nenhum falso alarme. A prova custou US$ 0,015, com 5,4 segundos por correção.

Conferi as respostas do Haiku à mão, para ter certeza de que a nota automática não estava deixando passar coisa errada. As explicações estavam certas. Numa delas ele montou sozinho um contraexemplo para mostrar que (A·B)ᵗ não é igual a Aᵗ·Bᵗ, e eu conferi a conta.

O empate não quer dizer que os modelos são iguais. Quer dizer que a prova bateu no teto: no nível das duas primeiras notas da trilha, corrigir não separa os modelos, nem o mais barato. Também vale lembrar os limites: são só 20 itens, de álgebra linear introdutória, e a bancada roda sem ferramentas, enquanto na sessão real o tutor ainda confere as contas em Python.

## Como vou decidir

Com a bancada empatada, quem decide agora são as sessões reais. Deixei o critério escrito antes de testar, para não ajustar a régua depois de ver o resultado. O modelo mais barato vira o padrão da trilha se cumprir três condições:

1. **Bancada:** acertar pelo menos 36 de 40 itens, deixar passar no máximo um erro a mais que o Opus e dar no máximo um falso alarme.
2. **Processo:** cinco sessões reais com as checagens automáticas limpas e conta conferida em Python antes de toda nota salva.
3. **Minha avaliação:** nota média de clareza 4 ou mais, de 1 a 5, e nenhum erro de correção percebido.

Se o modelo barato falhar só na correção, a saída é híbrida: ele explica o conteúdo, e o Opus entra nas sessões em que eu mando respostas para corrigir. Se falhar na clareza, volto para o Opus.

A bancada também vai crescer com a trilha. Quando eu chegar em determinante, matriz inversa e sistemas lineares, entram casos mais difíceis, sempre com gabarito conferido em Python e valendo para todos os modelos. É aí que espero ver diferença.

A lição até aqui é simples. Antes de trocar de modelo por preço, vale medir onde o custo está de verdade e testar a tarefa específica que pode quebrar, com uma prova que não muda entre os modelos.

## Fontes

Código, casos da prova e resultados: [github.com/RafaTheMonk/trilha-de-estudos](https://github.com/RafaTheMonk/trilha-de-estudos)

- Bastani et al. (2025). [Generative AI without guardrails can harm learning: Evidence from high school mathematics](https://papers.ssrn.com/abstract=4895486). PNAS 122(26).
- Kestin et al. (2025). [AI tutoring outperforms in-class active learning](https://doi.org/10.1038/s41598-025-97652-6). Scientific Reports.
- De Simone et al. (2025). [From Chalkboards to Chatbots: Evaluating the Impact of Generative AI on Learning Outcomes in Nigeria](https://econpapers.repec.org/RePEc:wbk:wbrwps:11125). World Bank Policy Research Working Paper 11125.
- Macina et al. (2025). [MathTutorBench: A Benchmark for Measuring Open-ended Pedagogical Capabilities of LLM Tutors](https://arxiv.org/abs/2502.18940). EMNLP 2025.
- [LLMs cannot spot math errors, even when allowed to peek into the solution](https://arxiv.org/abs/2509.01395) (2025).
- [The Batch: Claude fills out its model family](https://www.deeplearning.ai/the-batch/claude-fills-out-its-model-family/), com os índices da Artificial Analysis.
- [Claude Code: configuração de modelo](https://code.claude.com/docs/en/model-config).
