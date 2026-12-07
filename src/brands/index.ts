import { BrandPackSchema, type BrandPack } from '../schema/brand.schema.js';
import { validateBrandContrast, type BrandContrastReport } from '../schema/contrast.js';
import { editorialPaperBrand } from './editorial-paper.js';
import { studioSlateBrand } from './studio-slate.js';

export const BRAND_PACKS: Readonly<Record<string, BrandPack>> = {
  [editorialPaperBrand.id]: editorialPaperBrand,
  [studioSlateBrand.id]: studioSlateBrand,
};

export function listBrandPackIds(): string[] {
  return Object.keys(BRAND_PACKS);
}

export function getBrandPack(brandId: string): BrandPack {
  const brand = BRAND_PACKS[brandId];
  if (!brand) {
    throw new Error(
      `Unknown brandId "${brandId}". Registered Brand Packs: ${listBrandPackIds().join(', ')}`,
    );
  }
  return brand;
}

export interface BrandValidationEntry {
  id: string;
  ok: boolean;
  contrast: BrandContrastReport;
  errors: string[];
}

export function validateAllBrandPacks(): BrandValidationEntry[] {
  return Object.values(BRAND_PACKS).map((pack) => {
    const parsed = BrandPackSchema.safeParse(pack);
    const contrast = validateBrandContrast(pack.colors);
    const errors: string[] = [];

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        errors.push(`${issue.path.join('.')}: ${issue.message}`);
      }
    }

    return {
      id: pack.id,
      ok: parsed.success && contrast.ok,
      contrast,
      errors,
    };
  });
}

export { editorialPaperBrand, studioSlateBrand };
export { BrandProvider, useBrand } from './BrandContext.js';
