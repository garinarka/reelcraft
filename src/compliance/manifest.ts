import { z } from 'zod';
import {
  ArchetypeSchema,
  CtaTypeSchema,
  EpisodeIdSchema,
  FunnelStageSchema,
  ProvenanceSchema,
  type Episode,
} from '../schema/episode.schema.js';
import { BrandIdSchema } from '../schema/brand.schema.js';

export const PublishManifestSchema = z.object({
  schemaVersion: z.literal('1.0'),
  episodeId: EpisodeIdSchema,
  brandId: BrandIdSchema,
  archetype: ArchetypeSchema,
  renderedAt: z.string().datetime(),
  videoPath: z.string().min(1),
  durationSec: z.number().positive(),
  resolution: z.string().regex(/^\d+x\d+$/),
  fps: z.union([z.literal(30), z.literal(60)]),
  fileSizeBytes: z.number().int().nonnegative(),
  provenance: ProvenanceSchema,
  affiliate: z.object({
    funnelStage: FunnelStageSchema,
    ctaType: CtaTypeSchema,
    referenceProductName: z.string().min(1),
    disclosureText: z.string(),
  }),
  complianceChecklist: z.object({
    shopeeAiToggleRequired: z.boolean(),
    tiktokSyntheticMediaNote: z.string().min(1),
    watermarkCheck: z.literal('clean-local-render'),
    affiliateDisclosureIncluded: z.boolean(),
    productClaimsVerified: z.boolean(),
  }),
  warnings: z.array(z.string()),
});

export type PublishManifest = z.infer<typeof PublishManifestSchema>;

export interface BuildPublishManifestInput {
  episode: Episode;
  videoPath: string;
  durationSec: number;
  fileSizeBytes: number;
  renderedAt?: string;
}

export function buildPublishManifest(input: BuildPublishManifestInput): PublishManifest {
  const { episode, videoPath, durationSec, fileSizeBytes } = input;
  const renderedAt = input.renderedAt ?? new Date().toISOString();

  // COMP-003: Shopee Video requires toggling AI-Generated Inform for any TTS or AI visual asset.
  const shopeeAiToggleRequired =
    episode.provenance.voiceoverSource !== 'human' ||
    episode.provenance.visualSource === 'ai-assisted';

  const tiktokSyntheticMediaNote = shopeeAiToggleRequired
    ? 'Contains TTS or AI-assisted assets: ensure synthetic media does not distort real product specs or outcomes and apply AI label where required.'
    : 'Human voiceover and non-AI visuals declared: standard originality and truthful product rules still apply.';

  const affiliateDisclosureIncluded =
    episode.affiliateOffer.ctaType !== 'none' &&
    episode.affiliateOffer.disclosureText.trim().length > 0;

  const warnings: string[] = [];

  if (shopeeAiToggleRequired) {
    warnings.push(
      'ACTION REQUIRED (Shopee Video): Enable the "AI-Generated Inform" toggle before publishing to avoid penalty points.',
    );
  }

  if (episode.affiliateOffer.ctaType !== 'none' && !episode.provenance.productClaimsVerified) {
    warnings.push(
      'UNVERIFIED CLAIMS: provenance.productClaimsVerified is false. Confirm specs, prices, and claims against the official PDP before publishing.',
    );
  }

  if (episode.affiliateOffer.ctaType !== 'none' && !affiliateDisclosureIncluded) {
    warnings.push(
      'MISSING DISCLOSURE: Add affiliate disclosure copy (e.g. "Tautan afiliasi" or "#afiliasi") to the video CTA or post caption.',
    );
  }

  if (durationSec > 60) {
    warnings.push(
      `LONG SHORT-FORM (${durationSec}s): Videos over 60 seconds may see lower completion rates on Reels/Shorts.`,
    );
  }

  return PublishManifestSchema.parse({
    schemaVersion: '1.0',
    episodeId: episode.id,
    brandId: episode.brandId,
    archetype: episode.archetype,
    renderedAt,
    videoPath,
    durationSec: Number(durationSec.toFixed(2)),
    resolution: `${episode.canvas.width}x${episode.canvas.height}`,
    fps: episode.canvas.fps,
    fileSizeBytes,
    provenance: episode.provenance,
    affiliate: {
      funnelStage: episode.affiliateOffer.funnelStage,
      ctaType: episode.affiliateOffer.ctaType,
      referenceProductName: episode.affiliateOffer.referenceProductName,
      disclosureText: episode.affiliateOffer.disclosureText,
    },
    complianceChecklist: {
      shopeeAiToggleRequired,
      tiktokSyntheticMediaNote,
      watermarkCheck: 'clean-local-render',
      affiliateDisclosureIncluded,
      productClaimsVerified: episode.provenance.productClaimsVerified,
    },
    warnings,
  });
}
