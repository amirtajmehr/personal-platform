# Amir Tajmehr · personal platform

Static personal platform for **Amir Tajmehr** (MSc Computer Science, University of New Brunswick):
a professional site for recruiters and AI recruiting tools, and a separate **Music** area for songs with chords.

Built with Astro 7, TypeScript (strict), Tailwind CSS 4 and Markdown/JSON/ChordPro content. No backend, no database, no runtime AI calls.

> **Status: V1 preview (5 Dec 2026).** Items marked **"To confirm" / "Sample"** on the site are placeholders waiting for Amir's real facts. See [docs/PROJECT.md](docs/PROJECT.md).

## Quick start

```bash
# Node 22+ and pnpm 10 (corepack enable, or npm i -g pnpm)
pnpm install
pnpm dev          # http://localhost:4321
pnpm verify       # type check, unit tests, build, Playwright + axe, link check, audit
```

First-time Playwright setup: `pnpm exec playwright install chromium` (or use an installed Chrome with `PW_CHANNEL=chrome`).

## What's in V1

| Area | Pages |
|---|---|
| Professional | `/` (bento homepage + capabilities grid), `/professional`, `/resume` + `/resume.pdf` `.docx` `.txt` |
| Projects | `/projects` (filterable by 7 categories), `/projects/[slug]` case studies |
| Knowledge | `/knowledge`, `/knowledge/[slug]` |
| Music (separate area) | `/music`, `/music/[song]` (Persian RTL lyrics, LTR chords, transpose) |
| Colophon | `/about` (how the site is built, AI workflow) |
| Machine-readable | JSON-LD on every page, `/projects.json`, `/skills.json`, `/llms.txt`, `/rss.xml`, sitemap |

## Editing content

| To change | Edit |
|---|---|
| Name, headline, contact links, target roles | `src/site.config.ts` |
| Capabilities and their evidence | `src/data/capabilities.json` |
| Experience, certifications | `src/data/experience.json`, `src/data/certifications.json` |
| A project | `src/content/projects/<slug>.md` |
| An article or lab | `src/content/knowledge/<slug>.md` |
| A song | `src/content/songs/<slug>.cho` (ChordPro, needs `x_rights`) |

Find every placeholder: `grep -rn "placeholder\|confirmed: false" src`.

## Push to GitHub (first time)

This repo was built locally and has no remote yet.

```bash
# create an empty PRIVATE repo on github.com first (no README), then:
git remote add origin git@github.com:amirtajmehr/<repo-name>.git
git push -u origin main
```

## Deploy (Cloudflare Pages)

Framework preset **Astro**, build command `pnpm build`, output `dist`, env `NODE_VERSION=22`. Set `SITE_URL` to the real domain once bought. Security headers ship in `public/_headers`.

## Working with AI tools

Read **[AGENTS.md](AGENTS.md)**: roles (Claude Code builds, Codex reviews, Cursor edits, ChatGPT advises), duty prompts and the handoff ticket template.

## Docs

- [docs/PRD.md](docs/PRD.md): product requirements
- [docs/PROJECT.md](docs/PROJECT.md): status, decisions, open questions, backlog
- [docs/adr/](docs/adr/): architecture decisions

## Licence

Code: MIT (see [LICENSE](LICENSE)). Content about Amir (text in `src/content/`, `src/data/`, `src/site.config.ts`, images) is © Amir Tajmehr, all rights reserved. Started from [astro-starter-portfolio](https://github.com/BracoZS/astro-starter-portfolio) by BracoZS (MIT).
Content (text, photos, recordings, arrangements in `src/content`, `src/data`, `public`): © Amir Tajmehr, all rights reserved. Poems by Hafez are public domain.
