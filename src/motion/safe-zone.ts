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

// Two-band L-shaped model matching real TikTok/Reels/Shorts overlays:
// upper half stays symmetric (56px edges), lower half reserves 180px for the right action rail.
export const SAFE_BANDS = {
  topUnsafeHeight: 220,
  bottomUnsafeTop: 1440,
  rightRailTop: 840,
  rightRailWidth: 180,
  upper: {
    left: 56,
    right: 1024,
    top: 220,
    bottom: 840,
    width: 968,
    height: 620,
  },
  lower: {
    left: 56,
    right: 900,
    top: 840,
    bottom: 1440,
    width: 844,
    height: 600,
  },
  trueCenter: {
    left: 180,
    right: 900,
    width: 720,
    centerX: 540,
  },
} as const;

// 24px inner bleed guarantees camera scale (<=1.018) and pan (<=8px) never cross SAFE_ZONE.
export const STAGE_INSET = 24;

export const STAGE_INNER = {
  left: SAFE_ZONE.left + STAGE_INSET,
  right: SAFE_ZONE.right - STAGE_INSET,
  top: 344,
  bottom: 1140,
  width: SAFE_ZONE.width - STAGE_INSET * 2,
  height: 796,
} as const;

export const TOP_CHROME_BAND = {
  left: SAFE_ZONE.left + 8,
  top: SAFE_ZONE.top + 14,
  width: SAFE_ZONE.width - 16,
  height: 68,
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
  { slot: 'top-left', x: SAFE_ZONE.left + 8, y: 248, align: 'left' },
  { slot: 'top-right', x: SAFE_ZONE.right - 8, y: 248, align: 'right' },
  { slot: 'above-caption-right', x: SAFE_ZONE.right - 8, y: 1152, align: 'right' },
] as const;

export function getWatermarkAnchor(
  mode: WatermarkMode,
  sceneIndex: number,
  reserveTopChrome = false,
): WatermarkAnchor | null {
  if (mode === 'off') {
    return null;
  }
  if (reserveTopChrome) {
    return WATERMARK_ANCHORS[2]!;
  }
  if (mode === 'corner-safe') {
    return WATERMARK_ANCHORS[0]!;
  }
  const normalizedIndex = Math.abs(Math.trunc(sceneIndex)) % WATERMARK_ANCHORS.length;
  return WATERMARK_ANCHORS[normalizedIndex]!;
}
