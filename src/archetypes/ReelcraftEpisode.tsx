import React, { useMemo } from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { BrandProvider, getBrandPack } from '../brands/index.js';
import { AudioMixer } from '../components/AudioMixer.js';
import { DynamicCaptions } from '../components/DynamicCaptions.js';
import { TopWindowBar } from '../components/TopWindowBar.js';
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
  audioDurationSec?: number;
  showSafeZone?: boolean;
};

export const ReelcraftEpisode: React.FC<ReelcraftEpisodeProps> = ({
  episode,
  resolvedCaptions,
  audioDurationSec,
  showSafeZone = false,
}) => {
  const brand = useMemo(() => getBrandPack(episode.brandId), [episode.brandId]);
  const timeline = useMemo(
    () => buildEpisodeTimeline(episode, audioDurationSec),
    [episode, audioDurationSec],
  );
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const cues = useMemo(() => {
    if (resolvedCaptions) {
      return resolvedCaptions;
    }
    return episode.captions.source === 'inline' ? episode.captions.cues : [];
  }, [episode.captions, resolvedCaptions]);

  const visualStyle = episode.visualStyle;
  const activeSceneIndex = getActiveSceneIndex(frame, timeline);
  const activeCameraMove = getActiveCameraMove(frame, timeline);
  const progress = Math.min(1, frame / Math.max(1, durationInFrames - 1));
  const usesTopWindowBar = visualStyle === 'neo-window';

  const hudOverlay = (
    <>
      {usesTopWindowBar ? <TopWindowBar topicLabel={episode.hook.kicker} /> : null}
      <DynamicCaptions cues={cues} visualStyle={visualStyle} />
    </>
  );

  return (
    <BrandProvider brand={brand}>
      <CameraStage
        seed={`${episode.id}-${activeSceneIndex}`}
        cameraMove={activeCameraMove}
        sceneIndex={activeSceneIndex}
        episodeProgress={progress}
        showSafeZone={showSafeZone}
        reserveTopChrome={usesTopWindowBar}
        hudOverlay={hudOverlay}
      >
        {episode.archetype === 'explainer-hook' ? (
          <ExplainerHook episode={episode} timeline={timeline} visualStyle={visualStyle} />
        ) : episode.archetype === 'vs-comparison' ? (
          <VsComparison episode={episode} timeline={timeline} visualStyle={visualStyle} />
        ) : (
          <SpecBreakdown episode={episode} timeline={timeline} visualStyle={visualStyle} />
        )}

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
