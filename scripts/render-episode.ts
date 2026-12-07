import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, selectComposition } from '@remotion/renderer';
import { buildPublishManifest } from '../src/compliance/manifest.js';
import {
  createStagedPublicDir,
  loadAndValidateEpisode,
} from './lib/episode-loader.js';
import { resolveRenderProfile } from './lib/render-profile.js';
import { webpackOverride } from './lib/webpack-override.js';

async function main(): Promise<void> {
  const repoRoot = process.cwd();
  const args = process.argv.slice(2);
  const episodeId = args.find((arg) => !arg.startsWith('--'));
  const profile = resolveRenderProfile(args);

  if (!episodeId) {
    console.error('Usage: npm run render -- <episode-id>');
    process.exit(1);
  }

  const loaded = loadAndValidateEpisode(episodeId, repoRoot);
  const staged = createStagedPublicDir(repoRoot, [loaded.episodeDir]);

  const outDir = path.join(repoRoot, 'out', episodeId);
  fs.mkdirSync(outDir, { recursive: true });
  const suffix = profile.mode === 'draft' ? '-draft' : '';
  const videoPath = path.join(outDir, `${episodeId}${suffix}.mp4`);
  const manifestPath = path.join(outDir, 'publish-manifest.json');

  try {
    console.log(`Bundling Remotion composition for "${episodeId}"...`);
    const serveUrl = await bundle({
      entryPoint: path.join(repoRoot, 'src', 'index.ts'),
      publicDir: staged.publicDir,
      webpackOverride,
    });

    // Production CLI renders always force showSafeZone=false so HUD masks never leak into MP4s.
    const inputProps = {
      episode: loaded.episode,
      resolvedCaptions: loaded.resolvedCaptions,
      showSafeZone: false,
    };

    const composition = await selectComposition({
      serveUrl,
      id: 'ReelcraftEpisode',
      inputProps,
    });

    const outWidth = Math.round(composition.width * profile.scale);
    const outHeight = Math.round(composition.height * profile.scale);
    console.log(
      `Rendering [${profile.mode}] ${outWidth}x${outHeight} @ ${composition.fps}fps (${composition.durationInFrames} frames, format=${profile.imageFormat}, preset=${profile.x264Preset}, concurrency=${profile.concurrency})...`,
    );

    const startedAt = Date.now();
    await renderMedia({
      composition,
      serveUrl,
      codec: 'h264',
      audioCodec: 'aac',
      imageFormat: profile.imageFormat,
      jpegQuality: profile.jpegQuality,
      scale: profile.scale,
      x264Preset: profile.x264Preset,
      crf: profile.crf,
      concurrency: profile.concurrency,
      outputLocation: videoPath,
      inputProps,
    });
    const elapsedSec = ((Date.now() - startedAt) / 1000).toFixed(1);

    const stat = fs.statSync(videoPath);
    const durationSec = composition.durationInFrames / composition.fps;
    const manifest = buildPublishManifest({
      episode: loaded.episode,
      videoPath: path.relative(repoRoot, videoPath),
      durationSec,
      fileSizeBytes: stat.size,
    });

    fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

    console.log('');
    console.log(`=== RENDER COMPLETE (${elapsedSec}s, mode=${profile.mode}) ===`);
    console.log(`MP4      : ${videoPath} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);
    console.log(`Manifest : ${manifestPath}`);
    console.log(`Shopee AI Toggle Required : ${manifest.complianceChecklist.shopeeAiToggleRequired}`);
    console.log(`Affiliate Disclosure      : ${manifest.complianceChecklist.affiliateDisclosureIncluded}`);
    if (manifest.warnings.length > 0) {
      console.log('Warnings :');
      for (const w of manifest.warnings) {
        console.log(`  - ${w}`);
      }
    }
  } finally {
    staged.cleanup();
  }
}

main().catch((err) => {
  console.error('Render failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
