import React from 'react';
import { Img, useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { enterSpring } from '../motion/springs.js';

export interface ProductFrameProps {
  src: string;
  alt: string;
  captionLabel?: string;
  height?: number;
  delayFrames?: number;
}

export const ProductFrame: React.FC<ProductFrameProps> = ({
  src,
  alt,
  captionLabel,
  height = 420,
  delayFrames = 0,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames,
  });

  return (
    <div
      style={{
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 12,
        opacity: appear,
        transform: `translateY(${(1 - appear) * 24}px)`,
      }}
    >
      <div
        style={{
          width: '100%',
          height,
          backgroundColor: brand.colors.surface,
          border: `1px solid ${brand.colors.inkPrimary}20`,
          borderRadius: 14,
          padding: 20,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          overflow: 'hidden',
        }}
      >
        {/* COMP-004: objectFit contain preserves true physical product proportions without warping. */}
        <Img
          src={src}
          alt={alt}
          style={{
            maxWidth: '100%',
            maxHeight: '100%',
            objectFit: 'contain',
          }}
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
