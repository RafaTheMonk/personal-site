## O que aprendi auditando os issues um por um, em vez de aplicar a lista inteira

Análise estática é daquelas coisas que todo mundo concorda que deveria estar no pipeline, e quase ninguém conversa sobre o que fazer depois que ela começa a mostrar os code smells. O painel fica lotado, e a pergunta que fica é se aquilo tudo é trabalho de verdade ou se é só ruído de um sistema burro.

Passei alguns dias respondendo essa pergunta em um projeto meu.

O resultado me surpreendeu nas duas direções.

## O cenário

O projeto é um CRM e ERP. Next.js 15, TypeScript em modo estrito, Prisma e PostgreSQL. O SonarQube Cloud roda em análise automática pelo app do GitHub, sem passo de scanner no CI. Ele aparece como check em toda pull request e mantém um painel da branch principal.

E aqui está o ponto central deste texto, essas são duas ferramentas diferentes dentro do mesmo produto.

A primeira é o Quality Gate sobre código novo. Onde ele mede métricas apenas no que a pull request acrescenta.

A segunda é a lista de achados da branch, que é o backlog acumulado sobre o repositório inteiro.

As duas se comportaram de formas opostas.

## Parte 1: sobre código novo, a ferramenta acertou nas duas vezes

## Caso 1: 4,9% de duplicação

Implementei exportação de dados em CSV. Precisava de uma consulta parecida com a da listagem, mas trazendo o cadastro inteiro. Copiei o bloco de filtros e segui.

O gate reprovou por 4,9% de duplicação em código novo, com teto de 3%.

Estava certo. Extraí a função de filtros, que as duas consultas passaram a chamar.

O ganho não é  estético, no dia em que a busca ganhar um campo novo, ele passa a valer nas duas automaticamente, quando antes, valeria em uma e ninguém notaria a outra.

## Caso 2: 8,3% de duplicação

Duas semanas depois implementei a importação, o caminho de volta. Para gravar, copiei os corpos de transação das duas ações que já escreviam membro pelo formulário.

O gate reprovou de novo, agora com 8,3%.

Esse era mais grave que o primeiro, o porquê é que duas escritas iam divergir em silêncio(E ai como você mapeia isso ?). A tela fecha o registro de cargo anterior e abre outro, preservando histórico, se a planilha um dia passasse a sobrescrever, seis meses depois o histórico teria buraco só nos meses em que alguém importou, e ninguém ligaria uma coisa à outra.

Extraí um módulo de persistência, o saldo foi 336 linhas a menos nos dois arquivos, 236 no módulo novo, e um lugar só que sabe escrever membro.

A conclusão dessa parte é direta. As duas vezes que o gate reprovou, o problema era real, era meu, era recente, e a correção melhorou o desenho. Métrica sobre código novo tem sinal alto porque quem escreveu ainda lembra do porquê.

## Parte 2: o backlog da branch principal

Animado com isso, fui olhar o painel da branch principal, foi quando encontrei 100 achados.

Em vez de aplicar a lista de cima para baixo, abri o código de cada categoria.

O que encontrei:

| Categoria | Quantos | Veredito |
| --- | --- | --- |
| Handler duplicado no CRM | 1 | real, corrigido |
| Segurança do workflow de CI | 2 de 5 | real, corrigido |
| Backtracking de regex | 1 de 2 | real, corrigido |
| Heading sem conteúdo em primitivo de UI | 2 | falso positivo |
| Literal repetido em migration gerada | 8 | sem correção possível |
| Complexidade cognitiva no seed de demonstração | 3 | custo alto, ganho zero |
| Array que "deveria ser Set" | 5 | regra sem contexto |
| Sugestão de acessibilidade | 3 | sugestão pior que o problema |
| Ternário aninhado, template aninhado, alias | resto | cosmético |

Quatro de cem.

## Por causa disso quase passou batido:

O arquivo de ações do CRM tinha duas funções idênticas byte a byte, separadas por 260 linhas. Copiei e colei ao escrever o módulo de leads e nunca voltei.

Ele estava listado como "atualize esta função para que a implementação não seja idêntica à da linha 53", enterrado entre oito reclamações sobre literal repetido num arquivo de migration que ninguém pode editar.

Esse é o custo real do ruído, não é o tempo gasto lendo item inútil, é o item bom que some no meio.

Ao corrigir, descobri que meu primeiro diagnóstico estava errado. Eu tinha concluído que a função de lead "mentia", porque falava de CNPJ e a entidade Lead não tem esse campo. Fui conferir quem chamava, a ação de converter lead em parceiro também usa aquele handler, e ela cria um parceiro, onde a unicidade do CNPJ existe e pode estourar. A mensagem estava correta ali. O ramo é morto nas outras três ações, e o problema era só a duplicação mesmo. Registrei isso em comentário na função, que era o que faltava.

