import fs from 'node:fs';
import path from 'node:path';
import { loadAndValidateEpisode } from './lib/episode-loader.js';
import { EdgeTtsAdapter } from './tts/edge-tts.adapter.js';
import { ElevenLabsTtsAdapter } from './tts/elevenlabs.adapter.js';
import type { TtsAdapter } from './tts/types.js';

function parseFlag(args: string[], prefix: string): string | undefined {
  const match = args.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : undefined;
}

function getAdapter(provider: string): TtsAdapter {
  if (provider === 'edge-tts') {
    return new EdgeTtsAdapter();
  }
  if (provider === 'elevenlabs') {
    return new ElevenLabsTtsAdapter();
  }
  throw new Error(`Unsupported TTS provider "${provider}". Use "edge-tts" or "elevenlabs".`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);
  const episodeId = args.find((arg) => !arg.startsWith('--'));
  const provider = parseFlag(args, '--provider=') ?? 'edge-tts';
  const voice = parseFlag(args, '--voice=');

  if (!episodeId) {
    console.error('Usage: npm run tts -- <episode-id> --provider=<edge-tts|elevenlabs> [--voice=...]');
    process.exit(1);
  }

  const loaded = loadAndValidateEpisode(episodeId, process.cwd());
  const narrationText = loaded.resolvedCaptions.map((c) => c.text).join('. ');
  if (!narrationText.trim()) {
    throw new Error('No caption/narration text found in episode to synthesize.');
  }

  const outputAudioPath = path.join(loaded.episodeDir, 'assets', 'vo.mp3');
  const adapter = getAdapter(provider);
  const result = await adapter.synthesize({
    text: narrationText,
    outputAudioPath,
    voice,
  });

  console.log(`TTS generated via ${result.provider}: ${result.audioPath}`);

  if (result.cues && result.cues.length > 0) {
    const captionsPath = path.join(loaded.episodeDir, 'captions.json');
    fs.writeFileSync(captionsPath, `${JSON.stringify(result.cues, null, 2)}\n`, 'utf8');
    console.log(`Synced captions written (${result.cues.length} cues): ${captionsPath}`);
    console.log(
      'Caption tip: set "captions": { "source": "file", "file": "captions.json" } in episode.json to use synced TTS word timing.',
    );
  }

  console.log(
    `Compliance reminder: ensure episode.json has provenance.voiceoverSource="tts" and provenance.ttsProvider="${result.provider}".`,
  );
}

main().catch((err) => {
  console.error('TTS generation failed:', err instanceof Error ? err.message : err);
  process.exit(1);
});
