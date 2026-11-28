# Portfólio de Yure Francisco

Página única, estática e responsiva, com tema escuro e claro (botão no menu), paleta verde-água e lima, visual de terminal e animações leves. Feita só com HTML, CSS e JavaScript, sem framework e sem backend, pronta para o GitHub Pages.

Estrutura e linguagem visual inspiradas em outro portfólio público (menu fixo, seções numeradas, rótulos `//`, ficha `.json`, tags e selos). Nenhum texto, imagem, nome, link ou dado dele foi copiado.

## Seções

| Seção | Conteúdo |
| --- | --- |
| Hero | Nome, rótulo digitado, frase de valor, dois botões, redes (GitHub, e-mail, LinkedIn) e indicador de rolagem |
| 01 Sobre | Resumo profissional, botão Baixar currículo, detalhes (atuação, formação, foco atual) e `ficha.json` em cartão de terminal |
| 02 Habilidades | "O que sei fazer": quatro grupos com ícone e descrição; tag cheia = uso no dia a dia, tag tracejada = em estudo |
| 03 Experiência | Linha do tempo com três cargos |
| 04 Certificações | Selos com link da Credly onde existe credencial |
| 05 Em estudo | Temas com barra de progresso (autoavaliação) |
| 06 Contato | E-mail, WhatsApp e LinkedIn; rodapé com redes |

A seção Projetos está oculta até haver repositórios publicados.

## Arquivos

```
index.html   conteúdo, menu e meta tags
style.css    cores, fontes, grades, cartões, tags, selos e versão para celular
script.js    menu do celular, link ativo, digitação no Hero e revelar ao rolar
assets/
  favicon.svg
  Yure_Francisco_curriculo.pdf
```

Mantenha a pasta `assets/` ao lado do `index.html`.

## Ver no computador

Abra o `index.html` no navegador. As fontes vêm do Google Fonts e precisam de internet; sem elas a página usa fontes do sistema.

## Como editar

| Quero | Onde mexer |
| --- | --- |
| Trocar um texto | `index.html`, dentro da seção correspondente |
| Adicionar um certificado | `index.html`, seção 04: copie um `<li class="badge reveal">` e troque nome, emissor, data e link |
| Mudar um percentual de estudo | `index.html`, seção 05: troque o `value` do `<progress>` e o texto com `%` |
| Colocar a foto | Salve em `assets/`, troque a `<div class="hero__avatar">` por uma `<img>` com `alt` descritivo e ajuste o tamanho no `style.css` |
| Trocar o currículo | Substitua `assets/Yure_Francisco_curriculo.pdf`, mantendo o nome |
| Mudar as cores | Blocos `:root[data-theme="dark"]` e `:root[data-theme="light"]` no topo do `style.css` |

Regra do conteúdo: o que for estudo ou laboratório fica marcado como "em estudo", separado da experiência de trabalho.

## Acessibilidade

- Um único `h1` e títulos em ordem.
- Link "Pular para o conteúdo" e foco visível em todos os controles.
- Áreas de toque de pelo menos 44 px.
- Respeita `prefers-reduced-motion`: sem digitação, sem brilhos flutuantes e sem animações de entrada.
- Tema claro e escuro: segue o aparelho na primeira visita e guarda a escolha do visitante.
- Contraste mínimo de 4,7 para 1 nos textos, nos dois temas.

## Publicar no GitHub Pages

1. Crie um repositório público, por exemplo `portfolio`.
2. Envie `index.html`, `style.css`, `script.js`, `README.md` e a pasta `assets/` para a raiz.
3. No repositório, abra Settings, depois Pages.
4. Em Source, escolha Deploy from a branch, branch `main`, pasta `/ (root)`, e salve.
5. Em um a dois minutos o endereço aparece nessa tela, no formato `https://SEU-USUARIO.github.io/portfolio/`.
6. Abra no celular e no computador e confira menu, links e o botão Baixar currículo.

## Privacidade

O site e o PDF do currículo são públicos e contêm e-mail, telefone (link de WhatsApp) e cidade. Troque o PDF por uma versão sem telefone se preferir.
