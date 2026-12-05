# PROJECT: status, decisions, backlog

Last updated: 5 Dec 2026 (V1 preview built by Claude Code).

## Status

V1 is built and passes all local gates: type check, 14 unit tests, build, 42 Playwright tests (smoke, behaviour, axe light + dark on 11 pages), internal link check, dependency audit (0 vulnerabilities). Not deployed. No GitHub remote yet.

## Decisions taken in V1 (flagged for Amir)

| # | Decision | Why | Change it in |
|---|---|---|---|
| D1 | Headline "Computer Science Professional · Software, Infrastructure & Applied AI", shown with a "Draft headline" badge | Open decision; ChatGPT's proposal used as default | `src/site.config.ts` → `headline` |
| D2 | No Job Tracker case study in V1; project card reserved ("Coming later", no page) | Amir: Job Tracker comes later | `src/content/projects/job-tracker.md` |
| D3 | Music is a separate area: own nav, saffron colour mode, one quiet link from the homepage | Amir: separate professional CS from music | `src/components/Header.astro`, `BaseLayout area="music"` |
| D4 | First song: Hafez, "بیا تا گل برافشانیم" (public-domain poem) with a **sample** chord arrangement | Only cleared content; Amir's arrangement to replace it | `src/content/songs/*.cho` |
| D5 | Fonts self-hosted from npm (@fontsource-variable) instead of Astro's Google provider | Reproducible offline builds, no Google requests | `src/styles/global.css` |
| D6 | Own 40-line transposer instead of tonal | Tiny, tested, no client dependency | `src/lib/transpose.ts` |
| D7 | ChordSheetJS (GPL-2.0) at build time only | Parsing quality; never shipped to browsers | ADR 0003 |
| D8 | Résumé PDF via pdfkit, DOCX via docx (both MIT), generated as static endpoints | Text-based files from one source | `src/lib/resume-files.ts` |
| D9 | Placeholder production URL `https://amirtajmehr.pages.dev` | Domain undecided | `SITE_URL` env / `astro.config.mjs`, `public/robots.txt` |
| D10 | Starter's third-party AI skill lock file (`skills-lock.json`) removed | Not needed; unreviewed external skill | — |

## Needs Amir (placeholders on the site)

- [ ] Approve or replace the headline (D1)
- [ ] LinkedIn URL and contact email
- [ ] Portrait photo
- [ ] Location and work preferences, target roles
- [ ] Experience timeline from the CV (roles, organisations, dates, results)
- [ ] MSc years and thesis topic
- [ ] Certifications with verification links
- [ ] Real projects to replace the samples: Network labs, Security lab, LLM experiments, MSc research
- [ ] Capability keywords per area
- [ ] Review the two Knowledge articles (marked "Draft for review")
- [ ] Music: own chord arrangement or recordings; guitar bio
- [ ] Domain name; Cloudflare Pages account

## Backlog

**Next (V1 launch):** fill placeholders → connect GitHub + Cloudflare Pages (deploy previews) → domain → run Lighthouse in CI and fix anything under 95 → validate JSON-LD.
**V1.1:** metronome (Web Audio), chord diagrams (svguitar), tabs, text size; song library filters; Turkish songs.
**Later:** Job Tracker case study + demo on fake data, auto-scroll, playback sync, tuner, AI chord recognition, multilingual UI.

## Changelog

- 2026-12-05: V1 preview. Imported astro-starter-portfolio (MIT) at d8013a6, fixed 48 audit findings, built all V1 pages, tests, CI, docs.
