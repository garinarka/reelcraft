import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { getContrastRatio } from '../src/schema/contrast.js';
import {
  getSerialDurationInFrames,
  getSerialDurationSec,
  resolveSerialClock,
  SerialPartSchema,
  type SerialPart,
} from '../src/schema/serial-chat.schema.js';
import { computeGlitchSlices } from '../src/serial-chat/components/GlitchOverlay.js';
import { isWindowClueFrameActive } from '../src/serial-chat/components/RoomBackdrop.js';
import { computeSerialGlitchState } from '../src/serial-chat/SerialChatComposition.js';
import { SERIAL_PALETTE } from '../src/serial-chat/theme.js';

function loadSerialPart(filename: string): SerialPart {
  const fullPath = path.resolve(
    process.cwd(),
    'content',
    'serials',
    'notifikasi-nomor-sendiri',
    filename,
  );
  const raw = JSON.parse(fs.readFileSync(fullPath, 'utf8')) as unknown;
  return SerialPartSchema.parse(raw);
}

describe('Serial Chat 3-Part Arc ("Notifikasi dari Nomor Sendiri")', () => {
  const part1 = loadSerialPart('part-1.json');
  const part2 = loadSerialPart('part-2.json');
  const part3 = loadSerialPart('part-3.json');

  it('validates canonical 9:16 30fps Part 1 with linear evergreen 1/3 endcard', () => {
    expect(part1.part).toBe(1);
    expect(part1.totalParts).toBe(3);
    expect(part1.width).toBe(1080);
    expect(part1.height).toBe(1920);
    expect(part1.fps).toBe(30);
    expect(part1.clock).toBe('21.47');
    expect(getSerialDurationSec(part1)).toBe(55);
    expect(getSerialDurationInFrames(part1)).toBe(1650);

    const endScene = part1.scenes.find((s) => s.id === 'p1-s6');
    expect(endScene?.endcard?.mode).toBe('linear');
    expect(endScene?.endcard?.continuationLabel).toBe('BERSAMBUNG KE PART 2/3');
    expect(JSON.stringify(endScene?.endcard)).not.toContain('BUKA atau JANGAN');
  });

  it('preserves exact Part 1 dialogue lines and 12-frame "22.00" window clue at 0:41', () => {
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

    const clueScene = part1.scenes.find((s) => s.id === 'p1-s5');
    expect(clueScene?.windowClue).toEqual({
      text: '22.00',
      atSec: 41,
      durationFrames: 12,
    });

    expect(isWindowClueFrameActive(1229, 30, clueScene?.windowClue)).toBe(false);
    let activeCount = 0;
    for (let f = 1230; f < 1242; f += 1) {
      expect(isWindowClueFrameActive(f, 30, clueScene?.windowClue)).toBe(true);
      activeCount += 1;
    }
    expect(activeCount).toBe(12);
    expect(isWindowClueFrameActive(1242, 30, clueScene?.windowClue)).toBe(false);
  });

  it('validates Part 2 ("Celah Pintu") Opsi B flow, VoiceNote, OperatorApp, and red Nomor B', () => {
    expect(part2.part).toBe(2);
    expect(part2.totalParts).toBe(3);
    expect(part2.clock).toBe('21.47');
    expect(getSerialDurationSec(part2)).toBe(53);

    const sceneTypes = part2.scenes.map((s) => s.type);
    expect(sceneTypes).toContain('voicenote');
    expect(sceneTypes).toContain('operator_app');
    expect(sceneTypes).toContain('chat');
    expect(sceneTypes).toContain('endcard');

    const opScene = part2.scenes.find((s) => s.type === 'operator_app');
    expect(opScene?.operatorApp?.frozenClock).toBe('21.47');
    expect(opScene?.operatorApp?.realClock).toBe('21.58');
    expect(opScene?.operatorApp?.distanceText).toContain('0 meter');

    const nomorBMessages = part2.scenes
      .flatMap((s) => s.messages)
      .filter((m) => m.from === 'nomor_b');
    expect(nomorBMessages.length).toBeGreaterThanOrEqual(2);

    const endScene = part2.scenes.find((s) => s.type === 'endcard');
    expect(endScene?.endcard?.continuationLabel).toBe('BERSAMBUNG KE PART 3/3');
  });

  it('validates Part 3 ("Pukul 22.00") VideoCall, clock unfreeze steps, and finale endcard', () => {
    expect(part3.part).toBe(3);
    expect(part3.totalParts).toBe(3);
    expect(part3.clock).toBe('21.59');
    expect(getSerialDurationSec(part3)).toBe(55);

    const callScene = part3.scenes.find((s) => s.type === 'videocall');
    expect(callScene?.videoCall?.autoAnswerAtSec).toBeGreaterThan(0);

    const blackoutScene = part3.scenes.find((s) => s.id === 'p3-s4')!;
    expect(resolveSerialClock(part3, blackoutScene, 28.5)).toBe('21.59');
    expect(resolveSerialClock(part3, blackoutScene, 30.5)).toBe('22.00');
    expect(resolveSerialClock(part3, blackoutScene, 32.5)).toBe('22.01');

    const twistScene = part3.scenes.find((s) => s.id === 'p3-s5')!;
    expect(twistScene.roomState).toBe('sent-folder-twist');
    expect(resolveSerialClock(part3, twistScene, 36)).toBe('22.01');

    const endScene = part3.scenes.find((s) => s.type === 'endcard');
    expect(endScene?.endcard?.mode).toBe('finale');
    expect(endScene?.endcard?.continuationLabel).toBe('TAMAT (3/3)');
  });

  it('produces deterministic glitch slices and meets WCAG AA contrast across serial palette', () => {
    const runA = computeGlitchSlices(528, 'notifikasi-nomor-sendiri-p1', 0.85, true);
    const runB = computeGlitchSlices(528, 'notifikasi-nomor-sendiri-p1', 0.85, true);
    expect(runA).toEqual(runB);
    expect(runA.length).toBeGreaterThanOrEqual(4);

    const blackoutGlitch = computeSerialGlitchState(part1, 528, 30);
    expect(blackoutGlitch.intensity).toBeGreaterThan(0.5);
    expect(blackoutGlitch.redDominant).toBe(true);

    expect(getContrastRatio(SERIAL_PALETTE.textPrimary, SERIAL_PALETTE.bg)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(SERIAL_PALETTE.textMuted, SERIAL_PALETTE.bubbleIncoming)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(SERIAL_PALETTE.accentNomorA, SERIAL_PALETTE.bubbleIncoming)).toBeGreaterThanOrEqual(4.5);
    expect(getContrastRatio(SERIAL_PALETTE.accentDangerText, SERIAL_PALETTE.bubbleIncoming)).toBeGreaterThanOrEqual(4.5);
  });

  it('rejects em dashes inside serial JSON payloads', () => {
    const tampered = structuredClone(part1);
    tampered.partTitle = 'Dua Aku \u2014 Tes';
    const result = SerialPartSchema.safeParse(tampered);
    expect(result.success).toBe(false);
  });
});
