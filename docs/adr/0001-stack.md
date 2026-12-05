# ADR 0001: Static Astro + TypeScript + Tailwind, from Portfolio Starter

Status: accepted (5 Dec 2026)

**Context.** V1 needs a fast, cheap, secure site with Markdown content, RTL support and no backend. Amir prefers existing, deterministic tools.

**Decision.** Astro 7 static output, TypeScript strict, Tailwind CSS 4, content collections with Zod schemas, pnpm. Start from BracoZS/astro-starter-portfolio (MIT, 2 runtime dependencies) at commit d8013a6.

**Consequences.** Near-zero hosting cost, small attack surface, typed content that fails the build when incomplete. Interactive features stay as small islands (vanilla scripts). React only if a later feature justifies it.
