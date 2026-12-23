Há muito tempo eu carregava uma vontade que todo desenvolvedor que empreende e faz experimentos acaba tendo, ter um servidor meu, na nuvem, rodando meus projetos sem depender da minha máquina local. Sem se preocupar com queda de energia, internet instável ou esquecer de rodar um script. Foi exatamente isso que finalmente fiz e quero compartilhar o processo aqui, do zero, inclusive os erros e as gambiarras no caminho.

Eu até gosto de configurar ambientes, mas às vezes bate aquela preguiça. A boa notícia é que o processo é tão tranquilo que qualquer um consegue. E com a ajuda de IA, ficou ainda mais simples.

## O problema que queria resolver

Tenho um projeto chamado Capitalist Bot, uma automação que monitora descontos em eletrônicos nos principais e-commerces brasileiros (Mercado Livre, Kabum, Amazon, Magazine Luiza, Americanas). O script faz scraping de preços, salva histórico no MongoDB, mantém backup local em JSON e usa a API do Gemini para analisar os descontos e ranqueá-los em cores: verde para os melhores, amarelo para intermediários e vermelho para os mais caros.

O Gemini também compara preços por épocas sazonais, tipo Black Friday, Prime Day, e analisa se aquele desconto realmente vale a pena baseado no histórico. Quando encontra algo interessante, me notifica via Discord.

O script ficava rodando na minha máquina local, o que funcionava, mas com um inconveniente claro: dependia de eu estar com o computador ligado. E aí surgiu a ideia: levantar uma VPS na nuvem, colocar o bot lá e configurar um cronjob para rodar automaticamente a cada 6 horas.

## O que é uma VPS?

VPS significa Virtual Private Server, servidor privado virtual. É um híbrido entre uma máquina 100% virtual e um host físico. Você tem recursos dedicados (RAM, CPU, armazenamento) sem precisar comprar um servidor físico. Para quem desenvolve software, é o ambiente ideal para:

- Rodar scripts e automações sem depender da sua máquina local
- Hospedar backends e APIs que Vercel/Netlify não conseguem rodar (processos contínuos, cronjobs, workers)
- Rodar cronjobs de forma confiável
- Instalar ferramentas como N8N, Metabase, Grafana e outros apps de suporte
- Ter controle total do ambiente (bancos de dados próprios, WebSockets, conexões persistentes)

Importante: Vercel e Netlify são excelentes para front-end e serverless functions, mas não rodam processos que precisam ficar ativos 24/7. Para isso, você precisa de uma VPS.

## Minha primeira experiência com VPS: Justina AI

Antes do Capitalist Bot, meu primeiro contato prático com VPS foi durante um hackathon do TJBA. Desenvolvi o Justina AI, um assistente judicial automatizado via WhatsApp focado em desjudicialização de pequenas causas na Bahia. O bot operava 24/7 usando N8N para orquestração, WAHA para integração com WhatsApp, Gemini 2.5 Pro para raciocínio jurídico e PostgreSQL para persistência.

Da ideia até o MVP funcionando na VPS levou 2 dias. Foi intenso, mas me deu uma base sólida de como VPS funciona. Depois disso, continuei usando VPS para outros workflows de automação, principalmente com N8N para clientes (barbearias e mercados que precisavam de automação de WhatsApp para agendamento e catálogo de produtos).

Para o Capitalist Bot, resolvi criar uma VPS separada, mais enxuta, focada só em rodar meus scripts pessoais de forma isolada. Um verdadeiro home lab online onde posso fazer testes e subir projetos sem interferir nas automações de produção.

## Escolhendo a VPS: Hostinger KVM

Eu uso a Hostinger. Para o servidor de experimentos que estou configurando aqui, estou usando a KVM2, que tem 4 GB de RAM, 2 núcleos de vCPU e banda altíssima. Você consegue rodar vários projetos nessa máquina por um preço muito acessível, cerca de R$ 48 por mês na cotação atual, isso se você contratar por um ano, porque se for por mês avulso se torna algo em torno de 70 a 80 reais.

## Configurando a VPS do zero

## 1. Criando a máquina

No painel da Hostinger, o processo de criação é bem direto. Escolhi:

- Localização: Brasil (São Paulo) para menor latência
- Sistema operacional: Ubuntu 24.04 LTS, a versão mais recente com suporte de longo prazo
- Chave SSH configurada para acesso seguro pelo terminal

## 2. Acessando via SSH

Após a criação, a Hostinger já me fornece o comando SSH pronto para copiar e colar.

No terminal:

```bash
ssh root@SEU_IP_DA_VPS
```

Aceite o fingerprint na primeira conexão e pronto, você está dentro da sua máquina na nuvem.

## 3. Estrutura de pastas com /opt/apps

Criei uma estrutura organizada: pasta `/opt/apps` como raiz, com uma subpasta por serviço, e orquestrar tudo com Docker Compose. Faz todo sentido quando você quer rodar múltiplos projetos no mesmo servidor.

```bash
mkdir -p /opt/apps && cd /opt/apps
```

Como já estava logado como root, não precisei do sudo.

