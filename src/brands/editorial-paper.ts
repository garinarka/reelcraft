import { BrandPackSchema, type BrandPack } from '../schema/brand.schema.js';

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
    displayFont: 'Fraunces, Georgia, Cambria, serif',
    bodyFont: 'Plus Jakarta Sans, Inter, system-ui, sans-serif',
    monoFont: 'JetBrains Mono, ui-monospace, monospace',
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
