---
title: This platform
summary: A static, expandable personal platform with content collections, light and dark themes, Persian RTL song pages and a machine-readable profile.
categories: [Full-stack, Open source, Security]
status: Building
stack: [Astro, TypeScript, Tailwind CSS, Playwright, axe-core]
proves: Front-end architecture, testing, accessibility, secure defaults, AI-assisted engineering
order: 1
featured: true
updated: 2026-12-05
---

## Problem

One home for professional evidence, projects, knowledge and music that recruiters, ATS tools, AI assistants and music fans can all read, without a backend, a database or running costs.

## How it works

- **Static Astro site.** Every page is pre-rendered HTML. The only browser JavaScript is the theme toggle, the project filter and the song transposer.
- **One content source.** Profile, capabilities, experience and projects live in typed content collections. The résumé page, `resume.txt`, the PDF and DOCX downloads, JSON-LD, `projects.json`, `skills.json` and `llms.txt` are all generated from it at build time, so they never disagree.
- **Two areas.** The professional site and the Music area share one codebase but have separate navigation and colour modes.
- **Secure defaults.** A hashed Content Security Policy, security headers, an audited dependency tree and no secrets in the repository.

## Evidence

- Build, type check, unit tests, Playwright smoke tests, axe accessibility checks and a link check run on every change.
- The workflow is documented in [How this site is built](/about).

## Lessons

To be written by Amir after launch.
