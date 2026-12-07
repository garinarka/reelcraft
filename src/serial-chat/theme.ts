import { BRAND_FONT_STACKS } from '../brands/fonts.js';
import { SAFE_ZONE } from '../motion/safe-zone.js';

export const SERIAL_PALETTE = {
  bg: '#0B0D12',
  bgBlackout: '#000000',
  surfaceChrome: '#121620',
  bubbleIncoming: '#1E2330',
  bubbleIncomingBorder: '#2D3548',
  bubbleOutgoing: '#2B6CFF',
  accentNomorA: '#22D3EE',
  accentDanger: '#FF3B4E',
  textPrimary: '#F5F7FA',
  textMuted: '#A3AEBF',
  subtitleBackdrop: 'rgba(11, 13, 18, 0.88)',
} as const;

export const SERIAL_FONTS = {
  sans: BRAND_FONT_STACKS.inter,
  mono: BRAND_FONT_STACKS.jetBrainsMono,
} as const;

// Strictly inside Reelcraft Universal Safe Zone (x: 64..920, y: 240..1440),
// which also exceeds the script minimum (150px top, 320px bottom).
export const SERIAL_SAFE_BOUNDS = {
  left: SAFE_ZONE.left,
  right: SAFE_ZONE.right,
  top: SAFE_ZONE.top,
  bottom: SAFE_ZONE.bottom,
  width: SAFE_ZONE.width,
  height: SAFE_ZONE.height,
  headerTop: SAFE_ZONE.top + 8,
  chatTop: SAFE_ZONE.top + 108,
  chatBottom: 1170,
  subtitleTop: 1188,
  subtitleBottom: 1412,
} as const;
