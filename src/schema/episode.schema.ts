import { z } from 'zod';
import { BrandIdSchema } from './brand.schema.js';
import { CaptionsBlockSchema } from './caption.schema.js';
import { findEmDashes } from './hygiene.js';
import { VisualStyleIdSchema } from './style.schema.js';

export const EpisodeIdSchema = z
  .string()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Episode ID must be lowercase kebab-case');

export const ArchetypeSchema = z.enum(['explainer-hook', 'vs-comparison', 'spec-breakdown']);
export const CameraMoveSchema = z.enum([
  'push-in',
  'pan-left',
  'pan-right',
  'pull-back',
  'steady-drift',
]);
export const SfxCueSchema = z.enum(['whoosh', 'pop', 'tick', 'riser', 'none']);

export const CanvasSchema = z.object({
  width: z.literal(1080),
  height: z.literal(1920),
  fps: z.union([z.literal(30), z.literal(60)]),
});

export const VoiceoverSourceSchema = z.enum(['human', 'tts', 'hybrid']);
export const VisualSourceSchema = z.enum([
  'code-motion',
  'hybrid-real-footage',
  'ai-assisted',
]);

export const ProvenanceSchema = z
  .object({
    voiceoverSource: VoiceoverSourceSchema,
    ttsProvider: z.string().min(1).nullable(),
    visualSource: VisualSourceSchema,
    productClaimsVerified: z.boolean(),
    notes: z.string().max(300).optional(),
  })
  .superRefine((provenance, ctx) => {
    if (provenance.voiceoverSource !== 'human' && !provenance.ttsProvider) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['ttsProvider'],
        message: 'ttsProvider is required when voiceoverSource is tts or hybrid',
      });
    }
  });

export const HookSchema = z.object({
  durationSec: z.number().min(1.5).max(4.0),
  kicker: z.string().min(1).max(48),
  headline: z.string().min(1).max(65, 'Hook headline must be 65 characters or fewer'),
  highlightWord: z.string().min(1).max(32).optional(),
  sfxOnEnter: SfxCueSchema.default('riser'),
});

export const MediaSlotSchema = z.object({
  type: z.enum(['image', 'video']),
  file: z.string().min(1),
  fit: z.enum(['contain', 'cover']).default('contain'),
  startFromSec: z.number().min(0).optional(),
  muted: z.boolean().default(true),
  captionLabel: z.string().max(48).optional(),
});

const BaseSceneFields = {
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Scene ID must be lowercase kebab-case'),
  durationSec: z.number().min(1.5).max(12.0),
  cameraMove: CameraMoveSchema.default('push-in'),
  sfxOnEnter: SfxCueSchema.default('whoosh'),
  media: MediaSlotSchema.optional(),
};

const ComparisonSideSchema = z.object({
  label: z.string().min(1).max(28),
  valueText: z.string().min(1).max(24),
  score: z.number().min(0).max(100),
});

export const SceneBeatSchema = z.discriminatedUnion('kind', [
  z.object({
    ...BaseSceneFields,
    kind: z.literal('concept-beat'),
    payload: z.object({
      kicker: z.string().min(1).max(40),
      title: z.string().min(1).max(70),
      body: z.string().min(1).max(140),
      highlightStat: z.string().max(24).optional(),
    }),
  }),
  z.object({
    ...BaseSceneFields,
    kind: z.literal('stat-callout'),
    payload: z.object({
      label: z.string().min(1).max(48),
      value: z.string().min(1).max(20),
      unit: z.string().max(20).optional(),
      comparisonNote: z.string().max(90).optional(),
      barPercent: z.number().min(0).max(100).optional(),
    }),
  }),
  z.object({
    ...BaseSceneFields,
    kind: z.literal('bridge-solution'),
    payload: z.object({
      problemSummary: z.string().min(1).max(90),
      solutionLabel: z.string().min(1).max(60),
      keyPoints: z.array(z.string().min(1).max(60)).min(1).max(3),
    }),
  }),
  z.object({
    ...BaseSceneFields,
    kind: z.literal('comparison-row'),
    payload: z.object({
      criterion: z.string().min(1).max(44),
      left: ComparisonSideSchema,
      right: ComparisonSideSchema,
      winner: z.enum(['left', 'right', 'tie']),
    }),
  }),
  z.object({
    ...BaseSceneFields,
    kind: z.literal('verdict-split'),
    payload: z.object({
      leftBestFor: z.string().min(1).max(80),
      rightBestFor: z.string().min(1).max(80),
      honestCaveat: z.string().min(1).max(110),
    }),
  }),
  z.object({
    ...BaseSceneFields,
    kind: z.literal('feature-spotlight'),
    payload: z.object({
      featureTag: z.string().min(1).max(36),
      headline: z.string().min(1).max(70),
      metricText: z.string().max(28).optional(),
      detail: z.string().min(1).max(120),
    }),
  }),
  z.object({
    ...BaseSceneFields,
    kind: z.literal('pros-cons'),
    payload: z.object({
      pros: z.array(z.string().min(1).max(65)).min(1).max(3),
      cons: z.array(z.string().min(1).max(65)).min(1).max(3),
      whoShouldSkip: z.string().min(1).max(100),
    }),
  }),
]);

