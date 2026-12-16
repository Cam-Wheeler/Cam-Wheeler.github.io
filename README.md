# cam-wheeler.github.io

My personal site, built with [Astro](https://astro.build). Every push to `main` builds it and
deploys it to GitHub Pages (`.github/workflows/pages.yml`).

## Running it locally

```sh
./preview.sh      # http://localhost:4321, reloads on save, shows drafts
npm run build     # production build into dist/
npm run check     # type-check the components
```

## Where things live

| Path | What | URL |
|---|---|---|
| `src/content/writing/` | Posts and papers | `/writing/<file name>/` |
| `src/content/series/` | Series landing pages | `/series/<file name>/` |
| `src/content/projects/` | Projects | `/projects/<file name>/` |
| `src/content/papers/` | Reading notes | `/reading/<file name>/` |
| `src/content.config.ts` | The front matter each folder accepts | |
| `src/pages/` | Home page, list pages, and one page template per folder | |
| `src/components/`, `src/layouts/` | Cards, nav, footer, page layouts | |
| `src/styles/style.css` | All the styling | |
| `public/` | Served as-is: images in `public/assets/images/` are linked as `/assets/images/...` | |

Front matter is checked on every build. A missing title or a misspelt `status` stops the build
with an error naming the file and the field.

## Writing a post

Add a Markdown file to `src/content/writing/`:

```md
---
title: "Shared memory tiling"
description: "One line for the cards and series list."
series: cuda-transformer   # optional: file name in src/content/series/
part: 2                    # required when series is set
type: blog
date: 2026-12-20
tags: [CUDA, GEMM]
published: false           # optional: draft, shows in preview only
---

Write here.
```

`status` takes `accepted` or `under-construction` (papers take `to-read`, `reading` or
`completed`). Each status has a badge colour in `style.css`, so a new one needs adding in both places.

## Interactive figures

Name the post `.mdx` instead of `.md`. You can then import a component and use it like a tag:

```mdx
import TilingDemo from '../../components/figures/TilingDemo.astro';

Each block loads one tile into shared memory:

<TilingDemo size={8} />
```

A component is HTML and CSS plus a `<script>` that runs in the browser. Astro bundles the script and
adds it only to pages that use the component. For bigger figures, `npx astro add svelte` (or
`react`) lets you write the component in that framework instead.
