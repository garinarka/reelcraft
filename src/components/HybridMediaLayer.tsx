import React from 'react';
import { AbsoluteFill, Img, OffthreadVideo, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { ProductFrame } from './ProductFrame.js';

export interface HybridMediaProps {
  type: 'image' | 'video';
  src: string;
  layout?: 'inset' | 'backdrop';
  fit?: 'contain' | 'cover';
  startFromSec?: number;
  muted?: boolean;
  captionLabel?: string;
  height?: number;
}

export const HybridMediaLayer: React.FC<HybridMediaProps> = ({
  type,
  src,
  layout = 'inset',
  fit = 'contain',
  startFromSec = 0,
  muted = true,
  captionLabel,
  height = 420,
}) => {
  const brand = useBrand();
  const { fps } = useVideoConfig();
  const startFromFrames = Math.max(0, Math.round(startFromSec * fps));

  if (layout === 'backdrop') {
    return (
      <AbsoluteFill style={{ zIndex: 0 }}>
        {type === 'video' ? (
          <OffthreadVideo
            src={src}
            startFrom={startFromFrames}
            muted={muted}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        ) : (
          <Img
            src={src}
            alt={captionLabel ?? 'Episode visual backdrop'}
            style={{ width: '100%', height: '100%', objectFit: 'cover' }}
          />
        )}
        <AbsoluteFill
          style={{
            backgroundColor: brand.colors.canvas,
            opacity: 0.72,
          }}
        />
      </AbsoluteFill>
    );
  }

  if (type === 'image') {
    return (
      <ProductFrame
        src={src}
        alt={captionLabel ?? 'Product visual'}
        captionLabel={captionLabel}
        height={height}
      />
    );
  }

  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div
        style={{
          width: '100%',
          height,
          backgroundColor: brand.colors.surface,
          border: `1px solid ${brand.colors.inkPrimary}20`,
          borderRadius: 14,
          overflow: 'hidden',
        }}
      >
        <OffthreadVideo
          src={src}
          startFrom={startFromFrames}
          muted={muted}
          style={{ width: '100%', height: '100%', objectFit: fit }}
        />
      </div>
      {captionLabel ? (
        <span
          style={{
            fontFamily: brand.typography.monoFont,
            fontSize: 24,
            color: brand.colors.inkSecondary,
          }}
        >
          {captionLabel}
        </span>
      ) : null}
    </div>
  );
};