A estrutura fica assim: `/opt/apps/capitalist-bot/`, `/opt/apps/backend/`, `/opt/apps/mongodb/` e assim por diante.

## Configurando o Git e clonando o repositório

Tentei dar `git clone` no meu repositório privado e, como esperado, tomei um Permission denied. O servidor não sabia quem eu era para o GitHub. A solução é criar uma chave SSH no servidor e cadastrá-la no GitHub.

Passo a passo rápido para a chave:

- Gerar a chave SSH no servidor: `ssh-keygen -t ed25519 -C "seu@email.com"`
- Copiar a chave pública: `cat ~/.ssh/id_ed25519.pub`
- Ir no GitHub \> Settings \> SSH Keys e adicionar a chave
- Testar: `ssh -T git@github.com`

Quando aparecer "Hi SeuUsuario!" no retorno do teste, está tudo certo. Daí é só dar o `git clone` normalmente.

## Instalando o Docker no Ubuntu

Aqui é onde a instalação exigiu um pouco mais de paciência.

O caminho correto para o Ubuntu 24.04 é instalar pelo repositório oficial do Docker:

- Adicionar a chave GPG do repositório oficial do Docker
- Adicionar o repositório do Docker ao apt
- Rodar: `apt-get update`
- Instalar: `apt-get install docker-ce docker-ce-cli containerd.io docker-compose-plugin`

Para testar se a instalação funcionou:

```bash
docker run hello-world
```

Se aparecer a mensagem "Hello from Docker!", a instalação foi um sucesso.

## Configurando o Capitalist Bot com Docker Compose

## O que é um cronjob?

Um cronjob é uma tarefa agendada no Linux. Você define um código para rodar automaticamente a cada X minutos, horas ou dias. No meu caso, quero que o script de scraping rode a cada 6 horas, todo dia, sem eu precisar fazer nada.

## Stack do Capitalist Bot

O projeto usa:

- Node.js para o script principal
- Puppeteer para scraping dos e-commerces
- Axios para requisições HTTP
- Cheerio para parsing de HTML quando não preciso de browser completo
- MongoDB para persistir histórico de preços
- Gemini API para análise e ranqueamento de descontos
- Discord Webhook para notificações

## Estrutura de arquivos criada

Criei a seguinte estrutura no repositório:

- Dockerfile: define o ambiente Node.js com Puppeteer instalado
- `docker-compose.yml`: orquestra o serviço do bot e do MongoDB
- `cronjobs/capitalist-bot`: arquivo com a definição do cronjob
- .env: variáveis de ambiente (API keys, URLs, Discord webhook)

## O arquivo de cronjob

O arquivo do cronjob define a frequência e o comando a executar. Para rodar a cada 6 horas:

```
0 */6 * * * cd /app && node index.js
```

Os asteriscos na sintaxe cron representam: minuto, hora, dia do mês, mês e dia da semana. O `*/6` significa "a cada 6 horas".

## Docker Compose

O `docker-compose.yml` orquestra dois serviços: o bot e o MongoDB.

```yaml
version: '3.8'

services:
  mongodb:
    image: mongo:7
    container_name: capitalist-mongo
    volumes:
      - mongodb_data:/data/db
    environment:
      MONGO_INITDB_ROOT_USERNAME: ${MONGO_USER}
      MONGO_INITDB_ROOT_PASSWORD: ${MONGO_PASSWORD}
    restart: unless-stopped

  capitalist-bot:
    build: .
    container_name: capitalist-bot
    depends_on:
      - mongodb
    volumes:
      - ./backups:/app/backups
    env_file:
      - .env
    restart: unless-stopped

volumes:
  mongodb_data:
```

## Debugando com IA, é assim mesmo

Ser honesto sobre essa parte é importante: nada funcionou de primeira. E tá tudo bem.

Eis os problemas que fui encontrando:

- Puppeteer precisava de dependências extras no container (chromium, fontes)
- Variáveis de ambiente do Gemini API não estavam sendo carregadas corretamente
- MongoDB demorava para subir e o bot tentava conectar antes dele estar pronto
- Paths de backup estavam quebrando porque o contexto era diferente no container

O fluxo foi sempre o mesmo: copiar o erro, colar na IA, aplicar a correção sugerida, rodar de novo. Antes das IAs, esse processo envolvia horas cavando Stack Overflow. Hoje é questão de minutos.

Uma dica prática: quando estiver debugando, faça as modificações diretamente no servidor primeiro. Quando estiver funcionando, aí sim você leva as mudanças para o repositório e faz o push.

## Editando arquivos do servidor direto no VS Code

Uma coisa que facilita muito a vida: dá para conectar o VS Code (ou o Cursor) diretamente no servidor remoto via SSH, sem precisar ficar editando tudo pela linha de comando.

- No VS Code, clique no ícone de conexão remota no canto inferior esquerdo
- Selecione "Connect to Host" \> "New SSH Host"
- Cole o mesmo comando SSH que você usa no terminal
- Abra a pasta `/opt/apps` e você estará editando os arquivos diretamente no servidor

