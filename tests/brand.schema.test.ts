import { describe, expect, it } from 'vitest';
import {
  BrandPackSchema,
  getContrastRatio,
  validateBrandContrast,
} from '../src/schema/index.js';

function createValidBrandPack() {
  return {
    id: 'editorial-paper',
    displayName: 'Editorial Paper',
    niche: 'Edukasi keuangan, buku, dan self-improvement',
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
      displayFont: 'Fraunces',
      bodyFont: 'Plus Jakarta Sans',
      monoFont: 'JetBrains Mono',
    },
    motion: {
      profile: 'editorial' as const,
      defaultTransition: 'camera-pan' as const,
    },
    atmosphere: 'paper-grain' as const,
    defaultDisclosureLabel: 'Tautan afiliasi',
  };
}

describe('BrandPackSchema & WCAG AA Contrast', () => {
  it('computes accurate WCAG 2.1 contrast ratios', () => {
    expect(getContrastRatio('#000000', '#FFFFFF')).toBe(21);
    expect(getContrastRatio('#FFFFFF', '#FFFFFF')).toBe(1);
    expect(getContrastRatio('#18181B', '#F7F4EE')).toBeGreaterThan(14);
  });

  it('accepts a compliant light Brand Pack', () => {
    const result = BrandPackSchema.safeParse(createValidBrandPack());
    expect(result.success).toBe(true);
  });

  it('accepts a compliant dark Brand Pack', () => {
    const darkPack = {
      ...createValidBrandPack(),
      id: 'studio-slate',
      displayName: 'Studio Slate',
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
      motion: {
        profile: 'snappy' as const,
        defaultTransition: 'wipe-mask' as const,
      },
      atmosphere: 'subtle-grid' as const,
    };

    expect(BrandPackSchema.safeParse(darkPack).success).toBe(true);
  });

  it('rejects palettes failing WCAG AA 4.5:1 contrast', () => {
    const lowContrast = createValidBrandPack();
    lowContrast.colors.inkSecondary = '#C4C4C4';

    const contrastReport = validateBrandContrast(lowContrast.colors);
    expect(contrastReport.ok).toBe(false);
    expect(contrastReport.violations[0]?.pair).toBe('inkSecondary/canvas');

    const parsed = BrandPackSchema.safeParse(lowContrast);
    expect(parsed.success).toBe(false);
  });

  it('rejects forbidden em dash in Brand Pack metadata', () => {
    const withEmDash = createValidBrandPack();
    withEmDash.niche = 'Edukasi keuangan \u2014 pemula';

    const parsed = BrandPackSchema.safeParse(withEmDash);
    expect(parsed.success).toBe(false);
  });

  it('rejects design dials outside anti-slop bounds', () => {
    const flatPack = createValidBrandPack();
    flatPack.designDials.motionIntensity = 2;

    expect(BrandPackSchema.safeParse(flatPack).success).toBe(false);
  });
});
