import { z } from 'zod';

export const VisualStyleIdSchema = z.enum([
  'neo-window',
  'clean-showcase',
  'punchy-kinetic',
]);

export const VisualStylePresetSchema = z.object({
  id: VisualStyleIdSchema,
  displayName: z.string().min(1),
  summary: z.string().min(1),
  bestFor: z.string().min(1),
  topChrome: z.enum(['window-bar', 'minimal-rail', 'badge-bar']),
  cardTreatment: z.enum(['hard-shadow', 'soft-elevated', 'accent-stripe']),
  captionTreatment: z.enum(['neo-pill', 'floating-pill', 'punchy-pop']),
  transitionStyle: z.enum(['diagonal-wipe', 'soft-slide', 'snap-zoom']),
  align: z.enum(['left', 'center']),
});

export type VisualStyleId = z.infer<typeof VisualStyleIdSchema>;
export type VisualStylePreset = z.infer<typeof VisualStylePresetSchema>;
