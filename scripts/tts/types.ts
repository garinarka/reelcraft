import type { CaptionCue } from '../../src/schema/caption.schema.js';

export interface TtsSynthesisInput {
  text: string;
  outputAudioPath: string;
  voice?: string;
}

export interface TtsSynthesisResult {
  provider: string;
  audioPath: string;
  cues?: CaptionCue[];
}

export interface TtsAdapter {
  readonly name: string;
  synthesize(input: TtsSynthesisInput): Promise<TtsSynthesisResult>;
}
