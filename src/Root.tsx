import React from 'react';
import { getAudioDurationInSeconds } from '@remotion/media-utils';
import { Composition, staticFile, type CalculateMetadataFunction } from 'remotion';
import {
  ReelcraftEpisode,
  type ReelcraftEpisodeProps,
} from './archetypes/ReelcraftEpisode.js';
import { toStaticAssetPath } from './components/AudioMixer.js';
import { buildEpisodeTimeline } from './motion/timeline.js';
import { EpisodeSchema, type Episode } from './schema/episode.schema.js';
import {
  getSerialDurationInFrames,
  SerialPartSchema,
  type SerialPart,
} from './schema/serial-chat.schema.js';
import {
  SerialChatComposition,
  type SerialChatCompositionProps,
} from './serial-chat/SerialChatComposition.js';
import defaultSampleJson from '../content/samples/2026-12-dana-darurat-dasar/episode.json';
import defaultSerialPart1Json from '../content/serials/notifikasi-nomor-sendiri/part-1.json';

const DEFAULT_STUDIO_EPISODE: Episode = EpisodeSchema.parse(defaultSampleJson);
const DEFAULT_SERIAL_PART: SerialPart = SerialPartSchema.parse(defaultSerialPart1Json);

const calculateSerialMetadata: CalculateMetadataFunction<SerialChatCompositionProps> = async ({
  props,
}) => {
  const parsed = SerialPartSchema.parse(props.part);
  return {
    durationInFrames: getSerialDurationInFrames(parsed),
    fps: parsed.fps,
    width: parsed.width,
    height: parsed.height,
    props: {
      ...props,
      part: parsed,
    },
  };
};

const calculateEpisodeMetadata: CalculateMetadataFunction<ReelcraftEpisodeProps> = async ({
  props,
}) => {
  const parsed = EpisodeSchema.parse(props.episode);
  let audioDurationSec = props.audioDurationSec;

  if (audioDurationSec === undefined && parsed.audio.voiceoverFile) {
    try {
      const voiceoverUrl = staticFile(toStaticAssetPath(parsed.audio.voiceoverFile));
      const measured = await getAudioDurationInSeconds(voiceoverUrl);
      if (Number.isFinite(measured) && measured > 0) {
        audioDurationSec = measured;
      }
    } catch {
      // Fall back to planned scene duration when voiceover media is not yet recorded or unreachable.
      audioDurationSec = undefined;
    }
  }

  const timeline = buildEpisodeTimeline(parsed, audioDurationSec);

  return {
    durationInFrames: timeline.totalFrames,
    fps: parsed.canvas.fps,
    width: parsed.canvas.width,
    height: parsed.canvas.height,
    props: {
      ...props,
      episode: parsed,
      audioDurationSec,
    },
  };
};

export const RemotionRoot: React.FC = () => {
  const defaultTimeline = buildEpisodeTimeline(DEFAULT_STUDIO_EPISODE);
  const defaultSerialFrames = getSerialDurationInFrames(DEFAULT_SERIAL_PART);

  return (
    <>
      <Composition
        id="ReelcraftEpisode"
        component={ReelcraftEpisode}
        durationInFrames={defaultTimeline.totalFrames}
        fps={DEFAULT_STUDIO_EPISODE.canvas.fps}
        width={DEFAULT_STUDIO_EPISODE.canvas.width}
        height={DEFAULT_STUDIO_EPISODE.canvas.height}
        defaultProps={{
          episode: DEFAULT_STUDIO_EPISODE,
          showSafeZone: true,
        }}
        calculateMetadata={calculateEpisodeMetadata}
      />
      <Composition
        id="SerialChatPart"
        component={SerialChatComposition}
        durationInFrames={defaultSerialFrames}
        fps={DEFAULT_SERIAL_PART.fps}
        width={DEFAULT_SERIAL_PART.width}
        height={DEFAULT_SERIAL_PART.height}
        defaultProps={{
          part: DEFAULT_SERIAL_PART,
          showSafeZone: true,
          includeAudio: true,
        }}
        calculateMetadata={calculateSerialMetadata}
      />
    </>
  );
};
