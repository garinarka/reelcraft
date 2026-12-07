import type { WatermarkMode } from '../schema/brand.schema.js';

export const CANVAS = {
  width: 1080,
  height: 1920,
} as const;

// Intersection of TikTok, IG Reels, YouTube Shorts, and Shopee Video safe HUD boundaries.
export const SAFE_ZONE = {
  left: 64,
  right: 920,
  top: 240,
  bottom: 1440,
  width: 856,
  height: 1200,
} as const;

export const STAGE_BANDS = {
  header: { top: 260, bottom: 340, height: 80 },
  main: { top: 360, bottom: 1140, height: 780 },
  watermarkRail: { top: 1144, bottom: 1184, height: 40 },
  caption: { top: 1190, bottom: 1390, height: 200 },
  disclosure: { top: 1400, bottom: 1435, height: 35 },
} as const;

export type WatermarkSlotName = 'top-left' | 'top-right' | 'above-caption-right';

export interface WatermarkAnchor {
  slot: WatermarkSlotName;
  x: number;
  y: number;
  align: 'left' | 'right';
}

export const WATERMARK_ANCHORS: readonly WatermarkAnchor[] = [
  { slot: 'top-left', x: SAFE_ZONE.left, y: 248, align: 'left' },
  { slot: 'top-right', x: SAFE_ZONE.right - 8, y: 248, align: 'right' },
  { slot: 'above-caption-right', x: SAFE_ZONE.right - 8, y: 1152, align: 'right' },
] as const;

export function getWatermarkAnchor(
  mode: WatermarkMode,
  sceneIndex: number,
): WatermarkAnchor | null {
  if (mode === 'off') {
    return null;
  }
  if (mode === 'corner-safe') {
    return WATERMARK_ANCHORS[0]!;
  }
  const normalizedIndex = Math.abs(Math.trunc(sceneIndex)) % WATERMARK_ANCHORS.length;
  return WATERMARK_ANCHORS[normalizedIndex]!;
}
