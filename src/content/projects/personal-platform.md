---
title: Personal platform
summary: This site. Requirements engineering, UX research, software architecture, testing, security and AI-assisted development for an expandable personal platform.
categories: [Full-stack, Generative AI, Security]
status: Building
stack: [Astro, TypeScript, Tailwind CSS, Playwright, axe-core]
proves: Full-stack architecture, testing, secure defaults, AI-assisted development
order: 5
featured: true
updated: 2026-12-05
---

## Problem

One home for professional evidence, projects, knowledge and music that recruiters, ATS tools, AI assistants and music fans can all read, without a backend, a database or running costs.

## How it works

- **Static Astro site.** Every page is pre-rendered HTML. The only browser JavaScript is the theme toggle and the project filter.
- **One content source.** Profile, capabilities, experience and projects live in typed content collections. The résumé page, `resume.txt`, the PDF and DOCX downloads, JSON-LD, `projects.json`, `skills.json` and `llms.txt` are all generated from it at build time, so they never disagree.
- **Expandable.** Projects, engineering knowledge, music and future public apps can be added as new content collections without a redesign.
- **Secure defaults.** A hashed Content Security Policy, security headers, an audited dependency tree and no secrets in the repository.

## Evidence

- Build, type check, unit tests, Playwright smoke tests, axe accessibility checks and a link check run on every change.
- The workflow is documented in [How this site is built](/knowledge/how-this-site-is-built/).

## Lessons

To be written by Amir after launch.
