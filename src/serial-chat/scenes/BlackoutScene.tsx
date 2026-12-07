import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SerialScene } from '../../schema/serial-chat.schema.js';
import { SERIAL_PALETTE } from '../theme.js';

export interface BlackoutSceneProps {
  scene: SerialScene;
}

export const BlackoutScene: React.FC<BlackoutSceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const startFrame = Math.round(scene.startSec * fps);
  const localSec = (frame - startFrame) / fps;

  // Hold complete pitch blackness for 1 full second before crimson power-recovery flash.
  if (localSec < 1.0) {
    return <AbsoluteFill style={{ backgroundColor: SERIAL_PALETTE.bgBlackout }} />;
  }

  const flashOpacity = interpolate(localSec, [1.0, 1.15, 1.4, 1.7], [0.95, 0.2, 0.55, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: SERIAL_PALETTE.bgBlackout,
        opacity: flashOpacity,
      }}
    />
  );
};
