import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  buildEpisodeTimeline,
  getActiveCameraMove,
  getActiveSceneIndex,
} from '../src/motion/timeline.js';
import { EpisodeSchema } from '../src/schema/index.js';

function loadSample(id: string) {
  const filePath = path.resolve(process.cwd(), 'content', 'samples', id, 'episode.json');
  return EpisodeSchema.parse(JSON.parse(fs.readFileSync(filePath, 'utf8')));
}

describe('Episode Timeline & Scene Index Progression', () => {
  it('computes exact contiguous frame windows and SFX triggers for explainer sample', () => {
    const episode = loadSample('2026-12-dana-darurat-dasar');
    const timeline = buildEpisodeTimeline(episode);

    expect(timeline.hookWindow.startFrame).toBe(0);
    expect(timeline.sceneWindows[0]?.startFrame).toBe(timeline.hookWindow.endFrame);
    expect(timeline.ctaWindow.startFrame).toBe(
      timeline.sceneWindows[timeline.sceneWindows.length - 1]?.endFrame,
    );
    expect(timeline.totalFrames).toBe(timeline.ctaWindow.endFrame);
    expect(timeline.sfxTriggers.length).toBeGreaterThanOrEqual(4);
  });

  it('advances activeSceneIndex and cameraMove cleanly across hook, scenes, and CTA', () => {
    const episode = loadSample('2026-12-tws-200k-compare');
    const timeline = buildEpisodeTimeline(episode);

    expect(getActiveSceneIndex(0, timeline)).toBe(0);
    expect(getActiveCameraMove(0, timeline)).toBe('push-in');

    const firstScene = timeline.sceneWindows[0]!;
    expect(getActiveSceneIndex(firstScene.startFrame, timeline)).toBe(1);

    const secondScene = timeline.sceneWindows[1]!;
    expect(getActiveSceneIndex(secondScene.startFrame, timeline)).toBe(2);
    expect(getActiveCameraMove(secondScene.startFrame, timeline)).toBe('pan-right');

    expect(getActiveSceneIndex(timeline.ctaWindow.startFrame, timeline)).toBe(
      timeline.sceneWindows.length + 1,
    );
    expect(getActiveCameraMove(timeline.ctaWindow.startFrame, timeline)).toBe('steady-drift');
  });

  it('extends only the final content scene (+0.3s breathing room) when audioDurationSec exceeds planned duration', () => {
    const episode = loadSample('2026-12-dana-darurat-dasar');
    const baseTimeline = buildEpisodeTimeline(episode);
    const fps = episode.canvas.fps;
    const baseSec = baseTimeline.totalFrames / fps;

    // Shorter VO stays identical to planned scene timeline.
    const shortVoTimeline = buildEpisodeTimeline(episode, baseSec - 2.0);
    expect(shortVoTimeline.totalFrames).toBe(baseTimeline.totalFrames);

    // Longer VO extends only the last content scene and shifts CTA smoothly.
    const longAudioSec = baseSec + 4.0;
    const extended = buildEpisodeTimeline(episode, longAudioSec);
    const expectedMinFrames = Math.round((longAudioSec + 0.3) * fps);

    expect(extended.totalFrames).toBe(expectedMinFrames);
    expect(extended.hookWindow).toEqual(baseTimeline.hookWindow);
    expect(extended.sceneWindows[0]).toEqual(baseTimeline.sceneWindows[0]);

    const baseLast = baseTimeline.sceneWindows[baseTimeline.sceneWindows.length - 1]!;
    const extLast = extended.sceneWindows[extended.sceneWindows.length - 1]!;
    expect(extLast.startFrame).toBe(baseLast.startFrame);
    expect(extLast.durationInFrames).toBeGreaterThan(baseLast.durationInFrames);
    expect(extended.ctaWindow.startFrame).toBe(extLast.endFrame);
    expect(extended.ctaWindow.durationInFrames).toBe(baseTimeline.ctaWindow.durationInFrames);
    expect(extended.totalFrames).toBe(extended.ctaWindow.endFrame);
  });

  it('ignores non-positive or non-finite audioDurationSec safely', () => {
    const episode = loadSample('2026-12-dana-darurat-dasar');
    const base = buildEpisodeTimeline(episode);

    expect(buildEpisodeTimeline(episode, undefined).totalFrames).toBe(base.totalFrames);
    expect(buildEpisodeTimeline(episode, 0).totalFrames).toBe(base.totalFrames);
    expect(buildEpisodeTimeline(episode, -5).totalFrames).toBe(base.totalFrames);
    expect(buildEpisodeTimeline(episode, Number.NaN).totalFrames).toBe(base.totalFrames);
  });
});
