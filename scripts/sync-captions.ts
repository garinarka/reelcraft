import fs from 'node:fs';
import path from 'node:path';
import {
  EpisodeIdSchema,
  parseSubtitlesToCues,
  resolveSafeAssetPath,
} from '../src/schema/index.js';
import { findEpisodeDir } from './lib/episode-loader.js';

const SUPPORTED_EXTENSIONS = new Set(['.srt', '.vtt']);
const MAX_SUBTITLE_BYTES = 5 * 1024 * 1024;

function parseFlag(args: string[], prefix: string): string | undefined {
  const match = args.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : undefined;
}

function resolveSubtitleSourcePath(
  fromInput: string,
  episodeDir: string,
  repoRoot: string,
): string {
  if (!fromInput || fromInput.includes('\0')) {
    throw new Error('Subtitle path must be a clean non-empty path.');
  }

  const ext = path.extname(fromInput).toLowerCase();
  if (!SUPPORTED_EXTENSIONS.has(ext)) {
    throw new Error(`Unsupported subtitle format "${ext || '<none>'}". Use a .srt or .vtt file.`);
  }

  if (path.isAbsolute(fromInput)) {
    throw new Error('Subtitle source path must be relative to the workspace or episode folder.');
  }

  // Try episode-relative path first (e.g. assets/vo.srt), then repo-root-relative path.
  const episodeAttempt = resolveSafeAssetPath(fromInput, episodeDir, repoRoot);
  if (episodeAttempt.ok && fs.existsSync(episodeAttempt.resolvedPath)) {
    return episodeAttempt.resolvedPath;
  }

  const rootResolved = path.resolve(repoRoot, fromInput);
  const relToRoot = path.relative(path.resolve(repoRoot), rootResolved);
  if (relToRoot === '' || relToRoot.startsWith('..') || path.isAbsolute(relToRoot)) {
    throw new Error(`Path traversal blocked for subtitle source "${fromInput}".`);
  }

  if (!fs.existsSync(rootResolved)) {
    throw new Error(`Subtitle file not found: "${fromInput}"`);
  }

  return rootResolved;
}

function main(): void {
  const args = process.argv.slice(2);
  const episodeId = args.find((arg) => !arg.startsWith('--'));
  const fromPath = parseFlag(args, '--from=');

  if (!episodeId || !fromPath) {
    console.error('Usage: npm run captions:sync -- <episode-id> --from=<path.srt|path.vtt>');
    process.exit(1);
  }

  const idCheck = EpisodeIdSchema.safeParse(episodeId);
  if (!idCheck.success) {
    console.error(`Invalid episode ID "${episodeId}": ${idCheck.error.issues[0]?.message}`);
    process.exit(1);
  }

  const repoRoot = process.cwd();
  const found = findEpisodeDir(episodeId, repoRoot);
  if (!found) {
    console.error(`Episode "${episodeId}" not found under content/episodes/ or content/samples/.`);
    process.exit(1);
  }

  const sourcePath = resolveSubtitleSourcePath(fromPath, found.episodeDir, repoRoot);
  const stat = fs.statSync(sourcePath);
  if (!stat.isFile()) {
    throw new Error(`Subtitle source is not a regular file: "${fromPath}"`);
  }
  if (stat.size > MAX_SUBTITLE_BYTES) {
    throw new Error(`Subtitle file exceeds 5 MB limit (${stat.size} bytes).`);
  }

  const rawContent = fs.readFileSync(sourcePath, 'utf8');
  const cues = parseSubtitlesToCues(rawContent);
  if (cues.length === 0) {
    throw new Error(`No valid subtitle cues found in "${fromPath}".`);
  }

  const outRes = resolveSafeAssetPath('captions.json', found.episodeDir, repoRoot);
  if (!outRes.ok) {
    throw new Error(outRes.message);
  }

  fs.writeFileSync(outRes.resolvedPath, `${JSON.stringify(cues, null, 2)}\n`, 'utf8');

  const totalWords = cues.reduce((sum, cue) => sum + (cue.words?.length ?? 0), 0);
  const lastEndSec = cues[cues.length - 1]?.endSec ?? 0;

  console.log(`Synced ${cues.length} caption cues (${totalWords} words, 0.0s..${lastEndSec}s)`);
  console.log(`Source : ${path.relative(repoRoot, sourcePath)}`);
  console.log(`Output : ${path.relative(repoRoot, outRes.resolvedPath)}`);
  console.log(
    'Next   : ensure episode.json uses "captions": { "source": "file", "file": "captions.json" }.',
  );
}

try {
  main();
} catch (error) {
  console.error('Caption sync failed:', error instanceof Error ? error.message : error);
  process.exit(1);
}
