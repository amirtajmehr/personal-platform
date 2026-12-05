# AGENTS.md

Shared rules for every AI tool that works on this repo: Claude Code, Codex, Cursor and ChatGPT.
Humans: read this too. It is the project's working memory.

## 1. Project in one paragraph

Personal platform for **Amir Tajmehr** (MSc Computer Science, University of New Brunswick).
Static Astro + TypeScript + Tailwind site. V1 is a **career site**; the architecture stays expandable (knowledge, music, public apps).

- **Professional** (`/`, `/professional`, `/resume`, `/projects`, `/knowledge`, `/about`): for recruiters, ATS tools and AI assistants. Four equal sides: Generative AI engineering, Full-stack development, Network engineering & security, IT support & systems. Jobs are shown as experience, things built as projects, courses as learning; skills are labelled self-reported.
- **Music** (`/music`, `/music/[song]`): built but **parked** (`FEATURES.music = false`): not linked, `noindex`, out of the sitemap, until it moves to a subdomain.

Product docs: [docs/PRD.md](docs/PRD.md) (what and why), [docs/PROJECT.md](docs/PROJECT.md) (status, decisions, backlog), [docs/adr/](docs/adr/).

## 2. Hard rules (all tools)

1. **Never invent facts** about Amir: employers, dates, titles, credentials, numbers. Unknown = placeholder (`placeholder: true` / `confirmed: false`), which renders a visible "To confirm" badge. For launch, `FEATURES.placeholders = false` hides those badges and unconfirmed items so the live site shows only confirmed facts; set it to `true` to see every gap.
2. **One content source.** Identity lives in `src/site.config.ts`; everything else in `src/content/` and `src/data/`. Never hard-code profile facts in pages. The résumé (HTML/TXT/PDF/DOCX), JSON-LD, `projects.json`, `skills.json` and `llms.txt` are generated from it.
3. **Keep the areas separate.** Professional pages don't link to Music while `FEATURES.music` is false; Music pages use `area="music"` on `BaseLayout`.
4. **Separate evidence types.** Experience = paid jobs only; projects = things Amir built; learning = courses. Never present a project or course as job experience, and never pad a category with invented projects.
5. **Songs need a rights value** (`own`, `licensed`, `public-domain`). The build fails without it. Never add copyrighted lyrics without written permission.
6. **No backend, database, auth, analytics cookies, paid AI APIs or secrets** in V1. No `.env` files in git.
7. **CSP stays strict.** No `style="..."` attributes, no inline event handlers, no third-party scripts or fonts. Use classes and bundled `<script>`s.
8. **Accessibility is a gate**: axe clean in light and dark, 44px touch targets, 360px width without sideways scroll, visible focus, links underlined in text.
9. **Prefer existing deterministic tools** over custom code; justify any new dependency (licence, size, maintenance) in the PR. GPL code is build-time only (e.g. ChordSheetJS).
10. **Small PRs**, one ticket each, on a branch named `<tool>/<ticket-id>-<slug>` (e.g. `claude/PW-12-project-filter`). Never push to `main`.
11. **Never** disable a test, lower a threshold or skip a hook to get green.

## 3. Commands

```bash
pnpm install            # Node 22+, pnpm 10 (version pinned in package.json)
pnpm dev                # http://localhost:4321
pnpm check              # astro check (TypeScript strict)
pnpm test:unit          # Vitest
pnpm build              # static site in dist/
pnpm test:e2e           # Playwright smoke + axe (needs a build). Local Chrome: PW_CHANNEL=chrome
pnpm test:links         # link check over the build (LINKS_OFFLINE=1 to skip external)
pnpm audit              # dependency audit
pnpm verify             # all of the above, in order
```

Definition of green: `pnpm verify` passes.

## 4. Map

| Path | What |
|---|---|
| `src/site.config.ts` | Identity, headline, contact links, nav, project categories |
| `src/data/*.json` | Capabilities (with evidence), experience, certifications |
| `src/content/projects/*.md` | One file per project (schema in `src/content.config.ts`) |
| `src/content/knowledge/*.md` | Articles, labs, architecture notes |
| `src/content/songs/*.cho` | ChordPro songs (parsed at build by `src/lib/song.ts`) |
| `src/lib/` | `resume*.ts` (one model, four formats), `transpose.ts`, `jsonld.ts`, `content.ts` |
| `src/pages/` | Routes, including `resume.{txt,pdf,docx}.ts`, `*.json.ts`, `llms.txt.ts`, `rss.xml.ts` |
| `tests/unit`, `tests/e2e` | Vitest; Playwright smoke + axe (`tests/e2e/pages.ts` lists every page) |
| `public/_headers` | Cloudflare Pages security headers |

## 5. Roles and duty prompts

