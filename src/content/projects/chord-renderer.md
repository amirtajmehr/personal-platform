---
title: Persian chord renderer
summary: Turns ChordPro files into right-to-left Persian chord sheets with left-to-right chords placed over the right syllable, plus a keyboard-friendly transposer.
categories: [Music tech, Open source, Full-stack]
status: Building
stack: [ChordPro, TypeScript, Astro]
proves: Parsing, RTL typography, music theory, testing
order: 2
featured: true
updated: 2026-12-05
---

## Problem

Persian lyrics run right to left while chord names run left to right. Most chord-sheet tools break one or the other: chords drift off their syllable, or Persian letters lose their joins when a chord splits a word.

## How it works

- Songs are plain ChordPro text files, parsed at build time into a small typed model.
- Lyrics are split into words so lines wrap at spaces; a word that a chord splits stays on one row.
- Where a chord splits a word between two joining letters, a zero-width joiner keeps the letters connected.
- Chords are marked `dir="ltr" lang="en"`, so names like `F#m7/C#` keep their order and screen readers read them in English.
- The transposer is a tiny, dependency-free function that runs in the browser. The lyrics still read with JavaScript off.

## Evidence

- [Song page](/music/bia-ta-gol-barafshanim)
- Unit tests for transposition and parsing; a Playwright test checks that each chord sits over the right lyric.

## Next (V1.1)

Metronome, chord diagrams, tabs and text size.
