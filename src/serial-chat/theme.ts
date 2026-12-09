import { BRAND_FONT_STACKS } from '../brands/fonts.js';
import { CANVAS, SAFE_BANDS } from '../motion/safe-zone.js';

export const SERIAL_PALETTE = {
  bg: '#0B0D12',
  bgBlackout: '#000000',
  surfaceChrome: '#121620',
  bubbleIncoming: '#1E2330',
  bubbleIncomingBorder: '#2D3548',
  bubbleOutgoing: '#2B6CFF',
  accentNomorA: '#22D3EE',
  accentDanger: '#FF3B4E',
  // Lighter danger tint passes >= 4.5:1 AA on #1E2330 cards for smaller metadata labels.
  accentDangerText: '#FF6B7A',
  textPrimary: '#F5F7FA',
  textMuted: '#A3AEBF',
  subtitleBackdrop: 'rgba(11, 13, 18, 0.9)',
} as const;

export const SERIAL_FONTS = {
  sans: BRAND_FONT_STACKS.inter,
  mono: BRAND_FONT_STACKS.jetBrainsMono,
} as const;

// Two-band L-shaped geometry: symmetric upper band (56px edges) above right action rail,
// lower band clears 180px on the right, and centered overlays lock to true screen center (x = 540).
export const SERIAL_SAFE_BOUNDS = {
  canvasWidth: CANVAS.width,
  upperLeft: SAFE_BANDS.upper.left,
  upperRight: SAFE_BANDS.upper.right,
  upperWidth: SAFE_BANDS.upper.width,
  lowerLeft: SAFE_BANDS.lower.left,
  lowerRight: SAFE_BANDS.lower.right,
  lowerWidth: SAFE_BANDS.lower.width,
  rightRailTop: SAFE_BANDS.rightRailTop,
  rightRailClearance: SAFE_BANDS.upper.right - SAFE_BANDS.lower.right,
  centerLeft: SAFE_BANDS.trueCenter.left,
  centerWidth: SAFE_BANDS.trueCenter.width,
  top: SAFE_BANDS.upper.top,
  bottom: SAFE_BANDS.lower.bottom,
  height: SAFE_BANDS.lower.bottom - SAFE_BANDS.upper.top,
  headerTop: SAFE_BANDS.upper.top + 8,
  contactHeaderTop: SAFE_BANDS.upper.top + 84,
  chatFeedTop: SAFE_BANDS.upper.top + 206,
  chatBottom: 1168,
  subtitleTop: 1188,
  subtitleBottom: 1416,
} as const;
