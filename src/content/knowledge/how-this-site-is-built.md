---
title: How this site is built
summary: Architecture of a static personal platform where one content source feeds pages, résumé files and structured data.
kind: Architecture
tags: [Astro, Architecture, Accessibility]
published: 2026-12-05
---

This site is a static [Astro](https://astro.build) build. There is no server, no database and no AI call at runtime, so hosting is close to free and there is very little to attack.

## One source, many outputs

Profile facts live in one typed config file. Capabilities, experience, certifications, projects, articles and songs are content collections with schemas, so a missing field fails the build instead of shipping a broken page.

From that one source the build generates:

- the HTML pages people read,
- the résumé as HTML, plain text, PDF and DOCX,
- schema.org JSON-LD on every page,
- `projects.json`, `skills.json` and `llms.txt` for tools and AI assistants.

Because everything comes from the same files, the résumé can never disagree with the homepage.

## Built to grow

V1 is career-focused, but the architecture is not. Engineering knowledge, music and future public applications slot in as new content collections and areas, without redesigning what is already here.

## Quality gates

Every change runs:

1. `astro check` (TypeScript strict),
2. unit tests (Vitest),
3. a production build,
4. Playwright smoke tests on every page,
5. axe accessibility checks in light and dark themes,
6. a link check over the built site,
7. a dependency audit.

## AI-assisted, human-approved

One AI agent builds each task and a different one reviews it. The full workflow, with the duty of each tool, is in [How this site is built](/about).
