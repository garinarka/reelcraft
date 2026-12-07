import type { Episode, SceneBeat } from '../schema/episode.schema.js';

export interface FrameWindow {
  id: string;
  startFrame: number;
  durationInFrames: number;
  endFrame: number;
}

export interface SfxTrigger {
  sfx: Exclude<SceneBeat['sfxOnEnter'], 'none'>;
  fromFrame: number;
}

export interface EpisodeTimeline {
  fps: number;
  hookWindow: FrameWindow;
  sceneWindows: Array<FrameWindow & { scene: SceneBeat; index: number }>;
  ctaWindow: FrameWindow;
  totalFrames: number;
  sfxTriggers: SfxTrigger[];
}

export function secToFrames(seconds: number, fps: number): number {
  return Math.max(1, Math.round(seconds * fps));
}

const AUDIO_BREATHING_ROOM_SEC = 0.3;

export function buildEpisodeTimeline(
  episode: Episode,
  audioDurationSec?: number,
): EpisodeTimeline {
  const fps = episode.canvas.fps;
  const sfxTriggers: SfxTrigger[] = [];

  const hookDuration = secToFrames(episode.hook.durationSec, fps);
  const hookWindow: FrameWindow = {
    id: 'hook',
    startFrame: 0,
    durationInFrames: hookDuration,
    endFrame: hookDuration,
  };

  if (episode.hook.sfxOnEnter !== 'none') {
    sfxTriggers.push({ sfx: episode.hook.sfxOnEnter, fromFrame: 0 });
  }

  const baseSceneDurations = episode.scenes.map((scene) => secToFrames(scene.durationSec, fps));
  const ctaDuration = secToFrames(episode.affiliateOffer.ctaDurationSec, fps);
  const plannedTotalFrames =
    hookDuration + baseSceneDurations.reduce((sum, frames) => sum + frames, 0) + ctaDuration;

  let extraFrames = 0;
  if (
    typeof audioDurationSec === 'number' &&
    Number.isFinite(audioDurationSec) &&
    audioDurationSec > 0
  ) {
    const minFramesForAudio = secToFrames(audioDurationSec + AUDIO_BREATHING_ROOM_SEC, fps);
    if (minFramesForAudio > plannedTotalFrames) {
      extraFrames = minFramesForAudio - plannedTotalFrames;
    }
  }

  let cursor = hookWindow.endFrame;
  const sceneWindows: Array<FrameWindow & { scene: SceneBeat; index: number }> = [];

  episode.scenes.forEach((scene, index) => {
    const isFinalScene = index === episode.scenes.length - 1;
    // Absorb extra VO duration on the final content beat so speech is never clipped before CTA.
    const durationInFrames = (baseSceneDurations[index] ?? 1) + (isFinalScene ? extraFrames : 0);
    const startFrame = cursor;
    const endFrame = startFrame + durationInFrames;
    sceneWindows.push({
      id: scene.id,
      startFrame,
      durationInFrames,
      endFrame,
      scene,
      index,
    });
    if (scene.sfxOnEnter !== 'none') {
      sfxTriggers.push({ sfx: scene.sfxOnEnter, fromFrame: startFrame });
    }
    cursor = endFrame;
  });

  const ctaWindow: FrameWindow = {
    id: 'cta',
    startFrame: cursor,
    durationInFrames: ctaDuration,
    endFrame: cursor + ctaDuration,
  };

  return {
    fps,
    hookWindow,
    sceneWindows,
    ctaWindow,
    totalFrames: ctaWindow.endFrame,
    sfxTriggers,
  };
}

export function getActiveSceneIndex(frame: number, timeline: EpisodeTimeline): number {
  if (frame < timeline.hookWindow.endFrame) {
    return 0;
  }
  for (const win of timeline.sceneWindows) {
    if (frame >= win.startFrame && frame < win.endFrame) {
      return win.index + 1;
    }
  }
  return timeline.sceneWindows.length + 1;
}

export function getActiveCameraMove(
  frame: number,
  timeline: EpisodeTimeline,
): SceneBeat['cameraMove'] {
  if (frame < timeline.hookWindow.endFrame) {
    return 'push-in';
  }
  for (const win of timeline.sceneWindows) {
    if (frame >= win.startFrame && frame < win.endFrame) {
      return win.scene.cameraMove;
    }
  }
  return 'steady-drift';
}
