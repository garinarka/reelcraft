import { validateAllBrandPacks } from '../src/brands/index.js';
import { computePlannedDurationSec } from '../src/schema/index.js';
import {
  discoverAllEpisodeIds,
  loadAndValidateEpisode,
} from './lib/episode-loader.js';

function main(): void {
  const repoRoot = process.cwd();
  const args = process.argv.slice(2);
  const runAll = args.includes('--all') || args.length === 0;
  const targetId = args.find((arg) => !arg.startsWith('--'));

  if (runAll) {
    const brandResults = validateAllBrandPacks();
    const failedBrands = brandResults.filter((b) => !b.ok);
    for (const b of brandResults) {
      console.log(`[BRAND ${b.ok ? 'PASS' : 'FAIL'}] ${b.id}`);
      for (const err of b.errors) {
        console.error(`  - ${err}`);
      }
    }
    if (failedBrands.length > 0) {
      process.exit(1);
    }
  }

  const episodeIds = runAll ? discoverAllEpisodeIds(repoRoot) : targetId ? [targetId] : [];
  if (episodeIds.length === 0) {
    console.error('No episodes found to validate.');
    process.exit(1);
  }

  let hasError = false;
  for (const id of episodeIds) {
    try {
      const loaded = loadAndValidateEpisode(id, repoRoot);
      const durationSec = computePlannedDurationSec(loaded.episode);
      const tag = loaded.isSample ? 'SAMPLE' : 'EPISODE';
      console.log(
        `[${tag} PASS] ${id} | brand=${loaded.episode.brandId} | archetype=${loaded.episode.archetype} | duration=${durationSec}s | captions=${loaded.resolvedCaptions.length}`,
      );
    } catch (error) {
      hasError = true;
      const msg = error instanceof Error ? error.message : String(error);
      console.error(`[FAIL] ${id}: ${msg}`);
    }
  }

  if (hasError) {
    process.exit(1);
  }

  console.log(`Episode validation PASSED (${episodeIds.length} episode(s) verified).`);
}

main();
