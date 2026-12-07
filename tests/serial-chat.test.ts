import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  getSerialDurationInFrames,
  getSerialDurationSec,
  SerialPartSchema,
} from '../src/schema/serial-chat.schema.js';
import { computeGlitchSlices } from '../src/serial-chat/components/GlitchOverlay.js';
import { isWindowClueFrameActive } from '../src/serial-chat/components/RoomBackdrop.js';
import { computeSerialGlitchState } from '../src/serial-chat/SerialChatComposition.js';

const PART1_PATH = path.resolve(
  process.cwd(),
  'content',
  'serials',
  'notifikasi-nomor-sendiri',
  'part-1.json',
);

describe('Serial Chat Part 1 ("Dua Aku") Contract & Continuity', () => {
  const raw = JSON.parse(fs.readFileSync(PART1_PATH, 'utf8')) as unknown;
  const part1 = SerialPartSchema.parse(raw);

  it('validates canonical 9:16 30fps 55-second canvas and fixed clock 21.47', () => {
    expect(part1.part).toBe(1);
    expect(part1.width).toBe(1080);
    expect(part1.height).toBe(1920);
    expect(part1.fps).toBe(30);
    expect(part1.clock).toBe('21.47');
    expect(getSerialDurationSec(part1)).toBe(55);
    expect(getSerialDurationInFrames(part1)).toBe(1650);
  });

  it('preserves exact dialogue lines and chat message sequence from script', () => {
    const orderedMessages = part1.scenes.flatMap((scene) => scene.messages).map((m) => ({
      from: m.from,
      text: m.text,
    }));

    expect(orderedMessages).toEqual([
      { from: 'nomor_a', text: 'Jangan buka pintu. Sekarang.' },
      { from: 'nomor_a', text: '3 detik lagi lampu mati.' },
      { from: 'rani', text: 'Kamu siapa?' },
      { from: 'nomor_a', text: 'Aku kamu. Dari besok malam.' },
      { from: 'nomor_a', text: 'Itu bukan aku di luar. Jangan buka.' },
    ]);

    const hookScene = part1.scenes.find((s) => s.id === 'p1-s1');
    expect(hookScene?.notification?.heroText).toBe(
      'Ini nomorku. Tapi bukan aku yang kirim.',
    );

    const endScene = part1.scenes.find((s) => s.id === 'p1-s6');
    expect(endScene?.doorVoice?.text).toBe('Rani? Ini aku. Buka dong.');
    expect(endScene?.endcard?.questionText).toBe("Dua 'aku'. Mana yang asli?");
  });

  it('activates hidden "22.00" window reflection for exactly 12 frames starting at 0:41', () => {
    const clueScene = part1.scenes.find((s) => s.id === 'p1-s5');
    expect(clueScene?.windowClue).toEqual({
      text: '22.00',
      atSec: 41,
      durationFrames: 12,
    });

    // 41s * 30fps = frame 1230 through 1241 inclusive (12 frames total).
    expect(isWindowClueFrameActive(1229, 30, clueScene?.windowClue)).toBe(false);
    let activeCount = 0;
    for (let f = 1230; f < 1242; f += 1) {
      expect(isWindowClueFrameActive(f, 30, clueScene?.windowClue)).toBe(true);
      activeCount += 1;
    }
    expect(activeCount).toBe(12);
    expect(isWindowClueFrameActive(1242, 30, clueScene?.windowClue)).toBe(false);
  });

  it('produces deterministic glitch slices from Remotion random(seed)', () => {
    const runA = computeGlitchSlices(528, 'notifikasi-nomor-sendiri-p1', 0.85, true);
    const runB = computeGlitchSlices(528, 'notifikasi-nomor-sendiri-p1', 0.85, true);
    expect(runA).toEqual(runB);
    expect(runA.length).toBeGreaterThanOrEqual(4);

    const blackoutGlitch = computeSerialGlitchState(part1, 528, 30);
    expect(blackoutGlitch.intensity).toBeGreaterThan(0.5);
    expect(blackoutGlitch.redDominant).toBe(true);
  });

  it('rejects em dashes inside serial JSON payloads', () => {
    const tampered = structuredClone(part1);
    tampered.partTitle = 'Dua Aku \u2014 Tes';
    const result = SerialPartSchema.safeParse(tampered);
    expect(result.success).toBe(false);
  });
});
