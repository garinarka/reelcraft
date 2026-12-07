import { BrandPackSchema, type BrandPack } from '../schema/brand.schema.js';

export const studioSlateBrand: BrandPack = BrandPackSchema.parse({
  id: 'studio-slate',
  displayName: 'Studio Slate',
  niche: 'Komparasi gadget, tech setup, produktivitas, dan AI tools',
  channelHandle: '@speklab.id',
  designDials: {
    designVariance: 6,
    motionIntensity: 7,
    visualDensity: 4,
  },
  colors: {
    canvas: '#111317',
    surface: '#1C2026',
    inkPrimary: '#F4F4F5',
    inkSecondary: '#A1A1AA',
    accentPrimary: '#2563EB',
    accentSecondary: '#EA580C',
    positive: '#22C55E',
    danger: '#EF4444',
  },
  typography: {
    displayFont: 'Space Grotesk, Inter, system-ui, sans-serif',
    bodyFont: 'Inter, Plus Jakarta Sans, system-ui, sans-serif',
    monoFont: 'JetBrains Mono, ui-monospace, monospace',
  },
  motion: {
    profile: 'snappy',
    defaultTransition: 'wipe-mask',
  },
  atmosphere: 'subtle-grid',
  watermark: {
    mode: 'scene-shift',
    opacity: 0.36,
  },
  defaultDisclosureLabel: 'Tautan afiliasi',
});
