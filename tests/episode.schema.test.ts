import { describe, expect, it } from 'vitest';
import {
  EpisodeSchema,
  computePlannedDurationSec,
} from '../src/schema/index.js';

function createExplainerEpisode() {
  return {
    schemaVersion: '1.0' as const,
    id: '2026-12-dana-darurat-dasar',
    brandId: 'editorial-paper',
    archetype: 'explainer-hook' as const,
    canvas: { width: 1080 as const, height: 1920 as const, fps: 30 as const },
    provenance: {
      voiceoverSource: 'human' as const,
      ttsProvider: null,
      visualSource: 'code-motion' as const,
      productClaimsVerified: true,
    },
    hook: {
      durationSec: 3.0,
      kicker: 'KEUANGAN HARIAN',
      headline: 'Gaji habis terus bukan cuma soal nominal',
      highlightWord: 'nominal',
      sfxOnEnter: 'riser' as const,
    },
    scenes: [
      {
        id: 'concept-1',
        kind: 'concept-beat' as const,
        durationSec: 6.0,
        cameraMove: 'push-in' as const,
        sfxOnEnter: 'whoosh' as const,
        payload: {
          kicker: 'POLA UMUM',
          title: 'Tanpa pos terpisah, semua saldo terasa siap pakai',
          body: 'Begitu gaji masuk ke satu rekening, pengeluaran kecil terasa aman.',
        },
      },
      {
        id: 'stat-1',
        kind: 'stat-callout' as const,
        durationSec: 5.5,
        cameraMove: 'pan-left' as const,
        sfxOnEnter: 'pop' as const,
        payload: {
          label: 'Target Dana Darurat Awal',
          value: '3x',
          unit: 'pengeluaran bulanan',
          barPercent: 60,
        },
      },
    ],
    audio: {
      voiceoverFile: 'assets/vo.mp3',
      voiceoverVolume: 1.0,
      bgmFile: 'public/bgm/soft-editorial.mp3',
      bgmVolume: 0.14,
      bgmDuckedVolume: 0.05,
    },
    captions: {
      source: 'inline' as const,
      cues: [
        {
          startSec: 0.0,
          endSec: 1.8,
          text: 'Gaji habis terus bukan soal nominal',
          words: [
            { word: 'Gaji', startSec: 0.0, endSec: 0.35 },
            { word: 'habis', startSec: 0.35, endSec: 0.7 },
            { word: 'terus', startSec: 0.7, endSec: 1.0 },
            { word: 'bukan', startSec: 1.0, endSec: 1.3 },
            { word: 'soal', startSec: 1.3, endSec: 1.5 },
            { word: 'nominal', startSec: 1.5, endSec: 1.8 },
          ],
        },
        {
          startSec: 1.85,
          endSec: 3.6,
          text: 'Coba pisahkan pos sejak hari pertama',
        },
      ],
    },
    affiliateOffer: {
      funnelStage: 'tofu-education' as const,
      ctaType: 'link-bio' as const,
      ctaDurationSec: 3.5,
      ctaHeadline: 'Cek template buku & tracker di Link Bio',
      ctaSubtext: 'Kategori: Finansial Pemula',
      disclosureText: 'Tautan afiliasi',
      referenceProductName: 'Rekomendasi Buku Finansial Dasar',
    },
  };
}

