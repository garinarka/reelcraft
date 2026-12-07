import { describe, expect, it } from 'vitest';
import {
  SAFE_ZONE,
  STAGE_INNER,
  STAGE_INSET,
  TOP_CHROME_BAND,
  getWatermarkAnchor,
} from '../src/motion/safe-zone.js';
import {
  EpisodeSchema,
  VisualStyleIdSchema,
} from '../src/schema/index.js';
import {
  VISUAL_STYLE_PRESETS,
  getVisualStylePreset,
  listVisualStyleIds,
} from '../src/styles/index.js';

describe('Orthogonal Visual Style Presets & Zero-Overflow Geometry', () => {
  it('registers all 3 canonical visual styles (neo-window, clean-showcase, punchy-kinetic)', () => {
    const ids = listVisualStyleIds();
    expect(ids).toEqual(['neo-window', 'clean-showcase', 'punchy-kinetic']);

    for (const id of ids) {
      const preset = getVisualStylePreset(id);
      expect(preset.id).toBe(id);
      expect(VISUAL_STYLE_PRESETS[id].displayName.length).toBeGreaterThan(0);
    }
    expect(VisualStyleIdSchema.safeParse('unknown-style').success).toBe(false);
  });

  it('defaults EpisodeSchema.visualStyle to neo-window when omitted for backward compatibility', () => {
    const parsed = EpisodeSchema.parse({
      schemaVersion: '1.0',
      id: '2026-12-default-style',
      brandId: 'editorial-paper',
      archetype: 'explainer-hook',
      canvas: { width: 1080, height: 1920, fps: 30 },
      provenance: {
        voiceoverSource: 'human',
        ttsProvider: null,
        visualSource: 'code-motion',
        productClaimsVerified: true,
      },
      hook: {
        durationSec: 2.5,
        kicker: 'TEST',
        headline: 'Judul pendek untuk cek default style',
        sfxOnEnter: 'riser',
      },
      scenes: [
        {
          id: 'beat-1',
          kind: 'concept-beat',
          durationSec: 6.0,
          cameraMove: 'push-in',
          sfxOnEnter: 'whoosh',
          payload: {
            kicker: 'POIN',
            title: 'Judul scene',
            body: 'Isi ringkas scene.',
          },
        },
      ],
      audio: {
        voiceoverFile: null,
        voiceoverVolume: 1.0,
        bgmVolume: 0.14,
        bgmDuckedVolume: 0.05,
      },
      captions: {
        source: 'inline',
        cues: [{ startSec: 0, endSec: 2.0, text: 'Cek default style' }],
      },
      affiliateOffer: {
        funnelStage: 'tofu-education',
        ctaType: 'link-bio',
        ctaDurationSec: 3.0,
        ctaHeadline: 'Cek di Link Bio',
        disclosureText: 'Tautan afiliasi',
        referenceProductName: 'Test Item',
      },
    });

    expect(parsed.visualStyle).toBe('neo-window');
  });

  it('keeps STAGE_INNER and TOP_CHROME_BAND strictly inside SAFE_ZONE with camera bleed margin', () => {
    expect(STAGE_INSET).toBeGreaterThanOrEqual(20);
    expect(STAGE_INNER.left).toBe(SAFE_ZONE.left + STAGE_INSET);
    expect(STAGE_INNER.right).toBe(SAFE_ZONE.right - STAGE_INSET);
    expect(STAGE_INNER.width).toBe(SAFE_ZONE.width - STAGE_INSET * 2);

    expect(TOP_CHROME_BAND.left).toBeGreaterThanOrEqual(SAFE_ZONE.left);
    expect(TOP_CHROME_BAND.left + TOP_CHROME_BAND.width).toBeLessThanOrEqual(SAFE_ZONE.right);
    expect(TOP_CHROME_BAND.top).toBeGreaterThanOrEqual(SAFE_ZONE.top);
  });

  it('moves CreatorWatermark to lower negative-space rail when TopWindowBar reserves top chrome', () => {
    const anchor = getWatermarkAnchor('scene-shift', 0, true);
    expect(anchor?.slot).toBe('above-caption-right');
  });
});
