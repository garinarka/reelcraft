import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  createStagedPublicDir,
  discoverAllEpisodeIds,
  loadAndValidateEpisode,
} from '../scripts/lib/episode-loader.js';

describe('Episode Loader & Staged Public Directory', () => {
  const repoRoot = process.cwd();

  it('discovers and validates both committed Indonesian reference samples', () => {
    const ids = discoverAllEpisodeIds(repoRoot);
    expect(ids).toContain('2026-12-dana-darurat-dasar');
    expect(ids).toContain('2026-12-tws-200k-compare');

    const explainer = loadAndValidateEpisode('2026-12-dana-darurat-dasar', repoRoot);
    expect(explainer.isSample).toBe(true);
    expect(explainer.episode.brandId).toBe('editorial-paper');

    const compare = loadAndValidateEpisode('2026-12-tws-200k-compare', repoRoot);
    expect(compare.episode.brandId).toBe('studio-slate');
    expect(compare.resolvedCaptions.length).toBeGreaterThanOrEqual(4);
  });

  it('stages public/sfx and episode assets into a clean temp dir and cleans up afterward', () => {
    const compare = loadAndValidateEpisode('2026-12-tws-200k-compare', repoRoot);
    const staged = createStagedPublicDir(repoRoot, [compare.episodeDir]);

    try {
      expect(fs.existsSync(path.join(staged.publicDir, 'sfx', 'whoosh.wav'))).toBe(true);
      expect(fs.existsSync(path.join(staged.publicDir, 'assets', 'tws-visual.svg'))).toBe(true);
    } finally {
      staged.cleanup();
    }

    expect(fs.existsSync(staged.publicDir)).toBe(false);
  });
});
