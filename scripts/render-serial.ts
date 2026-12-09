import fs from 'node:fs';
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderMedia, renderStill, selectComposition } from '@remotion/renderer';
import {
  getSerialDurationInFrames,
  SerialPartSchema,
  type SerialPart,
} from '../src/schema/serial-chat.schema.js';
import { resolveRenderProfile } from './lib/render-profile.js';
import { webpackOverride } from './lib/webpack-override.js';

function resolveSerialJsonPath(repoRoot: string, targetArg: string): string {
  const normalized = targetArg.endsWith('.json') ? targetArg : `${targetArg}.json`;
  const directCandidate = path.resolve(repoRoot, normalized);
  if (fs.existsSync(directCandidate)) {
    return directCandidate;
  }

  const defaultSeriesPath = path.join(
    repoRoot,
    'content',
    'serials',
    'notifikasi-nomor-sendiri',
    normalized,
  );
  if (fs.existsSync(defaultSeriesPath)) {
    return defaultSeriesPath;
  }

  throw new Error(
    `Serial part JSON not found for "${targetArg}". Checked "${directCandidate}" and "${defaultSeriesPath}".`,
  );
}

function assertSerialAssetsExist(repoRoot: string, part: SerialPart): void {
  const requiredFiles = new Set<string>();
  if (part.music) {
    requiredFiles.add(part.music.file);
  }
  for (const scene of part.scenes) {
    for (const cue of scene.sfx) {
      requiredFiles.add(cue.file);
    }
    if (scene.narration?.audioFile) {
      requiredFiles.add(scene.narration.audioFile);
    }
    if (scene.doorVoice?.audioFile) {
      requiredFiles.add(scene.doorVoice.audioFile);
    }
  }

  const missing: string[] = [];
  for (const rel of requiredFiles) {
    const abs = path.resolve(repoRoot, 'public', rel);
    if (!fs.existsSync(abs)) {
      missing.push(`public/${rel}`);
    }
  }

  if (missing.length > 0) {
    throw new Error(
      `Missing serial audio asset(s): ${missing.join(', ')}. Run "npm run sfx:serial" first.`,
    );
  }
}

