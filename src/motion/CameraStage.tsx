import React from 'react';
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { CreatorWatermark } from '../components/CreatorWatermark.js';
import { SafeZoneOverlay } from '../components/SafeZoneOverlay.js';
import { SAFE_ZONE } from './safe-zone.js';
import { seededRange } from './seeded-random.js';
import type { BrandAtmosphere } from '../schema/brand.schema.js';
import type { SceneBeat } from '../schema/episode.schema.js';

export type CameraMove = SceneBeat['cameraMove'];

export interface CameraStageProps {
  seed: string;
  cameraMove?: CameraMove;
  sceneIndex?: number;
  episodeProgress?: number;
  showSafeZone?: boolean;
  reserveTopChrome?: boolean;
  hudOverlay?: React.ReactNode;
  children: React.ReactNode;
}

function renderAtmosphere(
  atmosphere: BrandAtmosphere,
  inkPrimary: string,
  accentPrimary: string,
  canvas: string,
): React.ReactNode {
  if (atmosphere === 'matte') {
    return null;
  }

  if (atmosphere === 'subtle-grid') {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          opacity: 0.06,
          backgroundImage: `linear-gradient(to right, ${inkPrimary} 1px, transparent 1px), linear-gradient(to bottom, ${inkPrimary} 1px, transparent 1px)`,
          backgroundSize: '64px 64px',
        }}
      />
    );
  }

  if (atmosphere === 'editorial-gradient') {
    return (
      <AbsoluteFill
        style={{
          pointerEvents: 'none',
          background: `linear-gradient(180deg, ${canvas} 0%, ${accentPrimary}14 100%)`,
        }}
      />
    );
  }

  return (
    <AbsoluteFill
      style={{
        pointerEvents: 'none',
        opacity: 0.06,
        backgroundImage: `linear-gradient(to right, ${inkPrimary} 1px, transparent 1px), linear-gradient(to bottom, ${inkPrimary} 1px, transparent 1px)`,
        backgroundSize: '56px 56px',
      }}
    />
  );
}

export const CameraStage: React.FC<CameraStageProps> = ({
  seed,
  cameraMove = 'push-in',
  sceneIndex = 0,
  episodeProgress,
  showSafeZone = false,
  reserveTopChrome = false,
  hudOverlay,
  children,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();

  const safeDuration = Math.max(1, durationInFrames - 1);
  const progress = Math.min(1, Math.max(0, frame / safeDuration));
  const barProgress = episodeProgress ?? progress;

  const driftBias = seededRange(`${seed}-drift`, -3, 3);

  // Motion amplitude stays strictly below STAGE_INSET (24px) to guarantee zero Safe Zone bleed.
  let scale = 1;
  let translateX = 0;
  let translateY = 0;

  if (cameraMove === 'push-in') {
    scale = interpolate(progress, [0, 1], [1.0, 1.018]);
    translateY = interpolate(progress, [0, 1], [0, -5 + driftBias * 0.4]);
  } else if (cameraMove === 'pull-back') {
    scale = interpolate(progress, [0, 1], [1.018, 1.0]);
    translateY = interpolate(progress, [0, 1], [-4, 3]);
  } else if (cameraMove === 'pan-left') {
    scale = 1.01;
    translateX = interpolate(progress, [0, 1], [7, -7]);
  } else if (cameraMove === 'pan-right') {
    scale = 1.01;
    translateX = interpolate(progress, [0, 1], [-7, 7]);
  } else {
    scale = interpolate(progress, [0, 1], [1.0, 1.012]);
    translateX = interpolate(progress, [0, 1], [-3, 3 + driftBias * 0.4]);
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.colors.canvas,
        color: brand.colors.inkPrimary,
        fontFamily: brand.typography.bodyFont,
        overflow: 'hidden',
      }}
    >
      {renderAtmosphere(
        brand.atmosphere,
        brand.colors.inkPrimary,
        brand.colors.accentPrimary,
        brand.colors.canvas,
      )}

      {/* Camera Layer: strictly clipped inside SAFE_ZONE so scene transforms never bleed over HUD rails. */}
      <div
        style={{
          position: 'absolute',
          left: SAFE_ZONE.left,
          top: SAFE_ZONE.top,
          width: SAFE_ZONE.width,
          height: SAFE_ZONE.height,
          overflow: 'hidden',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            transform: `translate3d(${translateX.toFixed(2)}px, ${translateY.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`,
            transformOrigin: '50% 45%',
          }}
        >
          {children}
        </div>
      </div>

      {/* Static HUD Layer: progress bar, TopWindowBar, DynamicCaptions, CreatorWatermark, SafeZoneOverlay. */}
      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
          height: 3,
          backgroundColor: `${brand.colors.inkPrimary}1F`,
          zIndex: 30,
        }}
      >
        <div
          style={{
            width: `${(Math.min(1, Math.max(0, barProgress)) * 100).toFixed(2)}%`,
            height: '100%',
            backgroundColor: brand.colors.accentPrimary,
          }}
        />
      </div>

      {hudOverlay}

      <CreatorWatermark sceneIndex={sceneIndex} reserveTopChrome={reserveTopChrome} />
      <SafeZoneOverlay visible={showSafeZone} />
    </AbsoluteFill>
  );
};
