import fs from 'node:fs';
import type { TtsAdapter, TtsSynthesisInput, TtsSynthesisResult } from './types.js';

export class ElevenLabsTtsAdapter implements TtsAdapter {
  readonly name = 'elevenlabs';

  async synthesize(input: TtsSynthesisInput): Promise<TtsSynthesisResult> {
    const apiKey = process.env.ELEVENLABS_API_KEY?.trim();
    const voiceId = input.voice ?? process.env.ELEVENLABS_DEFAULT_VOICE_ID?.trim();

    if (!apiKey || !voiceId) {
      throw new Error(
        'Missing ELEVENLABS_API_KEY or ELEVENLABS_DEFAULT_VOICE_ID in local .env environment.',
      );
    }

    const response = await fetch(
      `https://api.elevenlabs.io/v1/text-to-speech/${encodeURIComponent(voiceId)}`,
      {
        method: 'POST',
        headers: {
          'xi-api-key': apiKey,
          'Content-Type': 'application/json',
          Accept: 'audio/mpeg',
        },
        body: JSON.stringify({
          text: input.text,
          model_id: 'eleven_multilingual_v2',
        }),
      },
    );

    if (!response.ok) {
      throw new Error(`ElevenLabs TTS request failed with HTTP ${response.status}`);
    }

    const bytes = Buffer.from(await response.arrayBuffer());
    fs.writeFileSync(input.outputAudioPath, bytes);

    return {
      provider: this.name,
      audioPath: input.outputAudioPath,
    };
  }
}
