import { z } from 'zod';
import { validateBrandContrast } from './contrast.js';
import { findEmDashes } from './hygiene.js';

export const HexColorSchema = z
  .string()
  .regex(/^#[0-9A-Fa-f]{6}$/, 'Color must be a 6-digit hex value like #14532D');

export const BrandIdSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Brand ID must be lowercase kebab-case');

export const BrandDesignDialsSchema = z.object({
  designVariance: z.number().int().min(4).max(7),
  motionIntensity: z.number().int().min(5).max(8),
  visualDensity: z.number().int().min(3).max(5),
});

export const BrandColorsSchema = z.object({
  canvas: HexColorSchema,
  surface: HexColorSchema,
  inkPrimary: HexColorSchema,
  inkSecondary: HexColorSchema,
  accentPrimary: HexColorSchema,
  accentSecondary: HexColorSchema,
  positive: HexColorSchema,
  danger: HexColorSchema,
});

export const BrandTypographySchema = z.object({
  displayFont: z.string().min(1),
  bodyFont: z.string().min(1),
  monoFont: z.string().min(1),
});

export const BrandMotionProfileSchema = z.enum(['editorial', 'snappy', 'kinetic']);
export const BrandTransitionStyleSchema = z.enum([
  'camera-pan',
  'scale-through',
  'wipe-mask',
  'cut-on-beat',
]);
export const BrandAtmosphereSchema = z.enum([
  'matte',
  'paper-grain',
  'subtle-grid',
  'editorial-gradient',
]);

export const WatermarkModeSchema = z.enum(['scene-shift', 'corner-safe', 'off']);

export const BrandWatermarkSchema = z.object({
  mode: WatermarkModeSchema.default('scene-shift'),
  opacity: z.number().min(0.15).max(0.65).default(0.38),
  label: z.string().min(1).max(32).optional(),
});

export const BrandPackSchema = z
  .object({
    id: BrandIdSchema,
    displayName: z.string().min(1).max(60),
    niche: z.string().min(1).max(120),
    channelHandle: z
      .string()
      .regex(/^@[A-Za-z0-9._-]+$/, 'Channel handle must start with @')
      .optional(),
    designDials: BrandDesignDialsSchema,
    colors: BrandColorsSchema,
    typography: BrandTypographySchema,
    motion: z.object({
      profile: BrandMotionProfileSchema,
      defaultTransition: BrandTransitionStyleSchema,
    }),
    atmosphere: BrandAtmosphereSchema,
    watermark: BrandWatermarkSchema.default({
      mode: 'scene-shift',
      opacity: 0.38,
    }),
    defaultDisclosureLabel: z.string().min(1).max(40),
  })
  .superRefine((brand, ctx) => {
    const contrast = validateBrandContrast(brand.colors);
    for (const violation of contrast.violations) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['colors'],
        message: `WCAG AA contrast failed for ${violation.pair}: ${violation.ratio}:1 (minimum ${violation.required}:1)`,
      });
    }

    for (const hitPath of findEmDashes(brand)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['brand'],
        message: `Em dash character is forbidden at ${hitPath}`,
      });
    }
  });

export type BrandPack = z.infer<typeof BrandPackSchema>;
export type BrandMotionProfile = z.infer<typeof BrandMotionProfileSchema>;
export type BrandAtmosphere = z.infer<typeof BrandAtmosphereSchema>;
export type WatermarkMode = z.infer<typeof WatermarkModeSchema>;
export type BrandWatermark = z.infer<typeof BrandWatermarkSchema>;
