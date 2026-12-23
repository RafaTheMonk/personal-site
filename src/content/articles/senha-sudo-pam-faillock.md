## Por que o sudo diz que sua senha está errada, mesmo estando certa

Se você usa Linux há um tempo, provavelmente já passou por essa cena, digita o comando com sudo, escreve a senha com toda a certeza de que está correta, e o terminal responde com um seco "sentry: incorrect password". Você tenta de novo, confere letra por letra em um editor de texto, troca de terminal, verifica o layout do teclado, e nada muda. A única saída parece ser reiniciar a máquina.

Isso acontecia comigo frequentemente, depois de pesquisar, descobri que é um problema bem mais comum do que parece, existe até uma thread no r/archlinux com dezenas de respostas sobre o mesmo caso. Vale entender o que realmente acontece por trás disso, porque a explicação não tem nada a ver com a senha em si.

## O verdadeiro culpado é o pam\_faillock

O sistema de autenticação do Linux não trabalha com senha certa ou errada de forma isolada, ele passa por uma pilha de módulos chamada PAM, o Pluggable Authentication Modules. Um desses módulos, o `pam_faillock`, existe justamente para dificultar ataques de força bruta, depois de um número definido de tentativas falhas dentro de uma janela de tempo, ele bloqueia o usuário por um período determinado.

Em distribuições como o Arch, esse comportamento vem habilitado por padrão desde 2020, através do pacote pambase. A configuração típica permite três tentativas falhas dentro de quinze minutos antes de aplicar um bloqueio de dez minutos. O problema é que, quando o bloqueio está ativo, o sistema mostra exatamente a mesma mensagem de senha incorreta, não existe um aviso diferenciado dizendo "você está bloqueado". Isso faz a pessoa acreditar que está errando a senha, quando na verdade está simplesmente presa no bloqueio, e qualquer nova tentativa, mesmo com a senha certíssima, só reinicia a contagem.

## Por que reiniciar "resolve"

Por padrão, os registros de bloqueio do faillock ficam em `/run/faillock`, um diretório que vive na memória RAM e é recriado a cada boot. Reiniciar o computador limpa esse estado, e por isso parece resolver o problema. Só que é uma solução por acidente, não por entendimento, e o ciclo tende a se repetir.

## Como identificar e resolver de verdade

O próprio comando faillock permite consultar o estado de um usuário:

```bash
faillock --user seu_usuario
```

Se aparecer um histórico de tentativas falhas, é isso. Para destravar sem precisar reiniciar:

```bash
faillock --user seu_usuario --reset
```

Um detalhe interessante é que esse comando não exige privilégios de root para resetar o próprio usuário, o diretório `/run/faillock` pertence ao root, mas o arquivo individual de cada usuário é de propriedade dele mesmo.

## O que pode disparar os bloqueios sem perceber

Vale reforçar que o problema quase nunca é a senha estar realmente errada de forma isolada, e sim uma sequência de fatores comuns:

- Cancelar o prompt do sudo com Ctrl+C ou Ctrl+U repetidas vezes, o que conta como tentativa falha
- Scripts, atalhos ou serviços que tentam rodar comandos com sudo automaticamente em segundo plano e falham silenciosamente, indo consumindo o limite de tentativas sem o usuário perceber
- Configurações mal ajustadas em sudoers, como um `NOPASSWD` que não cobre todos os comandos esperados por um atalho

## Ajustando o comportamento para o seu contexto

Quem administra o próprio sistema pode calibrar esse comportamento no arquivo `/etc/security/faillock.conf`, ajustando parâmetros como o número de tentativas permitidas, o tempo de bloqueio e a janela de contagem. Também é possível tornar os bloqueios persistentes entre reinicializações, trocando o diretório padrão para `/var/lib/faillock`, algo recomendável se o modelo de ameaça inclui alguém com acesso físico à máquina capaz de simplesmente reiniciá-la para burlar o bloqueio.

## O ponto central

Esse tipo de situação mostra bem como segurança e usabilidade vivem em tensão constante. O `pam_faillock` cumpre exatamente a função para a qual foi projetado, dificultar ataques de força bruta, mas a mensagem de erro genérica acaba gerando confusão e horas de troubleshooting desnecessário para quem não conhece o mecanismo por trás, por isso importante entender a pilha de autenticação do PAM, e não só decorar o comando que resolve.

**Disclaimer:** Esse comportamento não é exclusivo do Arch Linux. O `pam_faillock` é um módulo do PAM presente na maioria das distribuições Linux modernas, incluindo Fedora, RHEL, openSUSE e derivadas. O que muda de uma distro para outra é se ele vem habilitado por padrão e com quais parâmetros. No Arch, por exemplo, o pambase passou a habilitá-lo por padrão a partir de 2020, mas em outras distros isso pode já vir configurado desde a instalação, vir desabilitado, ou ter limites de tentativas e tempo de bloqueio diferentes. Vale conferir o arquivo `/etc/security/faillock.conf` (ou equivalente) para saber como está configurado no seu sistema.

**Fontes:**

- <https://wiki.archlinux.org/title/Security#Lock_out_user_after_three_failed_login_attempts>
- <https://www.reddit.com/r/archlinux/comments/tty0t9/sudo_password_is_incorrect_even_tho_is_it_right/?tl=pt-br>
