# Portfolio 2026 — Victoria Alves

Site estático (HTML + CSS + JS puro, sem build) com rolagem suave, revelações ao rolar, troca de cor de fundo por projeto, parallax nas aberturas e lightbox nas imagens.

## Estrutura

```
index.html            conteúdo do site (textos, projetos, contato)
css/style.css         estilos, cores e responsividade
js/main.js            animações, rolagem suave, lightbox, cópia de cores
js/vendor/lenis.min.js  biblioteca de smooth scroll (MIT, incluída localmente)
assets/img/           logos, mockups, menus e fotos
assets/favicon.svg    ícone da aba
.nojekyll             faz o GitHub Pages servir os arquivos como estão
```

## Publicar no GitHub Pages

1. Crie um repositório novo no GitHub (por exemplo `portfolio`).
2. Envie **o conteúdo desta pasta** para a raiz do repositório. Pelo navegador, use *Add file → Upload files* e arraste todos os arquivos e pastas.
3. Vá em **Settings → Pages**, em *Build and deployment* escolha *Deploy from a branch*, branch `main`, pasta `/ (root)` e salve.
4. Depois de 1 a 2 minutos o site fica em `https://SEU-USUARIO.github.io/portfolio/`.

Para usar um domínio próprio, preencha *Custom domain* na mesma página.

## Ver localmente

Abra `index.html` direto no navegador, ou rode um servidor simples na pasta:

```bash
python3 -m http.server 8000
```

e acesse `http://localhost:8000`.

## Editar

- **Textos:** estão todos em `index.html`, organizados por seção (`#about`, `#poeta`, `#dusky`, `#sunlinen`, `#migos`, `#contact`).
- **Imagens:** troque o arquivo em `assets/img/` mantendo o mesmo nome, ou altere o `src` no `index.html`. Prefira JPG de até ~1600px de largura para fotos e PNG transparente para logos.
- **Cores de fundo por projeto:** no topo de `css/style.css`, regras `body[data-theme="..."]`.
- **Paleta clicável:** cada amostra é um `<button class="swatch" data-hex="#...">`. Ao clicar, o hex é copiado.
- **Velocidade da rolagem:** em `js/main.js`, opção `duration` do Lenis.

O site respeita a preferência do sistema de "reduzir movimento": animações e rolagem suave são desativadas nesse caso.
