# Instruções de transferência e publicação

Este pacote contém o jogo estático **Hackeando o Sistema**. O escopo aprovado é entregar os arquivos em um ZIP para transferência. Não publicar nem hospedar o projeto no ambiente de origem.

## Destino

- Conta: `gabrielaraujo-eng`
- Repositório: `hackeando-o-sistema`
- URL de Pages esperada: `https://gabrielaraujo-eng.github.io/hackeando-o-sistema/`

## Passos para o Manus que receber o ZIP

1. Extraia o ZIP e confira se `index.html`, `css/`, `js/`, `assets/` e `README.md` estão na raiz do conteúdo.
2. Crie ou abra o repositório `gabrielaraujo-eng/hackeando-o-sistema`.
3. Envie o conteúdo da pasta do projeto para a raiz do branch `main`. Não envie a pasta compactada dentro do repositório como substituto dos arquivos.
4. No repositório, abra **Settings → Pages**. Escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`, e salve.
5. Aguarde a publicação e confirme o endereço listado em Settings → Pages. O jogo deve abrir sem build.

## Verificação antes de publicar

- Abra `index.html` diretamente no navegador.
- Abra `tests/logic.test.html` e confira que todos os casos aparecem como PASS.
- Teste progresso, recarregamento e reinício do jogo.
- Confira a visualização em tela estreita.

Não configure servidor, banco de dados, conta de usuário ou workflow de build. O projeto foi feito para hospedagem estática simples.
