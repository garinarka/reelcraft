import { describe, expect, it } from 'vitest';
import {
  CANVAS,
  SAFE_BANDS,
  SAFE_ZONE,
  SPRING_PROFILES,
  STAGE_BANDS,
  enterSpring,
  exitFactor,
  seededRange,
  seededUnit,
  staggerFrame,
} from '../src/motion/index.js';

describe('BangMotion Primitives & Safe Zone Invariants', () => {
  it('keeps all Safe Zone dimensions and stage bands strictly inside 1080x1920', () => {
    expect(CANVAS.width).toBe(1080);
    expect(CANVAS.height).toBe(1920);
    expect(SAFE_ZONE.right - SAFE_ZONE.left).toBe(SAFE_ZONE.width);
    expect(SAFE_ZONE.bottom - SAFE_ZONE.top).toBe(SAFE_ZONE.height);

    for (const band of Object.values(STAGE_BANDS)) {
      expect(band.top).toBeGreaterThanOrEqual(SAFE_ZONE.top);
      expect(band.bottom).toBeLessThanOrEqual(SAFE_ZONE.bottom);
      expect(band.bottom - band.top).toBe(band.height);
    }

    // Two-band L-shaped Safe Zone invariants: symmetric upper band, lower right-rail clearance, true center.
    expect(SAFE_BANDS.upper.left).toBe(CANVAS.width - SAFE_BANDS.upper.right);
    expect((SAFE_BANDS.upper.left + SAFE_BANDS.upper.right) / 2).toBe(CANVAS.width / 2);
    expect(SAFE_BANDS.lower.right).toBe(CANVAS.width - SAFE_BANDS.rightRailWidth);
    expect(SAFE_BANDS.trueCenter.centerX).toBe(CANVAS.width / 2);
    expect((SAFE_BANDS.trueCenter.left + SAFE_BANDS.trueCenter.right) / 2).toBe(CANVAS.width / 2);
    expect(SAFE_BANDS.trueCenter.right).toBeLessThanOrEqual(SAFE_BANDS.lower.right);
  });

  it('produces deterministic seeded values across repeated calls', () => {
    const a = seededUnit('episode-1-scene-0');
    const b = seededUnit('episode-1-scene-0');
    const c = seededUnit('episode-1-scene-1');

    expect(a).toBe(b);
    expect(a).not.toBe(c);

    const ranged = seededRange('episode-1-drift', -6, 6);
    expect(ranged).toBeGreaterThanOrEqual(-6);
    expect(ranged).toBeLessThanOrEqual(6);
  });

  it('evaluates calibrated spring profiles, stagger offsets, and exit envelopes', () => {
    expect(SPRING_PROFILES.editorial.damping).toBe(20);
    expect(SPRING_PROFILES.snappy.stiffness).toBe(220);
    expect(SPRING_PROFILES.kinetic.mass).toBe(0.75);

    expect(staggerFrame(0)).toBe(0);
    expect(staggerFrame(3, 4)).toBe(12);

    const startVal = enterSpring({ frame: 0, fps: 30, profile: 'snappy' });
    const settledVal = enterSpring({ frame: 30, fps: 30, profile: 'snappy' });
    expect(startVal).toBe(0);
    expect(settledVal).toBeGreaterThan(0.95);

    expect(exitFactor({ frame: 10, durationInFrames: 90, exitFrames: 8 })).toBe(1);
    expect(exitFactor({ frame: 90, durationInFrames: 90, exitFrames: 8 })).toBe(0);
  });
});
