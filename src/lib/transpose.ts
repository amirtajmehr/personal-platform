// Pure, dependency-free chord transposition. Shipped to the browser (tiny),
// and unit-tested in tests/unit/transpose.test.ts.

const SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
const FLATS = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
const INDEX: Record<string, number> = {
  C: 0, 'B#': 0, 'C#': 1, Db: 1, D: 2, 'D#': 3, Eb: 3, E: 4, Fb: 4, 'E#': 5, F: 5,
  'F#': 6, Gb: 6, G: 7, 'G#': 8, Ab: 8, A: 9, 'A#': 10, Bb: 10, B: 11, Cb: 11,
};

// Keys conventionally written with flats (majors and their relative minors).
const FLAT_KEYS = new Set(['F', 'Bb', 'Eb', 'Ab', 'Db', 'Gb', 'Dm', 'Gm', 'Cm', 'Fm', 'Bbm', 'Ebm']);

const NOTE = /^([A-G](?:#|b)?)/;

function shiftNote(note: string, steps: number, flats: boolean): string {
  const i = INDEX[note];
  if (i === undefined) return note;
  const n = (((i + steps) % 12) + 12) % 12;
  return (flats ? FLATS : SHARPS)[n]!;
}

/** Transposes one chord symbol, including slash bass notes (e.g. "F#m7/C#"). */
export function transposeChord(chord: string, steps: number, flats = false): string {
  if (!chord || steps % 12 === 0) return chord;
  return chord
    .split('/')
    .map((part) => part.replace(NOTE, (m) => shiftNote(m, steps, flats)))
    .join('/');
}

/** Transposes a key name such as "Em" or "Bb", choosing sharps or flats by convention. */
export function transposeKey(key: string, steps: number): string {
  if (!key) return key;
  const sharp = transposeChord(key, steps, false);
  const flat = transposeChord(key, steps, true);
  return FLAT_KEYS.has(flat) ? flat : sharp;
}

/** Whether chords in the given (already transposed) key should be spelled with flats. */
export function prefersFlats(key: string): boolean {
  return FLAT_KEYS.has(key);
}
