import React from 'react';
import { AbsoluteFill, random, useCurrentFrame } from 'remotion';
import { SERIAL_PALETTE } from '../theme.js';

export interface GlitchSlice {
  topPct: number;
  heightPx: number;
  offsetX: number;
  color: string;
  opacity: number;
}

export function computeGlitchSlices(
  frame: number,
  seedPrefix: string,
  intensity: number,
  redDominant: boolean,
): GlitchSlice[] {
  if (intensity <= 0.01) {
    return [];
  }

  const sliceCount = Math.max(2, Math.round(4 + intensity * 6));
  const slices: GlitchSlice[] = [];

  for (let i = 0; i < sliceCount; i += 1) {
    const base = `${seedPrefix}-f${frame}-s${i}`;
    const topPct = random(`${base}-top`) * 92;
    const heightPx = 6 + random(`${base}-h`) * (28 * intensity);
    const dir = random(`${base}-dir`) > 0.5 ? 1 : -1;
    const offsetX = dir * (8 + random(`${base}-dx`) * 38 * intensity);
    const useRed = redDominant ? random(`${base}-c`) < 0.72 : random(`${base}-c`) < 0.5;

    slices.push({
      topPct,
      heightPx,
      offsetX,
      color: useRed ? SERIAL_PALETTE.accentDanger : SERIAL_PALETTE.accentNomorA,
      opacity: (0.14 + random(`${base}-o`) * 0.34) * intensity,
    });
  }

  return slices;
}

export interface GlitchOverlayProps {
  intensity: number;
  seedPrefix?: string;
  redDominant?: boolean;
}

export const GlitchOverlay: React.FC<GlitchOverlayProps> = ({
  intensity,
  seedPrefix = 'serial-glitch',
  redDominant = false,
}) => {
  const frame = useCurrentFrame();

  if (intensity <= 0.01) {
    return null;
  }

  const slices = computeGlitchSlices(frame, seedPrefix, intensity, redDominant);
  const redShiftX = (random(`${seedPrefix}-r-${frame}`) - 0.5) * 26 * intensity;
  const cyanShiftX = (random(`${seedPrefix}-c-${frame}`) - 0.5) * 26 * intensity;

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', overflow: 'hidden' }}>
      <AbsoluteFill
        style={{
          backgroundColor: SERIAL_PALETTE.accentDanger,
          opacity: (redDominant ? 0.16 : 0.07) * intensity,
          transform: `translateX(${redShiftX}px)`,
          mixBlendMode: 'screen',
        }}
      />
      <AbsoluteFill
        style={{
          backgroundColor: SERIAL_PALETTE.accentNomorA,
          opacity: (redDominant ? 0.06 : 0.09) * intensity,
          transform: `translateX(${cyanShiftX}px)`,
          mixBlendMode: 'screen',
        }}
      />

      {slices.map((slice, idx) => (
        <div
          key={idx}
          style={{
            position: 'absolute',
            left: 0,
            right: 0,
            top: `${slice.topPct}%`,
            height: slice.heightPx,
            backgroundColor: slice.color,
            opacity: slice.opacity,
            transform: `translateX(${slice.offsetX}px)`,
          }}
        />
      ))}

      {/* Subtle horizontal scanline interference active only during supernatural glitch beats. */}
      <AbsoluteFill
        style={{
          backgroundImage:
            'repeating-linear-gradient(0deg, rgba(245,247,250,0.06) 0px, rgba(245,247,250,0.06) 2px, transparent 2px, transparent 6px)',
          opacity: 0.45 * intensity,
        }}
      />
    </AbsoluteFill>
  );
};
