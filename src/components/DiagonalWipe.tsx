import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import type { VisualStyleId } from '../schema/style.schema.js';

export interface DiagonalWipeProps {
  visualStyle: VisualStyleId;
  durationFrames?: number;
}

export const DiagonalWipe: React.FC<DiagonalWipeProps> = ({
  visualStyle,
  durationFrames = 10,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();

  if (visualStyle !== 'neo-window' || frame >= durationFrames) {
    return null;
  }

  const sweep = interpolate(frame, [0, durationFrames], [-125, 135], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 55, overflow: 'hidden' }}>
      <div
        style={{
          position: 'absolute',
          top: '-15%',
          left: 0,
          width: '140%',
          height: '130%',
          backgroundColor: brand.colors.accentPrimary,
          transform: `translateX(${sweep.toFixed(1)}%) skewX(-14deg)`,
          borderLeft: `18px solid ${brand.colors.accentSecondary}`,
          opacity: 0.92,
        }}
      />
    </AbsoluteFill>
  );
};
