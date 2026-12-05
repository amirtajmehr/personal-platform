---
title: Rendering Persian chord sheets on the web
summary: Keeping left-to-right chords over the right syllable of right-to-left Persian lyrics, without breaking letter joins.
kind: Article
tags: [RTL, Typography, Music tech]
published: 2026-12-05
---

Chord sheets look simple: a chord name above a syllable. In Persian the lyric runs right to left, the chord name runs left to right, and Persian letters change shape depending on their neighbours. Each of those breaks a naive layout.

## 1. Treat each chord and lyric as one column

Each chord and the lyric fragment under it become a small vertical pair. Pairs flow in the song's direction (`dir="rtl"`), so the first chord sits on the right.

## 2. Keep chords left-to-right

Chord names are wrapped in `dir="ltr" lang="en"`. Without that, `F#m7/C#` can be reordered by the bidi algorithm, and screen readers try to read it as Persian.

## 3. Don't break the letters

When a chord falls in the middle of a word, the word is split into two pairs. If the letter before the split joins forward and the letter after joins back, both fragments get a zero-width joiner (U+200D) so the word still looks connected. After letters that never join forward, such as alef, dal or vav, no joiner is added.

## 4. Don't push letters apart

A chord inside a word is positioned absolutely, overhanging toward the reading direction, so a long chord name never widens the word.

## 5. Make it work without JavaScript

The sheet is plain HTML generated at build time. Transposing is a small enhancement: buttons appear only when JavaScript runs, and they work with the keyboard.

See it on the [song page](/music/bia-ta-gol-barafshanim).
