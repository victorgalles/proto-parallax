# victorgalles.com

Site em Astro. Sem template, sem Tailwind: cada página tem o próprio CSS dentro do arquivo.

## Rodar no computador

```bash
npm install      # só na primeira vez
npm run dev      # abre em http://localhost:4321
```

## Publicar

```bash
git add .
git commit -m "o que mudou"
git push origin main
```

A Vercel publica sozinha depois do push.

---

## Onde fica cada coisa

| Quero mudar…                         | Arquivo                                   |
| ------------------------------------ | ----------------------------------------- |
| Um projeto (home + página dele)      | `src/content/projects/<nome>.md`          |
| Fotos da galeria do fim da home      | `src/data/gallery.ts` + `public/fotos/`   |
| E-mail, Instagram, menu do topo      | `src/config.ts`                           |
| Texto do About                       | `src/pages/about.astro`                   |
| CV                                   | `src/pages/cv.astro`                      |
| Contato                              | `src/pages/contact.astro`                 |

## Adicionar um projeto novo

1. Crie um arquivo em `src/content/projects/`, por exemplo `meu-projeto.md`.
   **O nome do arquivo vira o endereço:** `victorgalles.com/projects/meu-projeto`
2. Copie este modelo:

```md
---
title: "Meu Projeto"
date: 2026
order: 1                      # posição na home (1 = primeiro)
youtubeID: "XXXXXXXXXXX"      # o código depois de watch?v= no link do YouTube
description: "Texto curto que aparece na home."
tags: ["TouchDesigner", "Arduino", "Installation"]

# --- tudo abaixo é opcional ---
credits:
  - { role: "Concept & Code", name: "Victor Galles" }
  - { role: "Sound", name: "Fulano" }
links:
  - { label: "Exhibition page", url: "https://..." }
images:                       # fotos de processo na página do projeto
  - { src: "/projects/meu-projeto/01.jpg", caption: "Setup at the gallery" }
  - { src: "/projects/meu-projeto/02.jpg" }
draft: false                  # true = esconde do site sem apagar
---

## Concept

Aqui vai o texto detalhado. Ele aparece só na página do projeto.

## Process

- listas
- **negrito**, *itálico*, [links](https://...)

![legenda](/projects/meu-projeto/03.jpg)
```

3. Coloque as imagens em `public/projects/meu-projeto/`.

Em vez de `youtubeID`, também funciona:
- `vimeoID: "123456789"`
- `videoLocal: "/videos/arquivo.mp4"` (arquivo dentro de `public/videos/`)
- `image: "/projects/meu-projeto/capa.jpg"` (só imagem, sem vídeo)

Para mudar a ordem dos projetos na home, troque o número de `order`.
