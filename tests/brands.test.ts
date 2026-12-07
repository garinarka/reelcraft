import { describe, expect, it } from 'vitest';
import { ensureBrandFontsLoaded } from '../src/brands/fonts.js';
import {
  getBrandPack,
  listBrandPackIds,
  validateAllBrandPacks,
} from '../src/brands/index.js';

describe('Multi-Niche Brand Pack Registry', () => {
  it('registers both MVP reference packs (editorial-paper and studio-slate)', () => {
    const ids = listBrandPackIds();
    expect(ids).toContain('editorial-paper');
    expect(ids).toContain('studio-slate');
  });

  it('passes schema and WCAG AA contrast validation for every registered Brand Pack', () => {
    const results = validateAllBrandPacks();
    expect(results.length).toBeGreaterThanOrEqual(2);
    for (const entry of results) {
      expect(entry.ok).toBe(true);
      expect(entry.errors).toHaveLength(0);
      expect(entry.contrast.ratios.inkPrimaryOnCanvas).toBeGreaterThanOrEqual(4.5);
      expect(entry.contrast.ratios.inkPrimaryOnSurface).toBeGreaterThanOrEqual(4.5);
      expect(entry.contrast.ratios.inkSecondaryOnCanvas).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('resolves known Brand Packs with scene-shift watermark default and throws for unknown IDs', () => {
    const editorial = getBrandPack('editorial-paper');
    expect(editorial.watermark.mode).toBe('scene-shift');
    expect(editorial.channelHandle).toBe('@catatanfinansial');

    const studio = getBrandPack('studio-slate');
    expect(studio.watermark.mode).toBe('scene-shift');
    expect(studio.motion.profile).toBe('snappy');

    expect(() => getBrandPack('non-existent-niche')).toThrow(/Unknown brandId/);
  });

  it('wires canonical Google Fonts stacks and guards offline Node font loading', () => {
    const editorial = getBrandPack('editorial-paper');
    expect(editorial.typography.displayFont).toContain('Fraunces');
    expect(editorial.typography.bodyFont).toContain('Plus Jakarta Sans');
    expect(editorial.typography.monoFont).toContain('JetBrains Mono');

    const studio = getBrandPack('studio-slate');
    expect(studio.typography.displayFont).toContain('Space Grotesk');
    expect(studio.typography.bodyFont).toContain('Inter');
    expect(studio.typography.monoFont).toContain('JetBrains Mono');

    expect(() => ensureBrandFontsLoaded('editorial-paper')).not.toThrow();
    expect(() => ensureBrandFontsLoaded('studio-slate')).not.toThrow();
  });
});
