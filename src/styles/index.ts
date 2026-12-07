import {
  VisualStylePresetSchema,
  type VisualStyleId,
  type VisualStylePreset,
} from '../schema/style.schema.js';

export const VISUAL_STYLE_PRESETS: Readonly<Record<VisualStyleId, VisualStylePreset>> = {
  'neo-window': VisualStylePresetSchema.parse({
    id: 'neo-window',
    displayName: 'Neo Window (Motion UI)',
    summary:
      'Persistent top window bar with creator handle, tactile bordered cards with offset shadow, steppers, and diagonal slash wipes.',
    bestFor:
      'Tutorials, step-by-step explainers, financial/AI concepts, workflows, and SaaS affiliate funnels.',
    topChrome: 'window-bar',
    cardTreatment: 'hard-shadow',
    captionTreatment: 'neo-pill',
    transitionStyle: 'diagonal-wipe',
    align: 'left',
  }),
  'clean-showcase': VisualStylePresetSchema.parse({
    id: 'clean-showcase',
    displayName: 'Clean Showcase (Editorial Centered)',
    summary:
      'Symmetric centered editorial composition, refined soft-elevation showcase frames, progress dots, floating pill captions, and comment-reply CTA.',
    bestFor:
      'Product comparisons, gadget or skincare curations, and trust-first Link Bio showcases.',
    topChrome: 'minimal-rail',
    cardTreatment: 'soft-elevated',
    captionTreatment: 'floating-pill',
    transitionStyle: 'soft-slide',
    align: 'center',
  }),
  'punchy-kinetic': VisualStylePresetSchema.parse({
    id: 'punchy-kinetic',
    displayName: 'Punchy Kinetic (Fast Pop-Out)',
    summary:
      'High-energy accent-striped cards, bouncing numbered step badges, tilted pop-out stamps, and bold 1 to 3 word snappy captions.',
    bestFor:
      'Fast 15 to 25 second hooks, myth vs fact, rapid product spotlights, and ToFu reach growth.',
    topChrome: 'badge-bar',
    cardTreatment: 'accent-stripe',
    captionTreatment: 'punchy-pop',
    transitionStyle: 'snap-zoom',
    align: 'left',
  }),
};

export function listVisualStyleIds(): VisualStyleId[] {
  return Object.keys(VISUAL_STYLE_PRESETS) as VisualStyleId[];
}

export function getVisualStylePreset(id: VisualStyleId): VisualStylePreset {
  return VISUAL_STYLE_PRESETS[id];
}