## O achado onde minha primeira correção não corrigiu nada

Esse é o mais instrutivo de todos.

O Sonar apontou uma função de slug, dizendo para simplificar a expressão regular porque ela tem desempenho super linear por causa de backtracking.

O regex era `/^-+|-+$/g`, tirando hífen das duas pontas, nesse caso a correção óbvia é separar em duas substituições ancoradas. Fiz, e antes de escrever a mensagem do commit resolvi medir. Entrada de pior caso, uma letra, 200 mil hífens, outra letra.

```
/^-+|-+$/g                   24189 ms
/^-+/ e /-+$/ separados      24359 ms
```

Nenhum ganho. O motivo é que o `$` continua sendo tentado a partir de cada hífen da string, e o motor volta atrás em cada tentativa. Separar as âncoras não tira o quantificador de lugar nenhum.

O que resolve é notar o que a linha anterior faz:

```
.replace(/[^a-z0-9]+/g, "-")   // colapsa qualquer sequência num hífen só
.replace(/^-|-$/g, "")          // então aqui nunca existe "--"
```

Sem sequência possível, o `+` era inútil desde o começo. Tirando o quantificador não há o que retroceder:

```
/^-|-$/g                         0 ms
```

Vinte e quatro segundos para zero. E o que resolveu não foi a sugestão da ferramenta, foi ler as duas linhas juntas.

A função não tinha teste. Ganhou sete, incluindo o caso patológico com teto de tempo, para o próximo que mexer no regex descobrir na hora.

## Os dois achados que eu aceitaria de novo sem pensar

Cinco achados vieram do workflow de CI. Dois valeram muito:

```diff
- run: npm ci
+ run: npm ci --ignore-scripts

- npx prisma generate
+ npx --no-install prisma generate
```

O primeiro porque `npm ci` executa o script de pós instalação de qualquer dependência da árvore, que é o vetor clássico de pacote comprometido. No meu caso dá para desligar sem perder nada, porque o único script que importa é o do próprio projeto e o passo seguinte já roda a geração do Prisma explicitamente.

O segundo porque, sem a flag, se o Prisma sumisse do `node_modules` o npx buscaria a versão mais recente no registro e executaria, por fora do lockfile.

Os outros três da mesma família pediam fixar versão exata no npx, o que o lockfile já resolve.

## Onde a sugestão era pior que o problema

Três casos merecem menção, porque são padrões que vão se repetir em qualquer projeto.

Convenção de nome. O Sonar pediu para renomear uma variável de `catch`. Fui ver o que o projeto já fazia: 22 ocorrências de um padrão e uma do outro. Alinhei com a maioria do código, não com a sugestão da ferramenta. Consistência interna vale mais que regra genérica.

Acessibilidade. Três achados pediam trocar atributo role por elemento nativo. Um deles sugeria `<output>` num esqueleto de carregamento, quando `<output>` existe para resultado de cálculo. Outro sugeria `<dialog>`, que muda top layer, backdrop e comportamento de foco. Esse último é modernização legítima, mas é mudança de comportamento que exige refazer e testar o menu inteiro, não correção de lint. Coisa diferente merece fila diferente.

Falso positivo estrutural. Dois achados de "headings devem ter conteúdo" em primitivos de UI, componentes que só repassam props para um h3. O conteúdo vem de quem usa o componente. A regra analisa o arquivo isolado e não tem como enxergar isso. Vale para qualquer biblioteca de componentes no mesmo formato.

## Parte 3: o que fiz com o ruído

O problema nunca foi cada achado e sim a quantidade.

Criei um arquivo de configuração tirando o diretório de migrations da análise, que sozinho respondia por 8 achados. Duas coisas que descobri ao escrever esse arquivo, e que economizam tempo de quem for fazer o mesmo:

As regras de ignorar achado específico são propriedade de servidor. O SonarCloud ignora quando vêm por arquivo, elas precisam ser configuradas na interface. Deixei documentadas em comentário no próprio arquivo, com o motivo de cada uma, para quem for configurar não precisar redescobrir.

Declarar o diretório de fontes teria sido um tiro no pé. Minha primeira versão apontava para as pastas de aplicação e banco, o que parecia razoável. Isso tiraria o diretório de workflows da análise, e foi justamente de lá que vieram os dois melhores achados do lote. Tirei essa linha.

## O que a pesquisa diz sobre isso

Fui atrás da literatura depois, e ela descreve exatamente o que eu tinha acabado de viver.

