import { describe, it, expect } from 'vitest';
import { transposeChord, transposeKey, prefersFlats } from '@/lib/transpose';

describe('transposeChord', () => {
  it('shifts simple and extended chords', () => {
    expect(transposeChord('Em', 2)).toBe('F#m');
    expect(transposeChord('B7', 1)).toBe('C7');
    expect(transposeChord('Cmaj7', -1)).toBe('Bmaj7');
  });
  it('handles slash chords', () => {
    expect(transposeChord('F#m7/C#', 2)).toBe('G#m7/D#');
  });
  it('uses flats when asked', () => {
    expect(transposeChord('A', 1, true)).toBe('Bb');
    expect(transposeChord('Bb', 2, false)).toBe('C');
  });
  it('wraps around the octave in both directions', () => {
    expect(transposeChord('C', -1)).toBe('B');
    expect(transposeChord('B', 13)).toBe('C');
    expect(transposeChord('G', 12)).toBe('G');
  });
  it('leaves empty and unknown input alone', () => {
    expect(transposeChord('', 3)).toBe('');
    expect(transposeChord('N.C.', 3)).toBe('N.C.');
  });
});

describe('transposeKey', () => {
  it('picks conventional spelling', () => {
    expect(transposeKey('Em', 2)).toBe('F#m');
    expect(transposeKey('Em', 3)).toBe('Gm');
    expect(transposeKey('C', 10)).toBe('Bb');
    expect(prefersFlats('Gm')).toBe(true);
  });
});
