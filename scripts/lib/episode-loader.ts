import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { getBrandPack } from '../../src/brands/index.js';
import {
  CaptionCueListSchema,
  EpisodeSchema,
  resolveSafeAssetPath,
  validateEpisodeAssets,
  type CaptionCue,
  type Episode,
} from '../../src/schema/index.js';

export interface LoadedEpisode {
  episode: Episode;
  episodeDir: string;
  jsonPath: string;
  resolvedCaptions: CaptionCue[];
  isSample: boolean;
}

export function findEpisodeDir(
  episodeId: string,
  repoRoot: string,
): { episodeDir: string; isSample: boolean } | null {
  const candidates = [
    { dir: path.join(repoRoot, 'content', 'episodes', episodeId), isSample: false },
    { dir: path.join(repoRoot, 'content', 'samples', episodeId), isSample: true },
  ];

  for (const candidate of candidates) {
    if (fs.existsSync(path.join(candidate.dir, 'episode.json'))) {
      return { episodeDir: candidate.dir, isSample: candidate.isSample };
    }
  }
  return null;
}

export function discoverAllEpisodeIds(repoRoot: string): string[] {
  const roots = [
    path.join(repoRoot, 'content', 'samples'),
    path.join(repoRoot, 'content', 'episodes'),
  ];
  const ids: string[] = [];

  for (const root of roots) {
    if (!fs.existsSync(root)) {
      continue;
    }
    for (const entry of fs.readdirSync(root, { withFileTypes: true })) {
      if (!entry.isDirectory()) {
        continue;
      }
      if (fs.existsSync(path.join(root, entry.name, 'episode.json'))) {
        ids.push(entry.name);
      }
    }
  }

  return Array.from(new Set(ids)).sort();
}

export function loadAndValidateEpisode(
  episodeId: string,
  repoRoot: string,
): LoadedEpisode {
  const found = findEpisodeDir(episodeId, repoRoot);
  if (!found) {
    throw new Error(
      `Episode "${episodeId}" not found under content/episodes/ or content/samples/`,
    );
  }

  const jsonPath = path.join(found.episodeDir, 'episode.json');
  const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as unknown;
  const parsed = EpisodeSchema.safeParse(raw);

  if (!parsed.success) {
    const details = parsed.error.issues
      .map((issue) => `${issue.path.join('.') || '<root>'}: ${issue.message}`)
      .join('; ');
    throw new Error(`Episode schema invalid (${episodeId}): ${details}`);
  }

  const episode = parsed.data;
  getBrandPack(episode.brandId);

  const assetCheck = validateEpisodeAssets(episode, found.episodeDir, repoRoot);
  if (!assetCheck.ok) {
    const details = assetCheck.errors.map((e) => `${e.fieldPath}: ${e.message}`).join('; ');
    throw new Error(`Episode asset validation failed (${episodeId}): ${details}`);
  }

  let resolvedCaptions: CaptionCue[];
  if (episode.captions.source === 'inline') {
    resolvedCaptions = episode.captions.cues;
  } else {
    const capRes = resolveSafeAssetPath(episode.captions.file, found.episodeDir, repoRoot);
    if (!capRes.ok) {
      throw new Error(`Caption file path invalid: ${capRes.message}`);
    }
    const rawCaptions = JSON.parse(fs.readFileSync(capRes.resolvedPath, 'utf8')) as unknown;
    resolvedCaptions = CaptionCueListSchema.parse(rawCaptions);
  }

  return {
    episode,
    episodeDir: found.episodeDir,
    jsonPath,
    resolvedCaptions,
    isSample: found.isSample,
  };
}

export function createStagedPublicDir(
  repoRoot: string,
  episodeDirs: string[],
): { publicDir: string; cleanup: () => void } {
  const publicDir = fs.mkdtempSync(path.join(os.tmpdir(), 'reelcraft-public-'));
  const repoPublic = path.join(repoRoot, 'public');

  if (fs.existsSync(repoPublic)) {
    fs.cpSync(repoPublic, publicDir, { recursive: true });
  }

  for (const episodeDir of episodeDirs) {
    const episodeAssets = path.join(episodeDir, 'assets');
    if (fs.existsSync(episodeAssets)) {
      fs.cpSync(episodeAssets, path.join(publicDir, 'assets'), {
        recursive: true,
        force: true,
      });
    }
  }

  return {
    publicDir,
    cleanup: () => {
      if (fs.existsSync(publicDir)) {
        fs.rmSync(publicDir, { recursive: true, force: true });
      }
    },
  };
}
