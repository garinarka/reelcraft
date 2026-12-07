import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
import { buildEpisodeTimeline } from '../src/motion/timeline.js';
import {
  createStagedPublicDir,
  discoverAllEpisodeIds,
  loadAndValidateEpisode,
} from './lib/episode-loader.js';
import { webpackOverride } from './lib/webpack-override.js';

async function main(): Promise<void> {
  const repoRoot = process.cwd();
  const sampleIds = discoverAllEpisodeIds(repoRoot).filter((id) =>
    fs.existsSync(path.join(repoRoot, 'content', 'samples', id, 'episode.json')),
  );

  if (sampleIds.length === 0) {
    console.error('No committed sample episodes found under content/samples/.');
    process.exit(1);
  }

  const loadedSamples = sampleIds.map((id) => loadAndValidateEpisode(id, repoRoot));
  const staged = createStagedPublicDir(
    repoRoot,
    loadedSamples.map((s) => s.episodeDir),
  );
  const outRoot = path.join(repoRoot, 'out', 'qa-stills');
  fs.mkdirSync(outRoot, { recursive: true });

  try {
    const serveUrl = await bundle({
      entryPoint: path.join(repoRoot, 'src', 'index.ts'),
      publicDir: staged.publicDir,
      webpackOverride,
    });

    for (const sample of loadedSamples) {
      const timeline = buildEpisodeTimeline(sample.episode);
      const firstScene = timeline.sceneWindows[0];
      const secondScene = timeline.sceneWindows[1];
      const checkpoints = [
        { name: 'hook', frame: Math.min(24, timeline.hookWindow.endFrame - 1) },
        {
          name: 'scene1',
          frame: firstScene
            ? firstScene.startFrame + Math.floor(firstScene.durationInFrames / 2)
            : 45,
        },
        ...(secondScene
          ? [
              {
                name: 'scene2',
                frame: secondScene.startFrame + Math.floor(secondScene.durationInFrames / 2),
              },
            ]
          : []),
        {
          name: 'cta',
          frame:
            timeline.ctaWindow.startFrame +
            Math.min(20, timeline.ctaWindow.durationInFrames - 1),
        },
      ];

      const inputProps = {
        episode: sample.episode,
        resolvedCaptions: sample.resolvedCaptions,
        showSafeZone: false,
      };

      const composition = await selectComposition({
        serveUrl,
        id: 'ReelcraftEpisode',
        inputProps,
      });

      const sampleOutDir = path.join(outRoot, sample.episode.id);
      fs.mkdirSync(sampleOutDir, { recursive: true });

      for (const checkpoint of checkpoints) {
        const output = path.join(sampleOutDir, `${checkpoint.name}.png`);
        await renderStill({
          composition,
          serveUrl,
          frame: checkpoint.frame,
          output,
          inputProps,
        });

        const size = fs.statSync(output).size;
        if (size === 0) {
          throw new Error(`Rendered empty still frame: ${output}`);
        }
        console.log(
          `[STILL PASS] ${sample.episode.id}/${checkpoint.name}.png (frame ${checkpoint.frame}, ${Math.round(size / 1024)} KB)`,
        );
      }
    }

    console.log(`Still-frame visual smoke test PASSED (${loadedSamples.length} samples).`);
  } finally {
    staged.cleanup();
  }
}

main().catch((err) => {
  console.error('Still-frame verification failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
