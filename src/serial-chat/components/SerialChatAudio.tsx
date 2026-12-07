import React from 'react';
import { Audio, Sequence, staticFile, useVideoConfig } from 'remotion';
import type { SerialPart } from '../../schema/serial-chat.schema.js';
import { getSerialDurationInFrames } from '../../schema/serial-chat.schema.js';

export interface SerialChatAudioProps {
  part: SerialPart;
}

interface SpokenWindow {
  startFrame: number;
  endFrame: number;
}

function collectSpokenWindows(part: SerialPart, fps: number): SpokenWindow[] {
  const windows: SpokenWindow[] = [];
  for (const scene of part.scenes) {
    for (const line of [scene.narration, scene.doorVoice]) {
      if (!line) {
        continue;
      }
      const startFrame = Math.round(line.atSec * fps);
      const endFrame = Math.round((line.endSec ?? line.atSec + 2.4) * fps);
      windows.push({ startFrame, endFrame });
    }
  }
  return windows;
}

export const SerialChatAudio: React.FC<SerialChatAudioProps> = ({ part }) => {
  const { fps } = useVideoConfig();
  const totalFrames = getSerialDurationInFrames(part);
  const spokenWindows = collectSpokenWindows(part, fps);

  return (
    <>
      {part.music && (
        <Sequence
          from={Math.round(part.music.startSec * fps)}
          durationInFrames={Math.max(1, totalFrames - Math.round(part.music.startSec * fps))}
        >
          <Audio
            src={staticFile(part.music.file)}
            loop
            volume={(localFrame) => {
              const globalFrame = localFrame + Math.round((part.music?.startSec ?? 0) * fps);
              const isSpoken = spokenWindows.some(
                (w) => globalFrame >= w.startFrame - 6 && globalFrame <= w.endFrame + 6,
              );
              const base = isSpoken
                ? (part.music?.duckedVolume ?? 0.13)
                : (part.music?.volume ?? 0.26);
              // Subtle tension crescendo across Part 1 without melodrama.
              const rise = 0.85 + 0.3 * Math.min(1, globalFrame / Math.max(1, totalFrames));
              return Math.min(1, base * rise);
            }}
          />
        </Sequence>
      )}

      {part.scenes.map((scene) => (
        <React.Fragment key={scene.id}>
          {scene.sfx.map((cue, idx) => {
            const fromFrame = Math.round(cue.atSec * fps);
            return (
              <Sequence key={`${scene.id}-sfx-${idx}`} from={fromFrame}>
                <Audio src={staticFile(cue.file)} volume={cue.volume} />
              </Sequence>
            );
          })}

          {scene.narration?.audioFile && (
            <Sequence from={Math.round(scene.narration.atSec * fps)}>
              <Audio src={staticFile(scene.narration.audioFile)} volume={0.96} />
            </Sequence>
          )}

          {scene.doorVoice?.audioFile && (
            <Sequence from={Math.round(scene.doorVoice.atSec * fps)}>
              <Audio src={staticFile(scene.doorVoice.audioFile)} volume={0.86} />
            </Sequence>
          )}
        </React.Fragment>
      ))}
    </>
  );
};
