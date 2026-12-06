# PROJECT: status, decisions, backlog

Last updated: 5 Dec 2026 (career content from Amir applied).

## Status

V1 is built and passes all local gates: type check, 14 unit tests, build, 39 Playwright tests (smoke, behaviour, axe light + dark on 10 pages), internal link check, dependency audit (0 vulnerabilities). Not deployed. No GitHub remote yet (Amir will create a private repo).

## Decisions taken in V1 (flagged for Amir)

| # | Decision | Why | Change it in |
|---|---|---|---|
| D1 | Headline "Computer Science Professional · Software, Infrastructure & Applied AI" | Approved by Amir as a working headline | `src/site.config.ts` → `headline` |
| D2 | Job Tracker shown as a project card, no case-study page until it is sanitized | Amir: public release needs security and data sanitization | `src/content/projects/job-tracker.md` |
| D3 | Music area built but parked (not linked, noindex) | Career site first; music later on a subdomain | `FEATURES.music` in `src/site.config.ts` |
| D4 | First song: Hafez, "بیا تا گل برافشانیم" (public-domain poem) with a **sample** chord arrangement | Only cleared content; Amir's arrangement to replace it | `src/content/songs/*.cho` |
| D5 | Fonts self-hosted from npm (@fontsource-variable) instead of Astro's Google provider | Reproducible offline builds, no Google requests | `src/styles/global.css` |
| D6 | Own 40-line transposer instead of tonal | Tiny, tested, no client dependency | `src/lib/transpose.ts` |
| D7 | ChordSheetJS (GPL-2.0) at build time only | Parsing quality; never shipped to browsers | ADR 0003 |
| D8 | Résumé PDF via pdfkit, DOCX via docx (both MIT), generated as static endpoints | Text-based files from one source | `src/lib/resume-files.ts` |
| D9 | Production URL `https://personal-platform.pages.dev` (Cloudflare Pages project, live 6 Dec 2026) | Custom domain undecided | `SITE_URL` env / `astro.config.mjs`, `public/robots.txt` |
| D10 | Starter's third-party AI skill lock file (`skills-lock.json`) removed | Not needed; unreviewed external skill | — |

## Content update (5 Dec 2026, from Amir's PW-00 answers)

- Four equal sides on the homepage: Generative AI engineering, Full-stack development, Network engineering & security, IT support & systems. Each lists experience, projects and learning separately; skills labelled self-reported.
- Real experience (UNB TA; ParsOnline Network Engineer and Network Specialist; Hacettepe RA and TA), education (MSc CS UNB 2022–2024; Master's IS Hacettepe 2016–2019), CCNA, current learning, target roles.
- Projects limited to what Amir listed: Shora Center, Royal Complex lab, Job Tracker, AI Résumé Tailor, E-Train, FPL Companion, this platform. Sample projects and the chord-renderer project removed.
- Music area parked (FEATURES.music = false), planned for a subdomain. Headline approved as a working headline. Photo-free layout by default (set SITE.photo to show a portrait).

## Needs Amir

- [ ] Confirm the email can be public; GitHub URL
- [ ] IT support experience details (which roles; shown as "To confirm" today)
- [ ] One more ParsOnline role to confirm (not shown yet)
- [ ] Microsoft server credential: exact title (not shown yet); CCNA date and verification link
- [ ] Shora Center architecture, responsibilities, results; E-Train stack and status; FPL status
- [ ] Repo URLs and screenshots for projects
- [ ] Thesis / research topics (optional)
- [ ] Location to show (not shown today); optional portrait
- [ ] Role-specific résumés (network, IT support, software): the site has one general résumé
- [ ] Review the "How this site is built" article
- [ ] Domain (amirtajmehr.com is a candidate; check price and renewal before buying)

## Backlog

**Next (V1 launch):** fill placeholders → connect GitHub + Cloudflare Pages (deploy previews) → domain → run Lighthouse in CI and fix anything under 95 → validate JSON-LD.
**V1.1:** metronome (Web Audio), chord diagrams (svguitar), tabs, text size; song library filters; Turkish songs.
**Later:** Job Tracker case study + demo on fake data, auto-scroll, playback sync, tuner, AI chord recognition, multilingual UI.

## Changelog

- 2026-12-06: Homepage redesign (PW-R1 to R5), approved by Amir: one CS identity with Intro 1, At a glance card, three skill paths, selected work; About became Start here; light by default with dark toggle; Source Serif 4 + Source Sans 3.
- 2026-12-05: V1 preview. Imported astro-starter-portfolio (MIT) at d8013a6, fixed 48 audit findings, built all V1 pages, tests, CI, docs.
