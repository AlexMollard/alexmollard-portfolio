# Alex Mollard — Portfolio

The source of [alexmollard.dev](https://www.alexmollard.dev), built with [Astro](https://astro.build) and Tailwind CSS.

![The home page, opening on a frame rendered by AetherCore](public/media/hobbies/portfolio/hero.webp)

## Structure

| Path | Contents |
|---|---|
| `src/content/projects/` | One Markdown file per project |
| `src/content.config.ts` | The fields a project file can have |
| `src/pages/index.astro` | The home page |
| `src/pages/projects/[id].astro` | The page for each project |
| `src/components/FrameBreakdown.astro` | The rendering pass slider at the top of the home page |
| `public/media/frame/` | The passes it shows, captured from AetherCore's render targets |
| `scripts/cv.html` | The source of `public/alex-mollard-cv.pdf` |

## Adding a project

Add a file to `src/content/projects/`. It gets its own page and a row in the list of all projects. For a shipped game, set `category: Professional` and use `part` to say in one line what you worked on. Set `build_mode: Agent-directed` when coding agents did much of the work.

The larger projects and the row of engines on the home page are written in `src/pages/index.astro`.

## Commands

Requires Node.js 22.22.0 or newer (Astro 7). All commands are run from the root of the project:

| Command           | Action                                     |
| :---------------- | :----------------------------------------- |
| `npm install`     | Install dependencies                       |
| `npm run dev`     | Start local dev server at `localhost:4321` |
| `npm run build`   | Build production site to `./dist/`         |
| `npm run preview` | Preview production build locally           |
| `node scripts/test-optimize-images.mjs` | Check image conversion and animation preservation |

## Deploy To Deno Deploy

This repo is configured for Deno Deploy automatic Git integration (no GitHub Actions required).

### One-Time Deno Setup

1. Push this repository to GitHub.
2. In [Deno Deploy](https://dash.deno.com/), create or open the project linked to this repository.
3. Enable automatic deploys from your chosen branch (currently `master`).
4. Set `alexmollard.dev` as the production domain in the Deno Deploy project settings.

### Custom Domain

Point your DNS at Deno Deploy instead of GitHub Pages or Google Sites. The exact target records are shown inside the Deno Deploy project once you attach `alexmollard.dev` as the custom domain there.

General cutover process:

1. Remove the old Google Sites DNS records for `alexmollard.dev` and `www`.
2. Add the DNS records Deno Deploy gives you for the apex domain and `www`.
3. In Deno Deploy, attach `alexmollard.dev` to the project and wait for verification.
4. Enable HTTPS once the certificate is issued.

You can verify DNS propagation with:

```powershell
nslookup alexmollard.dev
nslookup www.alexmollard.dev
```

## CV

Edit `scripts/cv.html`, print it to `public/alex-mollard-cv.pdf` as A4 and check that it still fits on one page.
