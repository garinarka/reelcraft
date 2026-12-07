import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import type { TtsAdapter, TtsSynthesisInput, TtsSynthesisResult } from './types.js';

const execFileAsync = promisify(execFile);

export class EdgeTtsAdapter implements TtsAdapter {
  readonly name = 'edge-tts';

  async synthesize(input: TtsSynthesisInput): Promise<TtsSynthesisResult> {
    const voice = input.voice ?? 'id-ID-ArdiNeural';
    try {
      await execFileAsync('edge-tts', [
        '--voice',
        voice,
        '--text',
        input.text,
        '--write-media',
        input.outputAudioPath,
      ]);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      throw new Error(
        `edge-tts execution failed (${msg}). Install zero-cost CLI via "pip install edge-tts" or record Human VO into assets/vo.mp3.`,
      );
    }

    return {
      provider: this.name,
      audioPath: input.outputAudioPath,
    };
  }
}
