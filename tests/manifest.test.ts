import { describe, expect, it } from 'vitest';
import { buildPublishManifest } from '../src/compliance/manifest.js';
import { EpisodeSchema, type Episode } from '../src/schema/index.js';

function createBaseEpisode(overrides?: {
  voiceoverSource?: 'human' | 'tts' | 'hybrid';
  ttsProvider?: string | null;
  visualSource?: 'code-motion' | 'hybrid-real-footage' | 'ai-assisted';
  productClaimsVerified?: boolean;
  ctaType?: 'link-bio' | 'keranjang-kuning' | 'comment-keyword' | 'showcase' | 'none';
  disclosureText?: string;
}): Episode {
  const voiceoverSource = overrides?.voiceoverSource ?? 'human';
  return EpisodeSchema.parse({
    schemaVersion: '1.0',
    id: '2026-12-manifest-test',
    brandId: 'editorial-paper',
    archetype: 'explainer-hook',
    canvas: { width: 1080, height: 1920, fps: 30 },
    provenance: {
      voiceoverSource,
      ttsProvider:
        overrides?.ttsProvider !== undefined
          ? overrides.ttsProvider
          : voiceoverSource === 'human'
            ? null
            : 'edge-tts',
      visualSource: overrides?.visualSource ?? 'code-motion',
      productClaimsVerified: overrides?.productClaimsVerified ?? true,
    },
    hook: {
      durationSec: 2.5,
      kicker: 'EDUKASI',
      headline: 'Cara cek label komposisi dalam 10 detik',
      sfxOnEnter: 'riser',
    },
    scenes: [
      {
        id: 'beat-1',
        kind: 'concept-beat',
        durationSec: 7.0,
        cameraMove: 'push-in',
        sfxOnEnter: 'whoosh',
        payload: {
          kicker: 'LANGKAH 1',
          title: 'Lihat urutan lima bahan teratas',
          body: 'Urutan bahan aktif menunjukkan konsentrasi dominan pada produk.',
        },
      },
    ],
    audio: {
      voiceoverFile: 'assets/vo.mp3',
      voiceoverVolume: 1.0,
      bgmVolume: 0.14,
      bgmDuckedVolume: 0.05,
    },
    captions: {
      source: 'inline',
      cues: [{ startSec: 0, endSec: 2.0, text: 'Cek urutan bahan teratas' }],
    },
    affiliateOffer: {
      funnelStage: 'tofu-education',
      ctaType: overrides?.ctaType ?? 'link-bio',
      ctaDurationSec: 3.0,
      ctaHeadline: 'Daftar bacaan di Link Bio',
      disclosureText: overrides?.disclosureText ?? 'Tautan afiliasi',
      referenceProductName: 'Panduan Belanja Cerdas',
    },
  });
}

describe('buildPublishManifest Compliance Logic', () => {
  it('sets shopeeAiToggleRequired=false for verified human VO + code motion', () => {
    const episode = createBaseEpisode({
      voiceoverSource: 'human',
      visualSource: 'code-motion',
      productClaimsVerified: true,
    });

    const manifest = buildPublishManifest({
      episode,
      videoPath: 'out/2026-12-manifest-test/2026-12-manifest-test.mp4',
      durationSec: 32.5,
      fileSizeBytes: 8_400_000,
      renderedAt: '2026-12-07T07:50:00.000Z',
    });

    expect(manifest.complianceChecklist.shopeeAiToggleRequired).toBe(false);
    expect(manifest.complianceChecklist.affiliateDisclosureIncluded).toBe(true);
    expect(manifest.complianceChecklist.watermarkCheck).toBe('clean-local-render');
    expect(manifest.warnings).toHaveLength(0);
  });

  it('requires Shopee AI toggle and emits warning when TTS is used', () => {
    const episode = createBaseEpisode({
      voiceoverSource: 'tts',
      ttsProvider: 'elevenlabs',
      visualSource: 'code-motion',
    });

    const manifest = buildPublishManifest({
      episode,
      videoPath: 'out/test/test.mp4',
      durationSec: 28,
      fileSizeBytes: 5_000_000,
    });

    expect(manifest.complianceChecklist.shopeeAiToggleRequired).toBe(true);
    expect(manifest.warnings.some((w) => w.includes('AI-Generated Inform'))).toBe(true);
  });

  it('requires Shopee AI toggle when visualSource is ai-assisted even with human VO', () => {
    const episode = createBaseEpisode({
      voiceoverSource: 'human',
      visualSource: 'ai-assisted',
    });

    const manifest = buildPublishManifest({
      episode,
      videoPath: 'out/test/test.mp4',
      durationSec: 25,
      fileSizeBytes: 4_500_000,
    });

    expect(manifest.complianceChecklist.shopeeAiToggleRequired).toBe(true);
  });

  it('emits unverified claims and missing disclosure warnings when affiliate CTA is active', () => {
    const episode = createBaseEpisode({
      productClaimsVerified: false,
      ctaType: 'keranjang-kuning',
      disclosureText: '',
    });

    const manifest = buildPublishManifest({
      episode,
      videoPath: 'out/test/test.mp4',
      durationSec: 65,
      fileSizeBytes: 12_000_000,
    });

    expect(manifest.complianceChecklist.productClaimsVerified).toBe(false);
    expect(manifest.complianceChecklist.affiliateDisclosureIncluded).toBe(false);
    expect(manifest.warnings.some((w) => w.includes('UNVERIFIED CLAIMS'))).toBe(true);
    expect(manifest.warnings.some((w) => w.includes('MISSING DISCLOSURE'))).toBe(true);
    expect(manifest.warnings.some((w) => w.includes('LONG SHORT-FORM'))).toBe(true);
  });
});