export const AudioPlanSchema = z
  .object({
    voiceoverFile: z.string().min(1).nullable(),
    voiceoverVolume: z.number().min(0).max(2).default(1.0),
    bgmFile: z.string().min(1).nullable().optional(),
    bgmVolume: z.number().min(0).max(1).default(0.14),
    bgmDuckedVolume: z.number().min(0).max(1).default(0.05),
  })
  .refine((audio) => audio.bgmDuckedVolume <= audio.bgmVolume, {
    message: 'bgmDuckedVolume must not exceed bgmVolume',
    path: ['bgmDuckedVolume'],
  });

export const FunnelStageSchema = z.enum([
  'tofu-education',
  'mofu-comparison',
  'bofu-recommendation',
]);
export const CtaTypeSchema = z.enum([
  'link-bio',
  'keranjang-kuning',
  'comment-keyword',
  'showcase',
  'none',
]);

export const AffiliateOfferSchema = z.object({
  funnelStage: FunnelStageSchema,
  ctaType: CtaTypeSchema,
  ctaDurationSec: z.number().min(2.0).max(6.0).default(3.5),
  ctaHeadline: z.string().min(1).max(65),
  ctaSubtext: z.string().max(70).optional(),
  disclosureText: z.string().max(40).default('Tautan afiliasi'),
  referenceProductName: z.string().min(1).max(80),
});

const ALLOWED_KINDS_BY_ARCHETYPE: Record<
  z.infer<typeof ArchetypeSchema>,
  ReadonlySet<z.infer<typeof SceneBeatSchema>['kind']>
> = {
  'explainer-hook': new Set(['concept-beat', 'stat-callout', 'bridge-solution']),
  'vs-comparison': new Set(['comparison-row', 'verdict-split']),
  'spec-breakdown': new Set(['feature-spotlight', 'pros-cons']),
};

export function computePlannedDurationSec(episode: {
  hook: { durationSec: number };
  scenes: Array<{ durationSec: number }>;
  affiliateOffer: { ctaDurationSec: number };
}): number {
  const scenesTotal = episode.scenes.reduce((sum, scene) => sum + scene.durationSec, 0);
  return Number((episode.hook.durationSec + scenesTotal + episode.affiliateOffer.ctaDurationSec).toFixed(2));
}

export const EpisodeSchema = z
  .object({
    schemaVersion: z.literal('1.0'),
    id: EpisodeIdSchema,
    brandId: BrandIdSchema,
    archetype: ArchetypeSchema,
    visualStyle: VisualStyleIdSchema.default('neo-window'),
    canvas: CanvasSchema,
    provenance: ProvenanceSchema,
    hook: HookSchema,
    scenes: z.array(SceneBeatSchema).min(1).max(8),
    audio: AudioPlanSchema,
    captions: CaptionsBlockSchema,
    affiliateOffer: AffiliateOfferSchema,
  })
  .superRefine((episode, ctx) => {
    const allowedKinds = ALLOWED_KINDS_BY_ARCHETYPE[episode.archetype];
    const seenSceneIds = new Set<string>();

    for (let i = 0; i < episode.scenes.length; i += 1) {
      const scene = episode.scenes[i];
      if (!scene) {
        continue;
      }
      if (!allowedKinds.has(scene.kind)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['scenes', i, 'kind'],
          message: `Scene kind "${scene.kind}" is not compatible with archetype "${episode.archetype}"`,
        });
      }
      if (seenSceneIds.has(scene.id)) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['scenes', i, 'id'],
          message: `Duplicate scene id "${scene.id}"`,
        });
      }
      seenSceneIds.add(scene.id);
    }

    const totalSec = computePlannedDurationSec(episode);
    if (totalSec < 10 || totalSec > 90) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['scenes'],
        message: `Total planned episode duration (${totalSec}s) must be between 10s and 90s`,
      });
    }

    for (const hitPath of findEmDashes(episode)) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ['episode'],
        message: `Em dash character is forbidden at ${hitPath}`,
      });
    }
  });

export type Episode = z.infer<typeof EpisodeSchema>;
export type Archetype = z.infer<typeof ArchetypeSchema>;
export type SceneBeat = z.infer<typeof SceneBeatSchema>;
export type Provenance = z.infer<typeof ProvenanceSchema>;
export type AffiliateOffer = z.infer<typeof AffiliateOfferSchema>;
