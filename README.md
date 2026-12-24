# Cartão virtual da AWR Som e Luzes

Cartão de visita digital em preto e branco, com palco de refletores animado e dois botões: WhatsApp e Instagram.
Feito só com HTML, CSS e JavaScript. Não precisa instalar nada.

**No ar:** https://cartao-virtual-awr.github.io/

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | A página |
| `css/estilo.css` | Cores, tamanhos e animações |
| `js/cartao.js` | Contatos, janela do WhatsApp e luzes |
| `img/logo.png` | A logo |
| `img/icone.png` | Ícone da aba e da tela inicial |

## Ver no computador

Abra o `index.html` no navegador.

## Trocar um telefone

Em `js/cartao.js`, edite a lista `gente`. `t` é o telefone que aparece e `wa` é o número que abre no WhatsApp (55 + DDD + 9 + número, tudo junto).

## Colocar no ar com o GitHub Pages

1. No repositório, abra **Settings** e depois **Pages**.
2. Em **Source**, escolha **Deploy from a branch**.
3. Escolha a branch `main`, a pasta `/ (root)` e salve.

O endereço aparece nessa mesma tela depois de alguns minutos.

## Site completo

Fica na pasta `site/` e abre em https://cartao-virtual-awr.github.io/site/

- Páginas: `index.html` (início), `pacotes.html`, `portfolio.html` (festas), `sobre.html` e `contato.html`, dentro de `site/`
- Contatos: lista `gente` em `site/js/site.js` e os números em `site/sobre.html` e `site/contato.html`
- Fotos: `site/img/`
