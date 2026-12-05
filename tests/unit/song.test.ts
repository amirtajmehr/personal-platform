import { describe, it, expect } from 'vitest';
import { readFileSync, readdirSync } from 'node:fs';
import { parseSong, ZWJ } from '@/lib/song';

const dir = 'src/content/songs';
const files = readdirSync(dir).filter((f) => f.endsWith('.cho'));

describe('songs', () => {
  it('has at least one song', () => expect(files.length).toBeGreaterThan(0));

  for (const f of files) {
    const source = readFileSync(`${dir}/${f}`, 'utf8');
    const song = parseSong(source);

    it(`${f}: has a rights value (publication gate)`, () => {
      expect(['own', 'licensed', 'public-domain']).toContain(song.rights);
    });

    it(`${f}: lyrics and chords match the ChordPro source`, () => {
      const expected = source
        .split('\n')
        .filter((l) => l.includes('['))
        .map((l) => ({
          lyric: l.replace(/\[[^\]]*\]/g, '').trim(),
          chords: [...l.matchAll(/\[([^\]]+)\]/g)].map((m) => m[1]),
        }));
      const lines = song.sections.flatMap((s) => s.lines);
      expect(lines.map((l) => l.flat().map((p) => p.lyric).join('').replaceAll(ZWJ, '').trim())).toEqual(expected.map((e) => e.lyric));
      expect(lines.map((l) => l.flat().map((p) => p.chord).filter(Boolean))).toEqual(expected.map((e) => e.chords));
    });

    it(`${f}: parsing is deterministic`, () => expect(parseSong(source)).toEqual(song));
  }

  it('keeps letters joined with ZWJ when a chord splits a word', () => {
    const s = parseSong('{title: t}\n{x_rights: own}\n[Am]پن[F]جره');
    const lyrics = s.sections.flatMap((x) => x.lines).flat(2).map((p) => p.lyric);
    expect(lyrics).toEqual([`پن${ZWJ}`, `${ZWJ}جره`]);
  });
});
