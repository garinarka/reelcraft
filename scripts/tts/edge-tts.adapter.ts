import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { promisify } from 'node:util';
import { parseSubtitlesToCues } from '../../src/schema/subtitle-parser.js';
import type { TtsAdapter, TtsSynthesisInput, TtsSynthesisResult } from './types.js';

const execFileAsync = promisify(execFile);

export class EdgeTtsAdapter implements TtsAdapter {
  readonly name = 'edge-tts';

  async synthesize(input: TtsSynthesisInput): Promise<TtsSynthesisResult> {
    const voice = input.voice ?? 'id-ID-ArdiNeural';
    const subtitlePath = path.join(
      os.tmpdir(),
      `reelcraft-edge-tts-${process.pid}-${Date.now()}.vtt`,
    );

    fs.mkdirSync(path.dirname(input.outputAudioPath), { recursive: true });

    try {
      await execFileAsync('edge-tts', [
        '--voice',
        voice,
        '--text',
        input.text,
        '--write-media',
        input.outputAudioPath,
        '--write-subtitles',
        subtitlePath,
      ]);

      let cues: TtsSynthesisResult['cues'];
      if (fs.existsSync(subtitlePath)) {
        const vttContent = fs.readFileSync(subtitlePath, 'utf8');
        const parsed = parseSubtitlesToCues(vttContent);
        if (parsed.length > 0) {
          cues = parsed;
        }
      }

      return {
        provider: this.name,
        audioPath: input.outputAudioPath,
        cues,
      };
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      throw new Error(
        `edge-tts execution failed (${msg}). Install zero-cost CLI via "pip install edge-tts" or record Human VO into assets/vo.mp3.`,
      );
    } finally {
      if (fs.existsSync(subtitlePath)) {
        fs.rmSync(subtitlePath, { force: true });
      }
    }
  }
}
