import fs from 'node:fs';
import path from 'node:path';
import { getBrandPack, listBrandPackIds } from '../src/brands/index.js';
import {
  ArchetypeSchema,
  EpisodeIdSchema,
  EpisodeSchema,
  VisualStyleIdSchema,
  type Archetype,
} from '../src/schema/index.js';
import { listVisualStyleIds } from '../src/styles/index.js';

function parseFlag(args: string[], prefix: string): string | undefined {
  const match = args.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : undefined;
}

function buildStarterScenes(archetype: Archetype) {
  if (archetype === 'vs-comparison') {
    return [
      {
        id: 'compare-1',
        kind: 'comparison-row' as const,
        durationSec: 5.5,
        cameraMove: 'push-in' as const,
        sfxOnEnter: 'whoosh' as const,
        payload: {
          criterion: 'Kriteria Utama',
          left: { label: 'Opsi A', valueText: 'Nilai A', score: 70 },
          right: { label: 'Opsi B', valueText: 'Nilai B', score: 90 },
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
          leftBestFor: 'Cocok untuk kebutuhan ringan harian',
          rightBestFor: 'Cocok untuk pemakaian intensif jangka panjang',
          honestCaveat: 'Sesuaikan pilihan dengan budget dan skenario harian kamu.',
        },
      },
    ];
  }

  if (archetype === 'spec-breakdown') {
    return [
      {
        id: 'feature-1',
        kind: 'feature-spotlight' as const,
        durationSec: 5.5,
        cameraMove: 'push-in' as const,
        sfxOnEnter: 'whoosh' as const,
        payload: {
          featureTag: 'FITUR INTI',
          headline: 'Highlight fitur utama yang terverifikasi',
          metricText: '100% Cek PDP',
          detail: 'Jelaskan manfaat nyata fitur ini tanpa melebih-lebihkan hasil.',
        },
      },
      {
        id: 'pros-cons-1',
        kind: 'pros-cons' as const,
        durationSec: 5.5,
        cameraMove: 'steady-drift' as const,
        sfxOnEnter: 'tick' as const,
        payload: {
          pros: ['Kelebihan pertama yang terukur'],
          cons: ['Keterbatasan jujur yang perlu diketahui'],
          whoShouldSkip: 'Kurang cocok untuk pengguna yang butuh fitur ekstrem.',
        },
      },
    ];
  }

  return [
    {
      id: 'concept-1',
      kind: 'concept-beat' as const,
      durationSec: 5.5,
      cameraMove: 'push-in' as const,
      sfxOnEnter: 'whoosh' as const,
      payload: {
        kicker: 'POIN PERTAMA',
        title: 'Ubah sudut pandang dari masalah utamanya',
        body: 'Berikan penjelasan ringkas berbasis data atau pengalaman nyata.',
      },
    },
    {
      id: 'bridge-1',
      kind: 'bridge-solution' as const,
      durationSec: 5.5,
      cameraMove: 'pan-left' as const,
      sfxOnEnter: 'pop' as const,
      payload: {
        problemSummary: 'Supaya tidak mengulang kesalahan yang sama:',
        solutionLabel: 'Mulai dari 2 langkah sederhana ini',
        keyPoints: ['Langkah pertama yang konkret', 'Langkah kedua yang mudah diterapkan'],
      },
    },
  ];
}

function main(): void {
  const args = process.argv.slice(2);
  const episodeId = args.find((arg) => !arg.startsWith('--'));
  const brandId = parseFlag(args, '--brand=') ?? 'editorial-paper';
  const archetypeRaw = parseFlag(args, '--archetype=') ?? 'explainer-hook';
  const styleRaw = parseFlag(args, '--style=') ?? 'neo-window';

  if (!episodeId) {
    console.error(
      `Usage: npm run new:episode -- <episode-id> --brand=<${listBrandPackIds().join('|')}> --archetype=<explainer-hook|vs-comparison|spec-breakdown> --style=<${listVisualStyleIds().join('|')}>`,
    );
    process.exit(1);
  }

  const parsedId = EpisodeIdSchema.parse(episodeId);
  const brand = getBrandPack(brandId);
  const archetype = ArchetypeSchema.parse(archetypeRaw);
  const visualStyle = VisualStyleIdSchema.parse(styleRaw);

  const episodeDir = path.resolve(process.cwd(), 'content', 'episodes', parsedId);
  if (fs.existsSync(episodeDir)) {
    console.error(`Episode directory already exists: ${episodeDir}`);
    process.exit(1);
  }

  const starter = EpisodeSchema.parse({
    schemaVersion: '1.0',
    id: parsedId,
    brandId: brand.id,
    archetype,
    visualStyle,
    canvas: { width: 1080, height: 1920, fps: 30 },
    provenance: {
      voiceoverSource: 'human',
      ttsProvider: null,
      visualSource: 'code-motion',
      productClaimsVerified: false,
      notes: 'Draft awal. Verifikasi fakta/PDP sebelum mengubah productClaimsVerified menjadi true.',
    },
    hook: {
      durationSec: 2.8,
      kicker: 'TOPIK UTAMA',
      headline: 'Ganti hook 3 detik ini dengan masalah spesifik',
      highlightWord: '3 detik',
      sfxOnEnter: 'riser',
    },
    scenes: buildStarterScenes(archetype),
    audio: {
      voiceoverFile: null,
      voiceoverVolume: 1.0,
      bgmFile: null,
      bgmVolume: 0.14,
      bgmDuckedVolume: 0.05,
    },
    captions: {
      source: 'inline',
      cues: [
        { startSec: 0, endSec: 2.5, text: 'Ganti caption sinkron dengan narasi' },
      ],
    },
    affiliateOffer: {
      funnelStage: archetype === 'explainer-hook' ? 'tofu-education' : 'mofu-comparison',
      ctaType: 'link-bio',
      ctaDurationSec: 3.5,
      ctaHeadline: 'Cek daftar pilihan terkurasi di Link Bio',
      ctaSubtext: 'Kategori: Pilihan Utama',
      disclosureText: brand.defaultDisclosureLabel,
      referenceProductName: 'Nama Produk atau Kategori Referensi',
    },
  });

  fs.mkdirSync(path.join(episodeDir, 'assets'), { recursive: true });
  const targetJson = path.join(episodeDir, 'episode.json');
  fs.writeFileSync(targetJson, `${JSON.stringify(starter, null, 2)}\n`, 'utf8');

  console.log(`Created episode scaffold: ${targetJson}`);
  console.log(`Next: add audio/assets in ${path.join(episodeDir, 'assets')}, edit episode.json, then run:`);
  console.log(`  npm run validate:episode -- ${parsedId}`);
}

main();
