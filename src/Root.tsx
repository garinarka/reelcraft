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
import defaultSampleJson from '../content/samples/2026-12-dana-darurat-dasar/episode.json';

const DEFAULT_STUDIO_EPISODE: Episode = EpisodeSchema.parse(defaultSampleJson);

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

  return (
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
  );
};
