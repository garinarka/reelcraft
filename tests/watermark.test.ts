import { describe, expect, it } from 'vitest';
import {
  SAFE_ZONE,
  STAGE_BANDS,
  WATERMARK_ANCHORS,
  getWatermarkAnchor,
} from '../src/motion/safe-zone.js';

describe('CreatorWatermark Anti-Repost Placement', () => {
  it('returns null when watermark mode is off', () => {
    expect(getWatermarkAnchor('off', 0)).toBeNull();
    expect(getWatermarkAnchor('off', 5)).toBeNull();
  });

  it('keeps corner-safe anchored consistently at top-left Safe Zone slot', () => {
    const first = getWatermarkAnchor('corner-safe', 0);
    const fourth = getWatermarkAnchor('corner-safe', 3);

    expect(first?.slot).toBe('top-left');
    expect(fourth).toEqual(first);
  });

  it('rotates scene-shift deterministically across all 3 negative-space slots without overlapping main or caption bands', () => {
    const slot0 = getWatermarkAnchor('scene-shift', 0);
    const slot1 = getWatermarkAnchor('scene-shift', 1);
    const slot2 = getWatermarkAnchor('scene-shift', 2);
    const slot3 = getWatermarkAnchor('scene-shift', 3);

    expect(slot0?.slot).toBe('top-left');
    expect(slot1?.slot).toBe('top-right');
    expect(slot2?.slot).toBe('above-caption-right');
    expect(slot3).toEqual(slot0);

    for (const anchor of WATERMARK_ANCHORS) {
      expect(anchor.x).toBeGreaterThanOrEqual(SAFE_ZONE.left);
      expect(anchor.x).toBeLessThanOrEqual(SAFE_ZONE.right);
      expect(anchor.y).toBeGreaterThanOrEqual(SAFE_ZONE.top);
      expect(anchor.y).toBeLessThanOrEqual(SAFE_ZONE.bottom);

      const insideMainStage =
        anchor.y >= STAGE_BANDS.main.top && anchor.y <= STAGE_BANDS.main.bottom;
      const insideCaptionBand =
        anchor.y >= STAGE_BANDS.caption.top && anchor.y <= STAGE_BANDS.caption.bottom;

      expect(insideMainStage).toBe(false);
      expect(insideCaptionBand).toBe(false);
    }
  });
});