Isso é especialmente útil quando você está debugando e precisa ajustar código, ver logs e testar rapidamente.

## Testando e confirmando que tudo funciona

Antes de deixar o cronjob rodar sozinho, é fundamental testar manualmente. Com o Docker Compose rodando, executei o job na mão:

```bash
docker compose run --rm capitalist-bot node index.js
```

O script rodou, fez scraping do Mercado Livre, Kabum e Amazon, salvou os preços no MongoDB, Gemini analisou os descontos comparando com o histórico de Black Friday do ano passado, ranqueou tudo em cores e enviou notificação no Discord com os 3 melhores descontos encontrados. Funcionou.

Agora o script roda automaticamente a cada 6 horas. Não preciso mais me lembrar de rodar nada. Mesmo que meu computador quebre, a internet caia ou falte luz aqui em casa, não faz diferença. O servidor em São Paulo vai continuar monitorando ofertas.

## Do zero até funcionando: 1 mês

Esse processo todo, desde criar a VPS até ter tudo rodando de forma estável, levou cerca de 1 mês. Não foi 1 mês dedicado full time, foram horas vagas aqui e ali, fins de semana experimentando, ajustando, quebrando e consertando.

A parte mais chata foi configurar as dependências do Puppeteer no Docker. Chromium headless precisa de várias libs de sistema e eu esquecia alguma toda vez. Mas depois que funcionou uma vez, virou template para outros projetos.

O momento "finalmente funcionou!" foi quando acordei de manhã, abri o Discord e tinha 4 notificações do bot com ofertas que ele encontrou durante a madrugada enquanto eu dormia. Foi ali que eu pensei: "valeu a pena".

## Por que vale a pena entrar nesse mundo

Eu sempre gostei de configurar ambientes, mas admito que às vezes bate preguiça. Porém, ter sua própria VPS te ensina coisas que você não aprende de nenhum outro jeito:

- Como SSH realmente funciona
- O poder do Docker para isolar ambientes
- Como automatizar tarefas com cronjobs
- Como pensar em organização de serviços numa mesma máquina
- Como debugar problemas de deploy sem interface gráfica
- Como gerenciar recursos (RAM, CPU, disco) de forma consciente

E tudo isso por cerca de R$ 48 por mês. Você consegue colocar vários projetos, scripts, backends e ferramentas num único servidor pagando um valor muito acessível.

Vercel e Netlify são excelentes para front-end e serverless, mas quando você precisa de um processo rodando 24/7, de um cronjob confiável, de controle total sobre o ambiente, VPS é o caminho.

## O que vem depois

Agora que tenho o Capitalist Bot rodando de forma estável, pretendo migrar outros scripts que ficam rodando localmente. Tenho algumas automações de análise de dados que poderiam se beneficiar de rodar na nuvem, e quero experimentar subir um Grafana para monitorar todos os apps que estão rodando nessa máquina.

Se você é desenvolvedor e ainda não tem sua própria VPS, espero que esse artigo te dê o empurrão que faltava. Com as IAs ajudando no caminho, a curva de aprendizado ficou muito mais suave. Vale muito a pena.

**Documentação Oficial:**

- Docker: <https://docs.docker.com/>
- Docker Compose: <https://docs.docker.com/compose/>
- Ubuntu Server: <https://ubuntu.com/server/docs>
- Node.js: <https://nodejs.org/docs/>
- MongoDB: <https://www.mongodb.com/docs/>
- Puppeteer: <https://pptr.dev/>
- Gemini API: <https://ai.google.dev/gemini-api/docs>

**Tutoriais e Guias:**

- Hostinger VPS: <https://www.hostinger.com.br/vps-hospedagem>
- Crontab Guru (gerador de cronjobs): <https://crontab.guru/>
- SSH Key Setup GitHub: <https://docs.github.com/pt/authentication/connecting-to-github-with-ssh>

**Ferramentas Mencionadas:**

- VS Code Remote SSH: <https://code.visualstudio.com/docs/remote/ssh>
- N8N: <https://n8n.io/>
- WAHA (WhatsApp HTTP API): <https://waha.devlike.pro/>
- Discord Webhooks: <https://discord.com/developers/docs/resources/webhook>

**Bibliotecas Node.js:**

- Puppeteer: <https://www.npmjs.com/package/puppeteer>
- Cheerio: <https://www.npmjs.com/package/cheerio>
- Axios: <https://www.npmjs.com/package/axios>
- Discord.js Webhooks: <https://www.npmjs.com/package/discord.js>

---

## Agradecimentos

- **Linux Tips** pela didática excepcional sobre Docker e containers que me deu a base para trabalhar com VPS de forma profissional
- **Google Gemini** pela cota estudantil que permite experimentar com LLMs em projetos de pesquisa e automação
- **Comunidade open source** pelos projetos incríveis que tornam tudo isso possível (Docker, Node.js, MongoDB, Puppeteer)
- **IAs generativas** (Gemini, Claude, ChatGPT) que transformaram o processo de debugging de horas cavando Stack Overflow para minutos de iteração rápida
