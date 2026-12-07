import { describe, expect, it } from 'vitest';
import {
  CaptionCueListSchema,
  EM_DASH,
  findEmDashes,
  parseSubtitlesToCues,
  parseTimestampToSec,
} from '../src/schema/index.js';

describe('SRT / WebVTT Subtitle Parser', () => {
  it('parses standard SRT with BOM, CRLF, and multi-line text into 2 to 4 word mobile chunks', () => {
    const srt = [
      '\uFEFF1',
      '00:00:00,000 --> 00:00:03,000',
      'Gaji habis terus',
      'bukan cuma soal nominal',
      '',
      '2',
      '00:00:03,100 --> 00:00:06,100',
      'Coba pisahkan pos sejak hari pertama gajian',
    ].join('\r\n');

    const cues = parseSubtitlesToCues(srt);
    expect(CaptionCueListSchema.safeParse(cues).success).toBe(true);
    expect(cues.length).toBeGreaterThanOrEqual(4);

    for (const cue of cues) {
      expect(cue.text.length).toBeLessThanOrEqual(42);
      expect(cue.words?.length).toBeGreaterThanOrEqual(2);
      expect(cue.words?.length).toBeLessThanOrEqual(4);
      expect(cue.endSec).toBeGreaterThan(cue.startSec);
    }

    expect(cues[0]?.startSec).toBe(0);
    expect(cues[cues.length - 1]?.endSec).toBe(6.1);
  });

  it('parses WebVTT headers, NOTE blocks, MM:SS timestamps, cue settings, and inline tags', () => {
    const vtt = [
      'WEBVTT',
      'Kind: captions',
      'Language: id',
      '',
      'NOTE Ignore this comment block completely',
      '',
      '00:00.200 --> 00:02.600 align:start position:0%',
      '<v Host><c>Baterai</c> TWS Beta tembus 40 jam nonstop</v>',
      '',
      '00:00:02.700 --> 00:00:05.000 line:85%',
      '<b>Cocok buat yang malas cas tiap hari</b>',
    ].join('\n');

    const cues = parseSubtitlesToCues(vtt);
    expect(CaptionCueListSchema.safeParse(cues).success).toBe(true);
    expect(cues.map((c) => c.text).join(' ')).toBe(
      'Baterai TWS Beta tembus 40 jam nonstop Cocok buat yang malas cas tiap hari',
    );
    expect(cues[0]?.startSec).toBe(0.2);

    // Every word timestamp stays monotonic within its parent cue window.
    for (const cue of cues) {
      const words = cue.words ?? [];
      expect(words.length).toBeGreaterThan(0);
      for (let i = 0; i < words.length; i += 1) {
        const w = words[i]!;
        expect(w.startSec).toBeGreaterThanOrEqual(cue.startSec - 0.001);
        expect(w.endSec).toBeLessThanOrEqual(cue.endSec + 0.001);
        expect(w.endSec).toBeGreaterThan(w.startSec);
        if (i > 0) {
          expect(w.startSec).toBeGreaterThanOrEqual(words[i - 1]!.endSec - 0.001);
        }
      }
    }
  });

  it('normalizes forbidden em dashes cleanly so parsed cues pass repository hygiene', () => {
    const srt = `1
00:00:00,000 --> 00:00:02,500
Cepat${EM_DASH}hemat dan rapi ${EM_DASH} tanpa ribet
`;

    const cues = parseSubtitlesToCues(srt);
    expect(findEmDashes(cues)).toHaveLength(0);
    expect(cues.map((c) => c.text).join(' ')).toContain('Cepat - hemat');
  });

  it('clamps overlapping raw cues into strictly monotonic non-overlapping windows', () => {
    const overlappingSrt = `1
00:00:00,000 --> 00:00:02,800
Poin pertama mulai

2
00:00:02,100 --> 00:00:04,500
Poin kedua masuk lebih cepat

3
00:00:04,500 --> 00:00:04,500
Stop!
`;

    const cues = parseSubtitlesToCues(overlappingSrt);
    expect(CaptionCueListSchema.safeParse(cues).success).toBe(true);
    for (let i = 1; i < cues.length; i += 1) {
      expect(cues[i]!.startSec).toBeGreaterThanOrEqual(cues[i - 1]!.endSec);
    }
    expect(cues[cues.length - 1]?.text).toBe('Stop!');
  });

  it('rebalances 5-word phrases into 3 + 2 chunks instead of leaving a 1-word orphan', () => {
    const vtt = `WEBVTT

00:00:00.000 --> 00:00:02.500
Jangan langsung beli TWS murah
`;

    const cues = parseSubtitlesToCues(vtt);
    expect(cues).toHaveLength(2);
    expect(cues[0]?.text).toBe('Jangan langsung beli');
    expect(cues[1]?.text).toBe('TWS murah');
  });

  it('parses both HH:MM:SS,mmm and MM:SS.mmm timestamps accurately and returns empty array for comments only', () => {
    expect(parseTimestampToSec('01:02:03,450')).toBe(3723.45);
    expect(parseTimestampToSec('02:15.500')).toBe(135.5);
    expect(parseSubtitlesToCues('WEBVTT\n\nNOTE empty file\n')).toEqual([]);
  });
});