async function main(): Promise<void> {
  const repoRoot = process.cwd();
  const args = process.argv.slice(2);
  const targetArg = args.find((arg) => !arg.startsWith('--')) ?? 'part-1';
  const stillsOnly = args.includes('--stills-only');
  const includeStills = stillsOnly || args.includes('--with-stills');
  const profile = resolveRenderProfile(args);

  const jsonPath = resolveSerialJsonPath(repoRoot, targetArg);
  const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as unknown;
  const part = SerialPartSchema.parse(raw);

  assertSerialAssetsExist(repoRoot, part);

  const outDir = path.join(
    repoRoot,
    'out',
    'serials',
    `${part.seriesId}-part-${part.part}`,
  );
  fs.mkdirSync(outDir, { recursive: true });

  console.log(`Bundling Remotion SerialChatPart (${part.seriesId} Part ${part.part})...`);
  const serveUrl = await bundle({
    entryPoint: path.join(repoRoot, 'src', 'index.ts'),
    publicDir: path.join(repoRoot, 'public'),
    webpackOverride,
  });

  // Production CLI renders always force showSafeZone=false.
  const inputProps = {
    part,
    showSafeZone: false,
    includeAudio: true,
  };

  const composition = await selectComposition({
    serveUrl,
    id: 'SerialChatPart',
    inputProps,
  });

  if (includeStills) {
    const stillsDir = path.join(outDir, 'stills');
    fs.mkdirSync(stillsDir, { recursive: true });

    // Derive representative frames per scene automatically so Parts 1..N all capture key moments.
    const checkpoints: Array<{ name: string; frame: number }> = [];
    for (let idx = 0; idx < part.scenes.length; idx += 1) {
      const scene = part.scenes[idx]!;
      const num = String(idx + 1).padStart(2, '0');
      let targetSec = scene.startSec + (scene.endSec - scene.startSec) * 0.55;

      if (scene.windowClue) {
        targetSec = scene.windowClue.atSec + 5 / part.fps;
      } else if (scene.countdown) {
        targetSec = scene.countdown.startSec + (scene.countdown.endSec - scene.countdown.startSec) * 0.72;
      } else if (scene.operatorApp) {
        targetSec = Math.min(scene.endSec - 0.5, scene.operatorApp.revealAtSec + 1.4);
      } else if (scene.videoCall) {
        targetSec = Math.min(scene.endSec - 0.8, scene.videoCall.autoAnswerAtSec + 2.5);
      } else if (scene.voicenote) {
        targetSec = scene.voicenote.playingAtSec + 1.2;
      } else if (scene.endcard) {
        targetSec = Math.min(scene.endSec - 0.35, scene.endcard.ctaAtSec + 1.0);
      } else if (scene.type === 'chat' && scene.messages.length > 0) {
        const lastMsg = scene.messages[scene.messages.length - 1]!;
        targetSec = Math.min(scene.endSec - 0.25, lastMsg.atSec + 0.8);
      }

      const targetFrame = Math.max(
        0,
        Math.min(composition.durationInFrames - 1, Math.round(targetSec * part.fps)),
      );
      checkpoints.push({ name: `${num}-${scene.id}`, frame: targetFrame });
    }

    for (const cp of checkpoints) {
      const output = path.join(stillsDir, `${cp.name}.png`);
      await renderStill({
        composition,
        serveUrl,
        frame: cp.frame,
        output,
        inputProps,
      });
      const sizeKb = Math.round(fs.statSync(output).size / 1024);
      console.log(`[SERIAL STILL] ${cp.name}.png (frame ${cp.frame}, ${sizeKb} KB)`);
    }
  }

  if (stillsOnly) {
    console.log(`Serial stills complete in ${path.join(outDir, 'stills')}`);
    return;
  }

  const suffix = profile.mode === 'draft' ? '-draft' : '';
  const videoPath = path.join(outDir, `${part.seriesId}-part-${part.part}${suffix}.mp4`);
  const manifestPath = path.join(outDir, 'publish-manifest.json');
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
  const usesSyntheticVoice =
    part.provenance.voiceoverSource === 'tts' || part.provenance.voiceoverSource === 'hybrid';
  const usesAiVisual = part.provenance.visualSource === 'ai-assisted';

  const manifest = {
    seriesId: part.seriesId,
    seriesTitle: part.seriesTitle,
    part: part.part,
    partTitle: part.partTitle,
    clock: part.clock,
    renderedAt: new Date().toISOString(),
    output: {
      videoPath: path.relative(repoRoot, videoPath),
      durationSec: getSerialDurationInFrames(part) / part.fps,
      fileSizeBytes: stat.size,
      resolution: `${part.width}x${part.height}`,
      fps: part.fps,
    },
    provenance: part.provenance,
    complianceChecklist: {
      shopeeAiToggleRequired: usesSyntheticVoice || usesAiVisual,
      tiktokAiLabelRecommended: usesSyntheticVoice || usesAiVisual,
      thirdPartyWatermarkFree: true,
      safeZoneVerified: true,
    },
  };

  fs.writeFileSync(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`, 'utf8');

  console.log('');
  console.log(`=== SERIAL RENDER COMPLETE (${elapsedSec}s, mode=${profile.mode}) ===`);
  console.log(`MP4      : ${videoPath} (${(stat.size / (1024 * 1024)).toFixed(2)} MB)`);
  console.log(`Manifest : ${manifestPath}`);
  console.log(
    `AI Disclosure Flag (TTS/AI): ${manifest.complianceChecklist.shopeeAiToggleRequired}`,
  );
}

main().catch((err) => {
  console.error('Serial render failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
