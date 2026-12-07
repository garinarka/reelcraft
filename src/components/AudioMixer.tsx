import React from 'react';
import { Audio, Sequence, staticFile } from 'remotion';
import type { CaptionCue } from '../schema/caption.schema.js';
import type { Episode } from '../schema/episode.schema.js';
import type { SfxTrigger } from '../motion/timeline.js';

export function computeBgmVolumeAtFrame(params: {
  frame: number;
  fps: number;
  cues: CaptionCue[];
  baseVolume: number;
  duckedVolume: number;
  rampFrames?: number;
}): number {
  const { frame, fps, cues, baseVolume, duckedVolume, rampFrames = 6 } = params;
  if (cues.length === 0 || baseVolume <= duckedVolume) {
    return baseVolume;
  }

  let maxDuck = 0;
  for (const cue of cues) {
    const startFrame = cue.startSec * fps;
    const endFrame = cue.endSec * fps;

    if (frame >= startFrame && frame <= endFrame) {
      return duckedVolume;
    }

    if (frame >= startFrame - rampFrames && frame < startFrame) {
      const ratio = (frame - (startFrame - rampFrames)) / rampFrames;
      maxDuck = Math.max(maxDuck, ratio);
    } else if (frame > endFrame && frame <= endFrame + rampFrames) {
      const ratio = 1 - (frame - endFrame) / rampFrames;
      maxDuck = Math.max(maxDuck, ratio);
    }
  }

  const clamped = Math.min(1, Math.max(0, maxDuck));
  return Number((baseVolume - (baseVolume - duckedVolume) * clamped).toFixed(4));
}

export function toStaticAssetPath(relativePath: string): string {
  const normalized = relativePath.replace(/\\/g, '/').replace(/^\/+/, '');
  return normalized.startsWith('public/') ? normalized.slice('public/'.length) : normalized;
}

export interface AudioMixerProps {
  audio: Episode['audio'];
  cues: CaptionCue[];
  sfxTriggers: SfxTrigger[];
  fps: number;
  sfxVolume?: number;
}

export const AudioMixer: React.FC<AudioMixerProps> = ({
  audio,
  cues,
  sfxTriggers,
  fps,
  sfxVolume = 0.24,
}) => {
  return (
    <>
      {audio.voiceoverFile ? (
        <Audio
          src={staticFile(toStaticAssetPath(audio.voiceoverFile))}
          volume={audio.voiceoverVolume}
        />
      ) : null}

      {audio.bgmFile ? (
        <Audio
          src={staticFile(toStaticAssetPath(audio.bgmFile))}
          loop
          volume={(frame) =>
            computeBgmVolumeAtFrame({
              frame,
              fps,
              cues,
              baseVolume: audio.bgmVolume,
              duckedVolume: audio.bgmDuckedVolume,
            })
          }
        />
      ) : null}

      {sfxTriggers.map((trigger, idx) => (
        <Sequence
          key={`${trigger.sfx}-${trigger.fromFrame}-${idx}`}
          from={trigger.fromFrame}
          durationInFrames={Math.max(12, Math.round(fps * 0.6))}
        >
          <Audio src={staticFile(`sfx/${trigger.sfx}.wav`)} volume={sfxVolume} />
        </Sequence>
      ))}
    </>
  );
};
