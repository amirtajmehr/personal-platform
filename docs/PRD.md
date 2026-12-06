# PRD: Personal platform V1

Owner: Amir Tajmehr · Version 1.0 (V1 preview) · 5 Dec 2026
Source documents: V1 scope doc (Claude Doc), pre-build prototype, design canvas, tech review, ChatGPT PW-00 handover.

## 1. Product strategy

One expandable home for Amir Tajmehr (MSc Computer Science, University of New Brunswick): professional evidence, software, open source, knowledge and music. A product that grows over years, not a one-off portfolio. Principle: **think big, build small**; every release is small, real and verifiable.

**Audiences**
1. Human recruiters and hiring managers.
2. AI recruiting assistants and ATS tools that read the site as data.
3. Open-source users and engineers.
4. Music fans and guitar players (separate area).

**Positioning.** A career site that shows four equal sides: Generative AI engineering, Full-stack development, Network engineering & security, and IT support & systems. One working headline. Each side links to proof, keeping confirmed experience (jobs), demonstrated projects, self-reported skills and current learning visibly separate. The site itself is proof of full-stack and AI-assisted work.

**Music.** Built as its own area (own navigation and colour mode) but parked for V1: not linked or indexed, planned for a subdomain later.

**Long term (not V1):** Job Tracker case study and safe public demo on fake data; freemium apps; multilingual UI; Music V1.1 (metronome, chord diagrams, tabs, text size), later auto-scroll, playback sync, tuner, AI chord recognition.

## 2. V1 scope

| Page | Purpose | Content |
|---|---|---|
| `/` | Who Amir is in 10 seconds | One CS identity (redesign approved 6 Dec 2026): name, intro, "At a glance" card (seeking, education, background, certification, profiles), three skill paths, selected work. Light by default, dark toggle |
| `/professional` | A recruiter's questions | Summary, target roles and preferences, experience timeline, education, certifications with verify links, skills linked to evidence, résumé downloads |
| `/resume`, `.pdf`, `.docx`, `.txt` | Clean résumé for people and ATS | Semantic HTML + text-based PDF, DOCX and TXT from the same source |
| `/projects`, `/projects/[slug]` | Real work | Filterable cards (AI engineering, Full-stack, Networking, Security, Data, Open source, Music tech); one template: problem, how it works, evidence, lessons |
| `/knowledge`, `/knowledge/[slug]` | Learning content | Articles, labs, architecture notes |
| `/music`, `/music/[song]` | Entertainment area | Song library, recordings, guitar intro; song page with Persian RTL lyrics, LTR chords, transpose |
| `/start-here` (was `/about`) | Short professional intro | Who I am, now, career story, copyable bio; `/about` redirects |
| `404`, `/rss.xml`, `/llms.txt`, `/projects.json`, `/skills.json`, sitemap | Recovery, feeds, machine-readable identity | Generated from the content source |

**Out of V1:** backend, database, auth, CMS, comments, newsletter; music tools beyond transpose; Job Tracker case study and demo (a project slot is reserved); non-English UI; analytics beyond one privacy-friendly option; any AI feature or paid API on the site.

## 3. Requirements

**Content model.** Typed collections with schemas: profile (`src/site.config.ts`), capabilities (evidence type: experience, project, learning), experience, certifications, projects, knowledge, songs (ChordPro with key, tempo, rights). Unknown facts are placeholders with a visible badge; nothing is invented.

**Machine-readable identity.** Priority: semantic HTML and schema.org JSON-LD (Person on every page; CreativeWork / Article / MusicComposition on detail pages). `llms.txt` is optional, low priority.

**Design.** Graphite neutrals, Persian-tile turquoise (professional) and saffron (music); Space Grotesk, Inter, JetBrains Mono, Vazirmatn (self-hosted); light and dark themes; Bento cards in a 12-column grid that stacks below ~1024px.

## 4. Acceptance checks

| Check | V1 status |
|---|---|
| axe: zero violations (WCAG 2.2 AA tags) on every page, light and dark | ✅ automated |
| Works at 360px with no horizontal scroll | ✅ automated |
| No broken internal links | ✅ automated (external checked in CI) |
| Persian RTL lyrics with chords LTR above the right words | ✅ automated (geometry test) |
| Theme follows OS, manual toggle persists | ✅ automated |
| Homepage shows one identity, glance card, three skill paths and selected work, with no company names | ✅ automated |
| GitHub, LinkedIn, email visible on every page | ✅ automated (LinkedIn/email are placeholders) |
| Every song has a rights value | ✅ build fails otherwise |
| Résumé files, JSON-LD, projects.json, skills.json, llms.txt generated at build from one source | ✅ |
| Résumé TXT in ATS reading order | ✅ unit test |
| Transpose works by keyboard; lyrics readable without JS | ✅ automated |
| Dependency audit clean, CSP set, no secrets | ✅ |
| Lighthouse ≥ 95 in all categories | ⏳ runs in CI (not measurable in the build sandbox) |
| JSON-LD passes schema.org validator / Rich Results test | ⏳ after deploy |
| Every page has real content approved by Amir | ❌ placeholders remain (see PROJECT.md) |
| Each PR gets a deploy preview | ⏳ after Cloudflare Pages is connected |

## 5. Risks

- **Identity too broad** → one headline + four areas.
- **Overstating skills** → every claim shows its evidence type and a link; learning is labelled as learning.
- **Lyrics copyright** → rights field is a build gate; only own, licensed or public-domain.
- **Music delaying release** → V1 ships transpose only.
- **Agents duplicating work** → one builder per task, independent reviewer, tickets (AGENTS.md).
- **Inconsistent content** → one shared source for every format.
