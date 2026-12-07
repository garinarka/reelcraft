import { interpolate, spring } from 'remotion';
import type { BrandMotionProfile } from '../schema/brand.schema.js';

export interface SpringPhysicsConfig {
  damping: number;
  stiffness: number;
  mass: number;
}

export const SPRING_PROFILES: Readonly<Record<BrandMotionProfile, SpringPhysicsConfig>> = {
  editorial: { damping: 20, stiffness: 140, mass: 0.9 },
  snappy: { damping: 16, stiffness: 220, mass: 0.8 },
  kinetic: { damping: 13, stiffness: 260, mass: 0.75 },
};

export function staggerFrame(layerIndex: number, stepFrames = 4): number {
  return Math.max(0, Math.trunc(layerIndex) * stepFrames);
}

export function enterSpring(params: {
  frame: number;
  fps: number;
  profile: BrandMotionProfile;
  delayFrames?: number;
}): number {
  const { frame, fps, profile, delayFrames = 0 } = params;
  return spring({
    frame: Math.max(0, frame - delayFrames),
    fps,
    config: SPRING_PROFILES[profile],
  });
}

export function exitFactor(params: {
  frame: number;
  durationInFrames: number;
  exitFrames?: number;
}): number {
  const { frame, durationInFrames, exitFrames = 8 } = params;
  const startExit = Math.max(0, durationInFrames - exitFrames);
  if (frame < startExit) {
    return 1;
  }
  return interpolate(frame, [startExit, durationInFrames], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
}
