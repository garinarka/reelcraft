import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import {
  EpisodeSchema,
  resolveSafeAssetPath,
  validateEpisodeAssets,
  type Episode,
} from '../src/schema/index.js';

const tempDirs: string[] = [];

function createFixtureWorkspace(): { repoRoot: string; episodeDir: string } {
  const repoRoot = fs.mkdtempSync(path.join(os.tmpdir(), 'reelcraft-assets-'));
  tempDirs.push(repoRoot);

  const episodeDir = path.join(repoRoot, 'content', 'episodes', '2026-12-sample');
  fs.mkdirSync(path.join(episodeDir, 'assets'), { recursive: true });
  fs.mkdirSync(path.join(repoRoot, 'public', 'bgm'), { recursive: true });

  fs.writeFileSync(path.join(episodeDir, 'assets', 'vo.mp3'), 'dummy-vo');
  fs.writeFileSync(path.join(episodeDir, 'assets', 'product.png'), 'dummy-img');
  fs.writeFileSync(path.join(repoRoot, 'public', 'bgm', 'bed.mp3'), 'dummy-bgm');

  return { repoRoot, episodeDir };
}

function createSampleEpisode(overrides?: Partial<Episode>): Episode {
  return EpisodeSchema.parse({
    schemaVersion: '1.0',
    id: '2026-12-sample',
    brandId: 'studio-slate',
    archetype: 'spec-breakdown',
    canvas: { width: 1080, height: 1920, fps: 30 },
    provenance: {
      voiceoverSource: 'human',
      ttsProvider: null,
      visualSource: 'hybrid-real-footage',
      productClaimsVerified: true,
    },
    hook: {
      durationSec: 2.5,
      kicker: 'TEST',
      headline: 'Cek spesifikasi asli sebelum beli',
      sfxOnEnter: 'riser',
    },
    scenes: [
      {
        id: 'spot-1',
        kind: 'feature-spotlight',
        durationSec: 6.0,
        cameraMove: 'push-in',
        sfxOnEnter: 'whoosh',
        media: {
          type: 'image',
          file: 'assets/product.png',
          fit: 'contain',
          muted: true,
        },
        payload: {
          featureTag: 'SPEK',
          headline: 'Ringan dan kokoh',
          detail: 'Cocok dibawa kerja mobile setiap hari.',
        },
      },
    ],
    audio: {
      voiceoverFile: 'assets/vo.mp3',
      voiceoverVolume: 1.0,
      bgmFile: 'public/bgm/bed.mp3',
      bgmVolume: 0.14,
      bgmDuckedVolume: 0.05,
    },
    captions: {
      source: 'inline',
      cues: [{ startSec: 0, endSec: 2.0, text: 'Cek spesifikasi asli' }],
    },
    affiliateOffer: {
      funnelStage: 'bofu-recommendation',
      ctaType: 'link-bio',
      ctaDurationSec: 3.0,
      ctaHeadline: 'Cek di Link Bio',
      disclosureText: 'Tautan afiliasi',
      referenceProductName: 'Sample Tool',
    },
    ...overrides,
  });
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir && fs.existsSync(dir)) {
      fs.rmSync(dir, { recursive: true, force: true });
    }
  }
});

describe('Episode Asset Validation & Path Traversal Protection', () => {
  it('passes when all episode and public assets exist inside allowed roots', () => {
    const { repoRoot, episodeDir } = createFixtureWorkspace();
    const episode = createSampleEpisode();

    const result = validateEpisodeAssets(episode, episodeDir, repoRoot);
    expect(result.ok).toBe(true);
    expect(result.errors).toHaveLength(0);
    expect(result.resolvedPaths['audio.voiceoverFile']).toBe(
      path.join(episodeDir, 'assets', 'vo.mp3'),
    );
    expect(result.resolvedPaths['audio.bgmFile']).toBe(
      path.join(repoRoot, 'public', 'bgm', 'bed.mp3'),
    );
  });

  it('fails with NOT_FOUND when a referenced asset does not exist', () => {
    const { repoRoot, episodeDir } = createFixtureWorkspace();
    const episode = createSampleEpisode();
    episode.audio.voiceoverFile = 'assets/missing-vo.mp3';

    const result = validateEpisodeAssets(episode, episodeDir, repoRoot);
    expect(result.ok).toBe(false);
    expect(result.errors[0]?.code).toBe('NOT_FOUND');
  });

  it('blocks relative path traversal escaping episode or public roots', () => {
    const { repoRoot, episodeDir } = createFixtureWorkspace();

    expect(resolveSafeAssetPath('../../../.env', episodeDir, repoRoot).ok).toBe(false);
    expect(resolveSafeAssetPath('public/../.env', episodeDir, repoRoot).ok).toBe(false);
    expect(resolveSafeAssetPath('/etc/passwd', episodeDir, repoRoot).ok).toBe(false);

    const episode = createSampleEpisode();
    episode.audio.voiceoverFile = '../../.env';
    const result = validateEpisodeAssets(episode, episodeDir, repoRoot);
    expect(result.ok).toBe(false);
    expect(result.errors[0]?.code).toBe('PATH_TRAVERSAL');
  });
});
