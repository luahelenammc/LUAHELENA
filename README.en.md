# Lua Helena — public site

[Versão em português](README.md)

This repository contains the static pages and files for Lua Helena Moon Martins Cardoso's authorial site. Each surface keeps its own purpose and routes; the repository is not a single application.

**Site:** [www.luahelena.com.br](https://www.luahelena.com.br/) · **Author:** [Lua Helena](https://www.luahelena.com.br/ia/?lang=en)

## Start here

- [AI work and project map — English](https://www.luahelena.com.br/ia/?lang=en) · [Português](https://www.luahelena.com.br/ia/?lang=pt)
- [Moon Source × Moon Cortex atlas](https://www.luahelena.com.br/ia/atlas.html)
- [Personalized AI setup across the Moon ecosystem](https://github.com/luahelenammc/Moon-Cortex/blob/main/AI_ECOSYSTEM_BOOTSTRAP.md)
- [Moon Source — English](https://www.luahelena.com.br/moonsource/?lang=en) · [Português](https://www.luahelena.com.br/moonsource/?lang=pt)
- [Portable MSL](https://www.luahelena.com.br/moonsource/downloads/MOON_SOURCE_PUBLIC_PORTABLE_MSL.md) · [Canonical source](https://github.com/luahelenammc/Moon-Source/blob/main/portables/msl/MOON_SOURCE_LANGUAGE.md)
- [Papers and articles](https://www.luahelena.com.br/papers/)
- [Moonverse](https://www.luahelena.com.br/moonverse/) · [Beacon](https://www.luahelena.com.br/beacon/)

## Site map

```mermaid
flowchart TD
    site["LUAHELENA · public static source"]
    ia["/ia/ · professional work and project map"]
    source["/moonsource/ · public Moon Source reference"]
    papers["/papers/ · research and articles"]
    archive["/moonverse/ and /beacon/ · writing and public corpus"]
    site --> ia
    site --> source
    site --> papers
    site --> archive
```

## Maintenance

- `index.html` is the domain's entry point.
- `ia/` and `moonsource/` maintain their own surfaces, routes, and language behavior.
- `papers/`, `moonverse/`, and `beacon/` group editorial and knowledge projects.
- `.github/workflows/` contains maintenance automation. Some subprojects have their own guidance and steps.

For a local static preview, run this from the repository root:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000/`. The site uses root-relative paths and some external resources, so a local preview may differ from the published domain. There is no root build manifest; check the nearest subproject README or workflow before using a project-specific command. This README does not change GitHub Pages settings.

## Authorship and attribution

The site is authored by Lua Helena Moon Martins Cardoso. Linked projects and materials may have their own authorship, sources, and licenses; consult each page or canonical repository before reuse. Public context: [AI work](https://www.luahelena.com.br/ia/?lang=en) · [Moon Source](https://www.luahelena.com.br/moonsource/?lang=en) · [GitHub](https://github.com/luahelenammc).