Johnson e colegas entrevistaram 20 desenvolvedores experientes e encontraram que todos consideravam o uso de análise estática benéfico, mas apontaram os falsos positivos e a forma de apresentar os avisos como barreiras concretas de adoção. O trabalho é de 2013 e continua sendo citado hoje pelo mesmo motivo.

Marcilio e colegas mineraram 421.976 alertas do SonarQube em 246 projetos, incluindo instâncias do Eclipse, da Apache e de dois órgãos públicos brasileiros. A taxa média de resolução por projeto ficou em 13%. A conclusão dos autores é que apenas um subconjunto das regras revela falhas reais de projeto e codificação, o que infla artificialmente a dívida técnica dos sistemas.

Lenarduzzi e colegas foram na fonte da régua. Das 202 regras definidas para Java, apenas 25 apresentaram propensão a falha relativamente baixa, e as violações classificadas como "bug" pelo próprio SonarQube em geral não eram as causadoras de defeito. A recomendação do artigo é que empresas escolham com cuidado quais regras realmente precisam aplicar.

Sobre a estimativa de esforço que aparece no painel, Baldassarre e colegas pediram a 81 desenvolvedores juniores que corrigissem itens de dívida técnica em 21 projetos e compararam com o tempo estimado pela ferramenta. O tempo estimado se mostrou impreciso e, na maioria dos casos, superestimado. Trate como ordem de grandeza, não como planejamento de sprint.

E existe um contraponto útil vindo da indústria. No relato sobre a infraestrutura de análise estática do Google, a equipe define um teto explícito: checagens exibidas em code review podem ter no máximo 10% de falsos positivos efetivos, e precisam ser compreensíveis, acionáveis e fáceis de corrigir. Falso positivo efetivo, na definição deles, é qualquer alerta em que o desenvolvedor não agiu, inclusive quando o alerta estava tecnicamente certo mas não foi entendido. Quem determina a taxa percebida é o desenvolvedor, não o autor da ferramenta.

Meu backlog rodava perto de 96% de falso positivo efetivo. Nenhuma equipe sustenta confiança nesse patamar.

## É bom ficar atento que

Métrica sobre código novo tem sinal alto. As duas reprovações de gate apontaram duplicação que eu tinha acabado de criar, e as duas correções melhoraram o desenho. O contexto ainda está fresco, o custo de corrigir é baixo e o julgamento é bom.

Backlog acumulado sem escopo configurado tem sinal baixo. De 100 achados, 4 valeram. Foque em reduzir o ruído, ele pode esconder algo importante.

A ferramenta aponta o sintoma, não a causa. Aconteceu duas vezes comigo. No regex, a sugestão levava a uma correção que eu medi e não corrigia nada. Em outro achado, a reclamação era sobre uma conversão de tipo, e a causa real era o parâmetro estar tipado como desconhecido. A correção certa não era tratar objeto em tempo de execução, era estreitar o tipo para o compilador recusar antes de rodar.

Medir antes de afirmar. Se eu não tivesse medido os 24 segundos, teria escrito no commit que corrigi um problema de desempenho, e não tinha corrigido nada. Essa é a diferença entre confiar na ferramenta e verificar a ferramenta.

Ferramenta boa de qualidade não é a que aponta mais coisa. É a que você configurou para apontar o que você vai corrigir.

E você, audita os alertas da sua ferramenta ou aplica a lista?

---

## Referências

Johnson, B., Song, Y., Murphy Hill, E., Bowdidge, R. "Why don't software developers use static analysis tools to find bugs?" ICSE 2013. <https://cs.gmu.edu/~johnsonb/docs/icse2013.pdf>

Marcilio, D., Bonifácio, R., Monteiro, E., Canedo, E., Luz, W., Pinto, G. "Are Static Analysis Violations Really Fixed? A Closer Look at Realistic Usage of SonarQube." ICPC 2019. <https://dvmarcilio.github.io/papers/icpc2019.pdf>

Lenarduzzi, V., Lomio, F., Huttunen, H., Taibi, D. "Are SonarQube Rules Inducing Bugs?" SANER 2020. <https://arxiv.org/abs/1907.00376>

Baldassarre, M. T., Lenarduzzi, V., Romano, S., Saarimäki, N. "On the diffuseness of technical debt items and accuracy of remediation time when using SonarQube." Information and Software Technology, 2020.

Sadowski, C., Aftandilian, E., Eagle, A., Miller Cushon, L., Jaspan, C. "Lessons from Building Static Analysis Tools at Google." Communications of the ACM, 2018. <https://cacm.acm.org/research/lessons-from-building-static-analysis-tools-at-google/>
