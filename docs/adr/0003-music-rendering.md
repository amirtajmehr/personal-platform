# ADR 0003: ChordPro rendered to static HTML at build time

Status: accepted (5 Dec 2026)

**Decision.** Songs are ChordPro files parsed at build time with ChordSheetJS (GPL-2.0-only, devDependency, never bundled for the browser) into a typed model, rendered as static RTL HTML with LTR chords. Zero-width joiners keep Persian letters connected where a chord splits a word. Transposition is a small own function shipped to the browser.

**Consequences.** Lyrics work without JavaScript; no GPL code is distributed to visitors. If the GPL dependency becomes a concern, the parser can be replaced behind `src/lib/song.ts` without touching pages. Every song must carry a rights value (build gate).
