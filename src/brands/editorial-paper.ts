import { BrandPackSchema, type BrandPack } from '../schema/brand.schema.js';
import { BRAND_FONT_STACKS } from './fonts.js';

export const editorialPaperBrand: BrandPack = BrandPackSchema.parse({
  id: 'editorial-paper',
  displayName: 'Editorial Paper',
  niche: 'Edukasi keuangan, ringkasan buku, dan pengembangan diri',
  channelHandle: '@catatanfinansial',
  designDials: {
    designVariance: 6,
    motionIntensity: 6,
    visualDensity: 4,
  },
  colors: {
    canvas: '#F7F4EE',
    surface: '#FFFFFF',
    inkPrimary: '#18181B',
    inkSecondary: '#52525B',
    accentPrimary: '#14532D',
    accentSecondary: '#B45309',
    positive: '#15803D',
    danger: '#B91C1C',
  },
  typography: {
    displayFont: BRAND_FONT_STACKS.fraunces,
    bodyFont: BRAND_FONT_STACKS.plusJakartaSans,
    monoFont: BRAND_FONT_STACKS.jetBrainsMono,
  },
  motion: {
    profile: 'editorial',
    defaultTransition: 'camera-pan',
  },
  atmosphere: 'paper-grain',
  watermark: {
    mode: 'scene-shift',
    opacity: 0.38,
  },
  defaultDisclosureLabel: 'Tautan afiliasi',
});
