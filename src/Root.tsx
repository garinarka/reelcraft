import React from 'react';
import { Composition, type CalculateMetadataFunction } from 'remotion';
import {
  ReelcraftEpisode,
  type ReelcraftEpisodeProps,
} from './archetypes/ReelcraftEpisode.js';
import { buildEpisodeTimeline } from './motion/timeline.js';
import { EpisodeSchema, type Episode } from './schema/episode.schema.js';
import defaultSampleJson from '../content/samples/2026-12-dana-darurat-dasar/episode.json';

const DEFAULT_STUDIO_EPISODE: Episode = EpisodeSchema.parse(defaultSampleJson);

const calculateEpisodeMetadata: CalculateMetadataFunction<ReelcraftEpisodeProps> = ({
  props,
}) => {
  const parsed = EpisodeSchema.parse(props.episode);
  const timeline = buildEpisodeTimeline(parsed);

  return {
    durationInFrames: timeline.totalFrames,
    fps: parsed.canvas.fps,
    width: parsed.canvas.width,
    height: parsed.canvas.height,
    props: {
      ...props,
      episode: parsed,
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
