import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { SAFE_ZONE, STAGE_BANDS } from '../motion/safe-zone.js';
import { enterSpring, staggerFrame } from '../motion/springs.js';
import type { AffiliateOffer } from '../schema/episode.schema.js';
import { VerdictBadge } from './VerdictBadge.js';

export interface CtaEndCardProps {
  offer: AffiliateOffer;
}

const CTA_LABEL_BY_TYPE: Record<AffiliateOffer['ctaType'], string> = {
  'link-bio': 'LINK BIO',
  'keranjang-kuning': 'KERANJANG KUNING',
  'comment-keyword': 'KOMENTAR',
  showcase: 'SHOWCASE PROFIL',
  none: 'SIMPAN POSTINGAN',
};

export const CtaEndCard: React.FC<CtaEndCardProps> = ({ offer }) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleSpring = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames: staggerFrame(1, 4),
  });

  const subSpring = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames: staggerFrame(2, 4),
  });

  const disclosureLabel = offer.disclosureText.trim() || brand.defaultDisclosureLabel;

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONE.left,
        top: STAGE_BANDS.main.top,
        width: SAFE_ZONE.width,
        height: STAGE_BANDS.disclosure.bottom - STAGE_BANDS.main.top,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          gap: 28,
          paddingTop: 120,
        }}
      >
        <div>
          <VerdictBadge label={CTA_LABEL_BY_TYPE[offer.ctaType]} tone="accent" delayFrames={0} />
        </div>

        <h2
          style={{
            margin: 0,
            fontFamily: brand.typography.displayFont,
            fontSize: 72,
            fontWeight: 700,
            lineHeight: 1.08,
            color: brand.colors.inkPrimary,
            opacity: titleSpring,
            transform: `translateY(${(1 - titleSpring) * 32}px)`,
          }}
        >
          {offer.ctaHeadline}
        </h2>

        {offer.ctaSubtext ? (
          <p
            style={{
              margin: 0,
              fontFamily: brand.typography.bodyFont,
              fontSize: 38,
              lineHeight: 1.35,
              color: brand.colors.inkSecondary,
              opacity: subSpring,
              transform: `translateY(${(1 - subSpring) * 20}px)`,
            }}
          >
            {offer.ctaSubtext}
          </p>
        ) : null}

        <div
          style={{
            marginTop: 12,
            paddingTop: 22,
            borderTop: `1px solid ${brand.colors.inkPrimary}24`,
            fontFamily: brand.typography.monoFont,
            fontSize: 28,
            color: brand.colors.inkSecondary,
            opacity: subSpring,
          }}
        >
          {offer.referenceProductName}
        </div>
      </div>

      {offer.ctaType !== 'none' ? (
        <div
          style={{
            fontFamily: brand.typography.monoFont,
            fontSize: 24,
            color: brand.colors.inkSecondary,
            opacity: 0.78 * subSpring,
          }}
        >
          {disclosureLabel}
        </div>
      ) : null}
    </div>
  );
};
