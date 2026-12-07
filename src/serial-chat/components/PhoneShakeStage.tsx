import React from 'react';
import { AbsoluteFill, interpolate, random, useCurrentFrame, useVideoConfig } from 'remotion';

export interface PhoneShakeStageProps {
  shakeFrames: number[];
  vignetteLevel: number;
  totalFrames: number;
  children: React.ReactNode;
}

export const PhoneShakeStage: React.FC<PhoneShakeStageProps> = ({
  shakeFrames,
  vignetteLevel,
  totalFrames,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Compute deterministic phone vibration burst around vibrate SFX events.
  let shakeAmplitude = 0;
  for (const sf of shakeFrames) {
    const dt = frame - sf;
    const durationFrames = Math.round(0.32 * fps);
    if (dt >= 0 && dt < durationFrames) {
      const decay = 1 - dt / durationFrames;
      shakeAmplitude = Math.max(shakeAmplitude, decay * 11);
    }
  }

  const shakeX =
    shakeAmplitude > 0.1
      ? (random(`shake-x-${frame}`) - 0.5) * 2 * shakeAmplitude
      : 0;
  const shakeY =
    shakeAmplitude > 0.1
      ? (random(`shake-y-${frame}`) - 0.5) * 2 * shakeAmplitude * 0.55
      : 0;

  // Gentle anti-still-frame thriller breathing drift across the composition.
  const driftScale = interpolate(frame, [0, totalFrames], [1.0, 1.016], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Progressive vignette darkens subtly toward the cliffhanger.
  const dynamicVignette = Math.min(
    0.88,
    vignetteLevel + interpolate(frame, [0, totalFrames], [0, 0.24], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  return (
    <AbsoluteFill style={{ overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          transform: `translate(${shakeX.toFixed(2)}px, ${shakeY.toFixed(2)}px) scale(${driftScale.toFixed(4)})`,
          transformOrigin: '50% 45%',
        }}
      >
        {children}
      </AbsoluteFill>

      {/* Dark vignette perimeter thickens progressively through the episode */}
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: `radial-gradient(ellipse at 50% 44%, rgba(11, 13, 18, 0) 42%, rgba(0, 0, 0, ${dynamicVignette.toFixed(2)}) 100%)`,
        }}
      />
    </AbsoluteFill>
  );
};