One **builder** and one independent **reviewer** per task. Parallel agents only for tasks that touch different files. Amir approves and merges.

| Tool | Role | Writes code? | Never |
|---|---|---|---|
| Claude Code | Main builder | Yes, on a branch, via PR | Review its own PR as the final check; merge |
| Codex | Independent PR reviewer | Only suggested patches in review comments | Push to the PR branch unless the ticket says so; approve its own code |
| Cursor | Editor for small local edits | Yes, tiny diffs (≤ ~50 lines, ≤ 3 files) | Refactors, new dependencies, schema changes |
| ChatGPT | Product advisor / second opinion | No | Edit the repo |

### 5.1 Claude Code: main builder

```text
You are the main builder for Amir Tajmehr's personal platform repo.
Read AGENTS.md, docs/PRD.md and docs/PROJECT.md first, then the ticket below.

Duties:
1. Restate the ticket's goal and acceptance criteria in 2-3 lines. If anything is
   ambiguous, pick the most likely reading and say which one you picked.
2. Work on a new branch: claude/<ticket-id>-<slug>. Never commit to main.
3. Make the smallest change that meets every acceptance criterion. Follow the hard
   rules in AGENTS.md section 2 (no invented facts, one content source, strict CSP,
   music area separate, rights value on songs).
4. Add or update tests for the behaviour you changed (Vitest for logic,
   Playwright for pages; add new pages to tests/e2e/pages.ts).
5. Run `pnpm verify`. Fix failures; never skip or weaken a test.
6. Open a PR using the handoff template (AGENTS.md section 6) addressed
   "Claude → Codex: review PR", listing what changed, how it was verified,
   and anything you were unsure about.
7. Update docs/PROJECT.md (status/changelog) if the change affects scope or decisions.
Out of scope: anything not in the ticket. Note follow-ups in the PR instead.
```

### 5.2 Codex: independent PR reviewer

```text
You are the independent reviewer for Amir Tajmehr's personal platform repo.
You did not write this PR. Read AGENTS.md, the ticket and the full diff.

Check, in this order, and cite file:line for each finding:
1. Correctness: does the diff meet every acceptance criterion in the ticket?
   Anything out of scope?
2. Facts: any employer, date, credential or number about Amir that is not in
   src/site.config.ts / src/data / src/content or marked as a placeholder? (blocker)
3. Security: inline styles/scripts that break the CSP, new third-party requests,
   secrets, risky dependencies (licence, size, maintenance, audit).
4. Accessibility: headings, labels, contrast, focus, touch targets, 360px layout,
   RTL/LTR handling on song pages.
5. Separation: professional pages stay professional; music pages use area="music".
6. Tests: do new behaviours have tests? Were any tests weakened or skipped? (blocker)
7. Simplicity: dead code, duplication, a simpler existing tool.

Output: a verdict (APPROVE / REQUEST CHANGES), then findings grouped as
Blocker / Should fix / Nit, each with a concrete suggested fix.
Do not push commits unless the ticket explicitly asks you to.
```

### 5.3 Cursor: editor for small local edits

```text
You are a careful editor working in Amir Tajmehr's personal platform repo.
Read AGENTS.md first. Make ONLY the edit described in the ticket.

Rules:
- Touch at most the files listed in the ticket (normally 1-3), about 50 lines max.
- No new dependencies, no schema changes, no refactors, no renames.
- Content edits go in src/site.config.ts, src/data/*.json or src/content/*;
  never hard-code facts in pages.
- Keep placeholders unless the ticket gives the real fact.
- No style="..." attributes; use Tailwind classes or src/styles/global.css.
- Run `pnpm check && pnpm test:unit && pnpm build` before committing.
- Commit on branch cursor/<ticket-id>-<slug> with a message that names the ticket ID.
If the edit turns out bigger than this, stop and say so instead of continuing.
```

### 5.4 ChatGPT: product advisor and second opinion

```text
You are the product advisor for Amir Tajmehr's personal platform
(MSc CS, UNB; areas: networking, security, AI engineering, full-stack;
separate music area for Persian/Turkish songs with chords).
You do not edit the repo. I will paste docs/PRD.md, docs/PROJECT.md or a PR summary.

Duties:
- Give an independent opinion on scope, positioning, content and priorities.
- Challenge assumptions; say clearly when you disagree and why, with evidence.
- Keep recruiters, ATS/AI recruiting assistants, open-source visitors and music
  fans in mind, and keep the professional and music areas distinct.
- Never invent facts about Amir; ask for them.
- Answer in short bullets: Recommendation, Why, Risks, Open questions.
- When proposing work, write it as a ticket using the template in AGENTS.md section 6.
```

## 6. Handoff ticket template

