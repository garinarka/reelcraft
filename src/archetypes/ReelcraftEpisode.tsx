import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { BrandProvider, getBrandPack } from '../brands/index.js';
import { AudioMixer } from '../components/AudioMixer.js';
import { DynamicCaptions } from '../components/DynamicCaptions.js';
import { CameraStage } from '../motion/CameraStage.js';
import {
  buildEpisodeTimeline,
  getActiveCameraMove,
  getActiveSceneIndex,
} from '../motion/timeline.js';
import type { CaptionCue } from '../schema/caption.schema.js';
import type { Episode } from '../schema/episode.schema.js';
import { ExplainerHook } from './ExplainerHook.js';
import { SpecBreakdown } from './SpecBreakdown.js';
import { VsComparison } from './VsComparison.js';

export type ReelcraftEpisodeProps = {
  episode: Episode;
  resolvedCaptions?: CaptionCue[];
  showSafeZone?: boolean;
};

export const ReelcraftEpisode: React.FC<ReelcraftEpisodeProps> = ({
  episode,
  resolvedCaptions,
  showSafeZone = false,
}) => {
  const brand = useMemo(() => getBrandPack(episode.brandId), [episode.brandId]);
  const timeline = useMemo(() => buildEpisodeTimeline(episode), [episode]);
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cues = useMemo(() => {
    if (resolvedCaptions) {
      return resolvedCaptions;
    }
    return episode.captions.source === 'inline' ? episode.captions.cues : [];
  }, [episode.captions, resolvedCaptions]);

  const activeSceneIndex = getActiveSceneIndex(frame, timeline);
  const activeCameraMove = getActiveCameraMove(frame, timeline);
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));

  return (
    <BrandProvider brand={brand}>
      <CameraStage
        seed={`${episode.id}-${activeSceneIndex}`}
        cameraMove={activeCameraMove}
        sceneIndex={activeSceneIndex}
        episodeProgress={progress}
        showSafeZone={showSafeZone}
      >
        {episode.archetype === 'explainer-hook' ? (
          <ExplainerHook episode={episode} timeline={timeline} />
        ) : episode.archetype === 'vs-comparison' ? (
          <VsComparison episode={episode} timeline={timeline} />
        ) : (
          <SpecBreakdown episode={episode} timeline={timeline} />
        )}

        <DynamicCaptions cues={cues} />
        <AudioMixer
          audio={episode.audio}
          cues={cues}
          sfxTriggers={timeline.sfxTriggers}
          fps={timeline.fps}
        />
      </CameraStage>
    </BrandProvider>
  );
};
