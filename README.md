# Lua Helena — site público

[English version](README.en.md)

Este repositório contém as páginas e arquivos estáticos do site autoral de Lua Helena Moon Martins Cardoso. Cada superfície preserva seu próprio propósito e rotas; o repositório não é um aplicativo único.

**Site:** [www.luahelena.com.br](https://www.luahelena.com.br/) · **Autoria:** [Lua Helena](https://www.luahelena.com.br/ia/?lang=pt)

## Comece por aqui

- [Trabalho em IA e mapa de projetos — PT-BR](https://www.luahelena.com.br/ia/?lang=pt) · [English](https://www.luahelena.com.br/ia/?lang=en)
- [Atlas Moon Source × Moon Cortex](https://www.luahelena.com.br/ia/atlas.html)
- [Configuração personalizada de IA no ecossistema Moon](https://github.com/luahelenammc/Moon-Cortex/blob/main/AI_ECOSYSTEM_BOOTSTRAP.md)
- [Moon Source — PT-BR](https://www.luahelena.com.br/moonsource/?lang=pt) · [English](https://www.luahelena.com.br/moonsource/?lang=en)
- [Portable MSL](https://www.luahelena.com.br/moonsource/downloads/MOON_SOURCE_PUBLIC_PORTABLE_MSL.md) · [Fonte canônica](https://github.com/luahelenammc/Moon-Source/blob/main/portables/msl/MOON_SOURCE_LANGUAGE.md)
- [Papers e artigos](https://www.luahelena.com.br/papers/)
- [Moonverse](https://www.luahelena.com.br/moonverse/) · [Beacon](https://www.luahelena.com.br/beacon/)

## Mapa do site

```mermaid
flowchart TD
    site["LUAHELENA · fonte pública estática"]
    ia["/ia/ · trabalho e mapa de projetos"]
    source["/moonsource/ · referência pública do Moon Source"]
    papers["/papers/ · pesquisa e artigos"]
    archive["/moonverse/ e /beacon/ · escrita e corpus público"]
    site --> ia
    site --> source
    site --> papers
    site --> archive
```

## Estrutura para manutenção

- `index.html` é a porta de entrada do domínio.
- `ia/` e `moonsource/` mantêm superfícies próprias, com rotas e idiomas específicos.
- `papers/`, `moonverse/` e `beacon/` agrupam projetos editoriais e de conhecimento.
- `.github/workflows/` contém automações de manutenção. Alguns subprojetos têm seus próprios arquivos de orientação e etapas.

Para uma prévia estática local, execute na raiz do repositório:

```bash
python3 -m http.server 8000
```

Abra `http://localhost:8000/`. O site usa caminhos a partir da raiz e alguns recursos externos; a prévia local pode diferir do domínio publicado. Não há manifesto de build na raiz: consulte o README ou workflow do subprojeto antes de adotar um comando específico. Este README não altera as configurações de publicação do GitHub Pages.

## Autoria e atribuição

A autoria do site é de Lua Helena Moon Martins Cardoso. Os projetos e materiais vinculados podem ter autoria, fontes e licenças próprias; consulte a página ou o repositório canônico antes de reutilizar. Links públicos de contexto: [IA](https://www.luahelena.com.br/ia/?lang=en) · [Moon Source](https://www.luahelena.com.br/moonsource/?lang=en) · [GitHub](https://github.com/luahelenammc).