describe('EpisodeSchema', () => {
  it('accepts valid explainer-hook, vs-comparison, and spec-breakdown episodes', () => {
    const explainer = createExplainerEpisode();
    expect(EpisodeSchema.safeParse(explainer).success).toBe(true);
    expect(computePlannedDurationSec(explainer)).toBe(18);

    const vsComparison = {
      ...explainer,
      id: '2026-12-tws-200k-compare',
      brandId: 'studio-slate',
      archetype: 'vs-comparison' as const,
      scenes: [
        {
          id: 'battery-row',
          kind: 'comparison-row' as const,
          durationSec: 6.0,
          cameraMove: 'push-in' as const,
          sfxOnEnter: 'whoosh' as const,
          payload: {
            criterion: 'Baterai Total',
            left: { label: 'TWS Alpha', valueText: '28 Jam', score: 70 },
            right: { label: 'TWS Beta', valueText: '40 Jam', score: 95 },
            winner: 'right' as const,
          },
        },
        {
          id: 'verdict-1',
          kind: 'verdict-split' as const,
          durationSec: 5.0,
          cameraMove: 'pull-back' as const,
          sfxOnEnter: 'pop' as const,
          payload: {
            leftBestFor: 'Yang cari ukuran case paling ringkas',
            rightBestFor: 'Yang jarang sempat isi daya tiap hari',
            honestCaveat: 'Keduanya belum ideal untuk rekaman podcast outdoor.',
          },
        },
      ],
    };
    expect(EpisodeSchema.safeParse(vsComparison).success).toBe(true);

    const specBreakdown = {
      ...explainer,
      id: '2026-12-stand-laptop-alu',
      brandId: 'studio-slate',
      archetype: 'spec-breakdown' as const,
      scenes: [
        {
          id: 'spotlight-1',
          kind: 'feature-spotlight' as const,
          durationSec: 5.0,
          cameraMove: 'push-in' as const,
          sfxOnEnter: 'whoosh' as const,
          media: {
            type: 'image' as const,
            file: 'assets/product.png',
            fit: 'contain' as const,
            muted: true,
          },
          payload: {
            featureTag: 'MATERIAL',
            headline: 'Rangka aluminium stabil untuk layar 16 inci',
            metricText: 'Beban 5 kg',
            detail: 'Engsel cukup kaku sehingga layar tidak mudah turun saat mengetik.',
          },
        },
        {
          id: 'pros-cons-1',
          kind: 'pros-cons' as const,
          durationSec: 6.0,
          cameraMove: 'steady-drift' as const,
          sfxOnEnter: 'tick' as const,
          payload: {
            pros: ['Lipatan tipis masuk tas', 'Sirkulasi udara bawah lega'],
            cons: ['Perlu keyboard eksternal agar nyaman'],
            whoShouldSkip: 'Kurang cocok jika kamu selalu mengetik langsung di laptop.',
          },
        },
      ],
    };
    expect(EpisodeSchema.safeParse(specBreakdown).success).toBe(true);
  });

  it('requires ttsProvider when voiceoverSource is tts or hybrid', () => {
    const missingProvider = {
      ...createExplainerEpisode(),
      provenance: {
        voiceoverSource: 'tts' as const,
        ttsProvider: null,
        visualSource: 'code-motion' as const,
        productClaimsVerified: true,
      },
    };

    const parsed = EpisodeSchema.safeParse(missingProvider);
    expect(parsed.success).toBe(false);
  });

  it('rejects scene kinds incompatible with the declared archetype', () => {
    const mismatched = createExplainerEpisode();
    const invalid = {
      ...mismatched,
      archetype: 'vs-comparison' as const,
    };

    expect(EpisodeSchema.safeParse(invalid).success).toBe(false);
  });

  it('rejects overlapping consecutive caption cues', () => {
    const overlapping = createExplainerEpisode();
    overlapping.captions.cues[1] = {
      startSec: 1.2,
      endSec: 3.0,
      text: 'Cue menabrak cue sebelumnya',
    };

    expect(EpisodeSchema.safeParse(overlapping).success).toBe(false);
  });

  it('rejects hook headlines longer than 65 characters', () => {
    const longHook = createExplainerEpisode();
    longHook.hook.headline =
      'Judul hook ini sengaja dibuat jauh melebihi batas maksimal enam puluh lima karakter';

    expect(EpisodeSchema.safeParse(longHook).success).toBe(false);
  });

  it('rejects forbidden em dashes anywhere in the episode JSON', () => {
    const withEmDash = createExplainerEpisode();
    withEmDash.affiliateOffer.ctaHeadline = 'Cek rekomendasi \u2014 Link Bio';

    expect(EpisodeSchema.safeParse(withEmDash).success).toBe(false);
  });

  it('rejects total planned duration under 10s or over 90s', () => {
    const tooShort = createExplainerEpisode();
    tooShort.hook.durationSec = 2.0;
    tooShort.scenes = [
      {
        ...tooShort.scenes[0]!,
        durationSec: 2.0,
      },
    ];
    tooShort.affiliateOffer.ctaDurationSec = 2.5;

    expect(EpisodeSchema.safeParse(tooShort).success).toBe(false);
  });
});
