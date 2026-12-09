# Hackeando o Sistema

Jogo de investigação digital fictícia feito com HTML5, CSS3 e JavaScript puro. A campanha combina terminal simulado, códigos, pistas, lógica, memória e decodificação em dez operações encadeadas.

![Linguagem principal](https://img.shields.io/github/languages/top/Nagato09-dev/hackeando-o-sistema) ![Linguagens](https://img.shields.io/github/languages/count/Nagato09-dev/hackeando-o-sistema) ![Tamanho do código](https://img.shields.io/github/languages/code-size/Nagato09-dev/hackeando-o-sistema)

[![Banner do jogo Hackeando o Sistema, com o título em verde e uma janela de terminal](assets/banner-hackeando-o-sistema-terminal.webp)](https://nagato09-dev.github.io/hackeando-o-sistema/)

**[▶ Jogar agora](https://nagato09-dev.github.io/hackeando-o-sistema/)** · **[Ver o código no GitHub](https://github.com/Nagato09-dev/hackeando-o-sistema)**

## Objetivo

Investigar uma cadeia de incidentes por meio de desafios de raciocínio. Todos os sistemas, terminais, arquivos e dados são inventados e simulados localmente no navegador. O jogo não faz conexões de rede, não explora sistemas reais e não solicita credenciais.

## Funcionalidades

- Campanha de dez missões com dificuldade crescente, desbloqueio em sequência e recompensas de XP.
- Terminal fictício com `help`, `status`, `scan`, `decrypt`, `access` e `clear`, além de respostas para comandos não reconhecidos.
- Desafios de senha com tentativas e dicas posicionais, inspeção de arquivos simulados, sequências, lógica, memória, cifra de César, dedução e operação final em duas etapas.
- Níveis, classificações, pontuação, recordes, histórico, tempo e conquistas.
- Salvamento automático, áudio opcional sintetizado no navegador e preferências locais.
- Interface responsiva, navegação por teclado, foco visível e respeito à preferência de movimento reduzido.
- Testes de lógica acessíveis no navegador, sem instalação de dependências.

## Tecnologias

HTML5, CSS3 e JavaScript Vanilla em scripts clássicos, LocalStorage para progresso, Web Audio API para efeitos sonoros e SVG original para o favicon. A tipografia usa system-ui, Georgia e monospace do sistema, sem baixar fontes. Não há framework, pacote, compilação, servidor de jogo ou serviço remoto.

## Estrutura

```text
index.html
README.md
INSTRUCOES.md
css/
  style.css              identidade visual, layout e responsividade
  terminal.css           superfícies de terminal e desafios
  animations.css         movimentos e redução de movimento
  hacker-terminal.css    tema de terminal escuro com acentos verdes
js/
  data.js                missões, recompensas, pistas e conquistas
  storage.js             leitura e salvamento do progresso
  progression.js         XP, níveis, classificações e pontuação
  challenges.js          regras e validação dos enigmas
  terminal.js            comandos locais fictícios
  audio.js               efeitos opcionais via Web Audio
  main.js                telas, navegação, eventos e renderização
assets/
  favicon.svg
  banner-hackeando-o-sistema-terminal.webp
tests/
  logic.test.html         página de teste local
  logic.test.js           casos da lógica da campanha
```

## Executar localmente

Baixe ou extraia o projeto. Abra `index.html` diretamente em um navegador moderno. Não é necessário instalar ferramentas nem iniciar um servidor. Para conferir as regras, abra `tests/logic.test.html`.

O progresso fica no `localStorage` deste navegador e dispositivo. Limpar os dados do site ou usar a opção **Reiniciar jogo** apaga esse progresso.

## Publicar no GitHub Pages

1. Use o repositório existente `Nagato09-dev/hackeando-o-sistema`.
2. No GitHub, abra **Settings → Pages**.
3. Em **Build and deployment**, selecione **Deploy from a branch**.
4. Escolha a branch `main` e a pasta `/ (root)`, então salve.
5. Aguarde o GitHub concluir a publicação. A URL esperada é `https://Nagato09-dev.github.io/hackeando-o-sistema/`.

O projeto usa apenas caminhos relativos para os arquivos de jogo, compatíveis com a raiz do GitHub Pages e com abertura local. Não exige configuração de build. Esta alteração não ativa Pages nem publica o jogo.

## Privacidade e segurança

O terminal só interpreta comandos predefinidos e imprime respostas narrativas. Dados de campanha e preferências são armazenados no dispositivo. Não existe conta, backend, coleta de credenciais ou comunicação com sistemas externos.

## Créditos

Conceito e criação: Gabriel Lúcio de Araújo — [github.com/gabrielaraujo-eng](https://github.com/gabrielaraujo-eng).
