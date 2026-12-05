// Build-time only: turns a ChordPro file into a small typed model for rendering.
// ChordSheetJS is GPL-2.0-only, so it is a devDependency used during the build
// and never reaches the browser bundle (see docs/adr/0003-music-rendering.md).
import { ChordProParser } from 'chordsheetjs';

export const ZWJ = '‍';

export interface Pair {
  chord: string;
  lyric: string;
  midWord: boolean;
}
export type Word = Pair[];
export interface Section {
  kind: string;
  label: string;
  lines: Word[][];
}
export interface Song {
  title: string;
  subtitle: string;
  artist: string;
  language: string;
  key: string;
  tempo: string;
  time: string;
  capo: string;
  rights: string;
  rightsNote: string;
  arrangementPlaceholder: boolean;
  sections: Section[];
}

// Persian letters that join to the following letter, and letters that can join to the previous one.
const DUAL = new Set('بپتثجچحخسشصضطظعغفقکگلمنهیئـ');
const JOINS_BACK = new Set([...DUAL, ...'اآأإدذرزژوؤة']);

/** Splits pairs at spaces so lines can wrap, keeping chords on the first piece. */
function toWords(pairs: { chord: string; lyric: string }[]): Word[] {
  const words: Word[] = [];
  let current: Word = [];
  for (const { chord, lyric } of pairs) {
    const pieces = lyric.match(/[^ ]+ *| +/g) ?? [''];
    pieces.forEach((text, i) => {
      current.push({ chord: i === 0 ? chord : '', lyric: text, midWord: false });
      if (text.endsWith(' ')) {
        words.push(current);
        current = [];
      }
    });
  }
  if (current.length) words.push(current);

  // Keep Persian letters joined where a chord splits a word between two joining letters.
  for (const word of words) {
    word.forEach((pair, i) => {
      const next = word[i + 1];
      if (!next) return;
      pair.midWord = true;
      if (DUAL.has(pair.lyric.at(-1) ?? '') && JOINS_BACK.has(next.lyric[0] ?? '')) {
        pair.lyric += ZWJ;
        next.lyric = ZWJ + next.lyric;
      }
    });
  }
  return words;
}

export function parseSong(source: string): Song {
  const song = new ChordProParser().parse(source);
  const meta = (name: string) => String(song.getMetadataValue(name) ?? '').trim();
  const sections: Section[] = song.paragraphs
    .map((p) => {
      const lines = p.lines
        .map((line) =>
          line.items.flatMap((item) =>
            'lyrics' in item && 'chords' in item
              ? [{ chord: String(item.chords ?? ''), lyric: String(item.lyrics ?? '') }]
              : [],
          ),
        )
        .filter((pairs) => pairs.length > 0)
        .map(toWords);
      return { kind: String(p.type), label: p.label ?? '', lines };
    })
    .filter((s) => s.lines.length > 0);

  return {
    title: song.title ?? '',
    subtitle: song.subtitle ?? '',
    artist: meta('artist'),
    language: meta('x_language'),
    key: meta('key'),
    tempo: meta('tempo'),
    time: meta('time'),
    capo: meta('capo'),
    rights: meta('x_rights'),
    rightsNote: meta('x_rights_note'),
    arrangementPlaceholder: meta('x_arrangement') === 'placeholder',
    sections,
  };
}