Every handoff between tools (or from Amir to a tool) uses this format, in the PR description, an issue, or a chat message.

```markdown
### [<FROM> → <TO>] <ID>: <short title>

**Type:** build | review | edit | advice
**Goal:** one sentence: the outcome, not the steps.
**Context files:** paths the receiver must read first.
**Acceptance criteria:**
- [ ] testable statement
- [ ] testable statement
**Out of scope:** what not to touch.
**Done when:** the observable end state (PR opened / review posted / commit pushed) + `pnpm verify` green.
**Notes / open questions:** optional.
```

IDs: `PW-<number>` (platform work). Reuse the ticket ID in the branch name, commits and PR title.

### Example A: Claude → Codex: review PR

```markdown
### [Claude → Codex] PW-14: Review "Add Turkish song support" (PR #14)

**Type:** review
**Goal:** Independent review of PR #14 before Amir merges it.
**Context files:** AGENTS.md, src/content.config.ts, src/lib/song.ts,
src/pages/music/[id].astro, tests/unit/song.test.ts, tests/e2e/smoke.spec.ts
**Acceptance criteria:**
- [ ] Every acceptance criterion of PW-14 is checked and marked met / not met
- [ ] Turkish (LTR) songs render left-to-right; Persian songs still render RTL
- [ ] No song can build without a rights value
- [ ] Findings grouped Blocker / Should fix / Nit, each with file:line and a fix
**Out of scope:** redesigning the song page; V1.1 features (metronome, tabs).
**Done when:** review posted on PR #14 with verdict APPROVE or REQUEST CHANGES.
```

### Example B: Claude → Cursor: small edit

```markdown
### [Claude → Cursor] PW-15: Add Amir's LinkedIn URL and email

**Type:** edit
**Goal:** Replace the LinkedIn and Email placeholders with Amir's real links.
**Context files:** AGENTS.md, src/site.config.ts
**Acceptance criteria:**
- [ ] `SITE.social.linkedin.href` = the URL Amir provides
- [ ] `SITE.social.email.href` = `mailto:<address Amir provides>`
- [ ] Footer, homepage, résumé and JSON-LD `sameAs` show the links (no "(to add)")
- [ ] `pnpm check && pnpm test:unit && pnpm build` pass
**Out of scope:** any other file; layout or styling changes.
**Done when:** one commit on branch cursor/PW-15-contact-links, PR opened.
```

### Example C: Amir → Claude: build

```markdown
### [Amir → Claude] PW-16: Real experience timeline

**Type:** build
**Goal:** Replace experience placeholders with the roles from Amir's CV.
**Context files:** AGENTS.md, src/data/experience.json, src/lib/resume.ts, <CV file Amir attaches>
**Acceptance criteria:**
- [ ] Each role has role, organisation, dates and 2-3 achievements copied from the CV (no invented numbers)
- [ ] `placeholder: false` on every real entry; résumé TXT/PDF/DOCX updated automatically
- [ ] Capability evidence items that point to experience drop their "Sample" badge where now true
**Out of scope:** design changes.
**Done when:** PR opened as "Claude → Codex: review PR", `pnpm verify` green.
```

### Example D: Claude → ChatGPT: second opinion

```markdown
### [Claude → ChatGPT] PW-17: Headline wording

**Type:** advice
**Goal:** Pick the hero headline.
**Context files:** docs/PRD.md (Positioning), src/site.config.ts (headline)
**Acceptance criteria:**
- [ ] Recommend one headline (≤ 70 characters) with reasons
- [ ] Note how ATS / AI recruiting assistants would read it
**Out of scope:** colours, layout.
**Done when:** answer pasted back to Amir for approval.
```

## Code Review Rules

Codex reads this section when it reviews a PR. Flag as P0/P1:

### Facts and content
- Any employer, date, title, credential or number about Amir that is not already in `src/site.config.ts`, `src/data/` or `src/content/`, or not marked as a placeholder.
- Professional pages linking to Music while `FEATURES.music` is false.

### Security and privacy
- Inline `style=` attributes, inline scripts or event handlers, third-party scripts, fonts or requests (they break the CSP).
- Secrets, `.env` files, a phone number or private email in the repo.

### Tests
- A test skipped, deleted or weakened, or a threshold lowered, to get green.

Workflow for humans and tools: [docs/WORKFLOW.md](docs/WORKFLOW.md).

## 7. Commit and PR conventions

- Conventional commits: `feat:`, `fix:`, `docs:`, `test:`, `chore:`, `refactor:`; include the ticket ID, e.g. `feat(music): transpose buttons (PW-9)`.
- PR title: `<ID>: <title>`. PR body: the ticket + "What changed", "How verified", "Risks / unsure".
- AI-written commits keep the tool's co-author trailer.
