import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { getWatermarkAnchor } from '../motion/safe-zone.js';
import { enterSpring } from '../motion/springs.js';
import type { WatermarkMode } from '../schema/brand.schema.js';

export interface CreatorWatermarkProps {
  sceneIndex?: number;
  modeOverride?: WatermarkMode;
  labelOverride?: string;
  reserveTopChrome?: boolean;
}

export const CreatorWatermark: React.FC<CreatorWatermarkProps> = ({
  sceneIndex = 0,
  modeOverride,
  labelOverride,
  reserveTopChrome = false,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mode = modeOverride ?? brand.watermark.mode;
  const anchor = getWatermarkAnchor(mode, sceneIndex, reserveTopChrome);
  if (!anchor) {
    return null;
  }

  const label =
    labelOverride ?? brand.watermark.label ?? brand.channelHandle ?? brand.displayName;
  if (!label.trim()) {
    return null;
  }

  const appear = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames: 2,
  });

  const translateY = (1 - appear) * 8;
  const positionStyle: React.CSSProperties =
    anchor.align === 'left'
      ? { left: anchor.x, textAlign: 'left' }
      : { left: anchor.x, transform: `translate(-100%, ${translateY}px)`, textAlign: 'right' };

  return (
    <div
      data-watermark-slot={anchor.slot}
      style={{
        position: 'absolute',
        top: anchor.y,
        zIndex: 40,
        pointerEvents: 'none',
        opacity: brand.watermark.opacity * appear,
        transform: anchor.align === 'left' ? `translateY(${translateY}px)` : undefined,
        ...positionStyle,
      }}
    >
      <span
        style={{
          fontFamily: brand.typography.monoFont,
          fontSize: 22,
          fontWeight: 600,
          letterSpacing: '0.03em',
          color: brand.colors.inkPrimary,
          whiteSpace: 'nowrap',
        }}
      >
        {label}
      </span>
    </div>
  );
};
