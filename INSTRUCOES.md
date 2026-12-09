# Instruções do repositório e publicação opcional

O repositório de destino existente é `Nagato09-dev/hackeando-o-sistema`. Esta entrega prepara uma branch e um pull request para `main`; não faz merge, não ativa Pages e não publica nem hospeda o jogo neste ambiente.

## Conferir o projeto

- `index.html`, `css/`, `js/`, `assets/` e `README.md` ficam na raiz do repositório.
- Abra `index.html` diretamente em um navegador moderno. Não é necessário servidor ou build.
- Abra `tests/logic.test.html` para executar os testes da lógica no navegador.
- O progresso fica no `localStorage` do dispositivo.

## GitHub Pages, se ativado posteriormente pelo proprietário

Depois de um merge aprovado, abra **Settings → Pages** no repositório. Em **Build and deployment**, escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`. O endereço esperado é `https://Nagato09-dev.github.io/hackeando-o-sistema/`.

O projeto não requer workflow de build, framework, servidor, banco de dados nem conta de usuário.
