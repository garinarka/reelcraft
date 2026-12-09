import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import {
  SerialPartSchema,
  type SerialPart,
  type SerialScene,
  type SerialSpokenLine,
} from '../src/schema/serial-chat.schema.js';
import { EdgeTtsAdapter } from './tts/edge-tts.adapter.js';
import { ElevenLabsTtsAdapter } from './tts/elevenlabs.adapter.js';
import type { TtsAdapter } from './tts/types.js';

function loadLocalEnvIfPresent(repoRoot: string): void {
  const envPath = path.join(repoRoot, '.env');
  if (!fs.existsSync(envPath)) {
    return;
  }
  // Node 24 native .env loader avoids extra deps and never echoes secret values.
  if (typeof process.loadEnvFile === 'function') {
    process.loadEnvFile(envPath);
  }
}

function resolveSerialJsonPath(repoRoot: string, targetArg: string): string {
  const normalized = targetArg.endsWith('.json') ? targetArg : `${targetArg}.json`;
  const direct = path.resolve(repoRoot, normalized);
  if (fs.existsSync(direct)) {
    return direct;
  }
  const seriesCandidate = path.join(
    repoRoot,
    'content',
    'serials',
    'notifikasi-nomor-sendiri',
    normalized,
  );
  if (fs.existsSync(seriesCandidate)) {
    return seriesCandidate;
  }
  throw new Error(`Serial JSON not found for "${targetArg}".`);
}

function probeDurationSec(filePath: string): number {
  const raw = execFileSync(
    'npx',
    [
      'remotion',
      'ffprobe',
      '-v',
      'error',
      '-show_entries',
      'format=duration',
      '-of',
      'default=noprint_wrappers=1:nokey=1',
      filePath,
    ],
    { encoding: 'utf8' },
  ).trim();
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed <= 0) {
    throw new Error(`Unable to probe duration for ${filePath}`);
  }
  return parsed;
}

function computeMaxWindowSec(scene: SerialScene, line: SerialSpokenLine, kind: 'narration' | 'door'): number {
  if (kind === 'door' && scene.endcard) {
    return Math.max(1.2, scene.endcard.questionAtSec - line.atSec - 0.18);
  }

  const nextMessageAt = scene.messages
    .map((m) => m.atSec)
    .filter((t) => t > line.atSec)
    .sort((a, b) => a - b)[0];

  const hardStop = nextMessageAt !== undefined ? Math.min(scene.endSec, nextMessageAt - 0.12) : scene.endSec - 0.12;
  return Math.max(1.2, hardStop - line.atSec);
}

function fitAudioToWindowIfNeeded(filePath: string, maxWindowSec: number): number {
  const originalDuration = probeDurationSec(filePath);
  if (originalDuration <= maxWindowSec) {
    return originalDuration;
  }

  const requiredTempo = originalDuration / maxWindowSec;
  const clampedTempo = Math.min(1.38, Math.max(1.02, Number(requiredTempo.toFixed(3))));
  const tmpOut = path.join(os.tmpdir(), `reelcraft-fit-${process.pid}-${Date.now()}.mp3`);

  try {
    execFileSync(
      'npx',
      [
        'remotion',
        'ffmpeg',
        '-y',
        '-i',
        filePath,
        '-filter:a',
        `atempo=${clampedTempo}`,
        '-c:a',
        'libmp3lame',
        '-b:a',
        '96k',
        tmpOut,
      ],
      { stdio: 'ignore' },
    );
    fs.copyFileSync(tmpOut, filePath);
  } finally {
    if (fs.existsSync(tmpOut)) {
      fs.rmSync(tmpOut, { force: true });
    }
  }

  return probeDurationSec(filePath);
}

function parseFlag(args: string[], prefix: string): string | undefined {
  const found = args.find((arg) => arg.startsWith(prefix));
  return found ? found.slice(prefix.length) : undefined;
}

function pickVoiceId(
  provider: string,
  line: SerialSpokenLine,
  voiceOverride?: string,
): string | undefined {
  if (provider === 'edge-tts') {
    return voiceOverride ?? 'id-ID-GadisNeural';
  }
  const speaker = line.speakerLabel?.toLowerCase() ?? '';
  if (speaker.includes('dimas') && process.env.ELEVENLABS_VOICE_DIMAS?.trim()) {
    return process.env.ELEVENLABS_VOICE_DIMAS.trim();
  }
  return voiceOverride ?? process.env.ELEVENLABS_DEFAULT_VOICE_ID?.trim();
}

async function main(): Promise<void> {
  const repoRoot = process.cwd();
  loadLocalEnvIfPresent(repoRoot);

  const args = process.argv.slice(2);
  const targetArg = args.find((arg) => !arg.startsWith('--')) ?? 'part-1';
  const voiceOverride = parseFlag(args, '--voice=');
  const providerArg = parseFlag(args, '--provider=');
  const provider =
    providerArg ?? (process.env.ELEVENLABS_API_KEY?.trim() ? 'elevenlabs' : 'edge-tts');
  const jsonPath = resolveSerialJsonPath(repoRoot, targetArg);

  const raw = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as unknown;
  const part: SerialPart = SerialPartSchema.parse(raw);

  const adapter: TtsAdapter =
    provider === 'edge-tts' ? new EdgeTtsAdapter() : new ElevenLabsTtsAdapter();
  let synthesizedCount = 0;

  for (const scene of part.scenes) {
    const entries: Array<{ kind: 'narration' | 'door'; line: SerialSpokenLine }> = [];
    if (scene.narration?.audioFile) {
      entries.push({ kind: 'narration', line: scene.narration });
    }
    if (scene.doorVoice?.audioFile) {
      entries.push({ kind: 'door', line: scene.doorVoice });
    }

    for (const { kind, line } of entries) {
      if (!line.audioFile) {
        continue;
      }
      const outPath = path.resolve(repoRoot, 'public', line.audioFile);
      fs.mkdirSync(path.dirname(outPath), { recursive: true });

      console.log(
        `[${provider}] Synthesizing ${scene.id} (${kind}) -> public/${line.audioFile}...`,
      );
      await adapter.synthesize({
        text: line.text,
        outputAudioPath: outPath,
        voice: pickVoiceId(provider, line, voiceOverride),
      });

      const maxWindowSec = computeMaxWindowSec(scene, line, kind);
      const finalDurationSec = fitAudioToWindowIfNeeded(outPath, maxWindowSec);
      line.endSec = Number((line.atSec + finalDurationSec).toFixed(2));
      synthesizedCount += 1;

      console.log(
        `[SYNCED] ${line.audioFile}: ${finalDurationSec.toFixed(2)}s (window max ${maxWindowSec.toFixed(2)}s) -> ${line.atSec.toFixed(2)}s..${line.endSec.toFixed(2)}s`,
      );
    }
  }

  part.provenance.voiceoverSource = 'tts';
  part.provenance.ttsProvider = provider;
  part.provenance.notes = `VO Part ${part.part} memakai preview TTS (${provider}) + SFX dan drone prosedural orisinal.`;

  const validated = SerialPartSchema.parse(part);
  fs.writeFileSync(jsonPath, `${JSON.stringify(validated, null, 2)}\n`, 'utf8');

  console.log('');
  console.log(
    `Serial TTS (${provider}) complete (${synthesizedCount} clip(s) synthesized and synced to ${path.relative(repoRoot, jsonPath)}).`,
  );
}

main().catch((err) => {
  console.error('Serial TTS failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
