import fs from 'node:fs';
import path from 'node:path';
import type { Episode } from './episode.schema.js';

export interface AssetReference {
  fieldPath: string;
  relativePath: string;
}

export interface AssetValidationError {
  fieldPath: string;
  relativePath: string;
  code: 'PATH_TRAVERSAL' | 'NOT_FOUND' | 'NOT_A_FILE';
  message: string;
}

export interface AssetValidationResult {
  ok: boolean;
  errors: AssetValidationError[];
  resolvedPaths: Record<string, string>;
}

export function resolveSafeAssetPath(
  relativePath: string,
  episodeDir: string,
  repoRoot: string,
): { ok: true; resolvedPath: string } | { ok: false; message: string } {
  if (relativePath.includes('\0') || path.isAbsolute(relativePath)) {
    return { ok: false, message: `Asset path must be a clean relative path: "${relativePath}"` };
  }

  const normalizedInput = relativePath.replace(/\\/g, '/');
  const usesPublicRoot = normalizedInput.startsWith('public/');
  const allowedRoot = usesPublicRoot
    ? path.resolve(repoRoot, 'public')
    : path.resolve(episodeDir);
  const candidatePath = usesPublicRoot
    ? path.resolve(repoRoot, normalizedInput)
    : path.resolve(episodeDir, normalizedInput);

  // Enforce strict directory containment so ".." cannot escape episode or public roots.
  const rel = path.relative(allowedRoot, candidatePath);
  if (rel === '' || rel.startsWith('..') || path.isAbsolute(rel)) {
    return {
      ok: false,
      message: `Path traversal blocked for "${relativePath}" (escapes ${allowedRoot})`,
    };
  }

  return { ok: true, resolvedPath: candidatePath };
}

export function collectEpisodeAssetRefs(episode: Episode): AssetReference[] {
  const refs: AssetReference[] = [];

  if (episode.audio.voiceoverFile) {
    refs.push({
      fieldPath: 'audio.voiceoverFile',
      relativePath: episode.audio.voiceoverFile,
    });
  }

  if (episode.audio.bgmFile) {
    refs.push({
      fieldPath: 'audio.bgmFile',
      relativePath: episode.audio.bgmFile,
    });
  }

  if (episode.captions.source === 'file') {
    refs.push({
      fieldPath: 'captions.file',
      relativePath: episode.captions.file,
    });
  }

  episode.scenes.forEach((scene, index) => {
    if (scene.media?.file) {
      refs.push({
        fieldPath: `scenes[${index}].media.file`,
        relativePath: scene.media.file,
      });
    }
  });

  return refs;
}

export function validateEpisodeAssets(
  episode: Episode,
  episodeDir: string,
  repoRoot: string,
): AssetValidationResult {
  const refs = collectEpisodeAssetRefs(episode);
  const errors: AssetValidationError[] = [];
  const resolvedPaths: Record<string, string> = {};

  for (const ref of refs) {
    const resolution = resolveSafeAssetPath(ref.relativePath, episodeDir, repoRoot);
    if (!resolution.ok) {
      errors.push({
        fieldPath: ref.fieldPath,
        relativePath: ref.relativePath,
        code: 'PATH_TRAVERSAL',
        message: resolution.message,
      });
      continue;
    }

    if (!fs.existsSync(resolution.resolvedPath)) {
      errors.push({
        fieldPath: ref.fieldPath,
        relativePath: ref.relativePath,
        code: 'NOT_FOUND',
        message: `Asset file not found on disk: ${ref.relativePath}`,
      });
      continue;
    }

    const stat = fs.statSync(resolution.resolvedPath);
    if (!stat.isFile()) {
      errors.push({
        fieldPath: ref.fieldPath,
        relativePath: ref.relativePath,
        code: 'NOT_A_FILE',
        message: `Asset path is not a regular file: ${ref.relativePath}`,
      });
      continue;
    }

    resolvedPaths[ref.fieldPath] = resolution.resolvedPath;
  }

  return {
    ok: errors.length === 0,
    errors,
    resolvedPaths,
  };
}
