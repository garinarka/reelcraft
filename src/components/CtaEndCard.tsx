import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { STAGE_INNER, STAGE_INSET } from '../motion/safe-zone.js';
import { enterSpring, staggerFrame } from '../motion/springs.js';
import type { AffiliateOffer } from '../schema/episode.schema.js';
import type { VisualStyleId } from '../schema/style.schema.js';
import { TactileCard } from './TactileCard.js';
import { VerdictBadge } from './VerdictBadge.js';

export interface CtaEndCardProps {
  offer: AffiliateOffer;
  visualStyle?: VisualStyleId;
}

const CTA_LABEL_BY_TYPE: Record<AffiliateOffer['ctaType'], string> = {
  'link-bio': 'LINK BIO',
  'keranjang-kuning': 'KERANJANG KUNING',
  'comment-keyword': 'KOMENTAR',
  showcase: 'SHOWCASE PROFIL',
  none: 'SIMPAN POSTINGAN',
};

export const CtaEndCard: React.FC<CtaEndCardProps> = ({
  offer,
  visualStyle = 'neo-window',
}) => {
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

  const handle = brand.watermark.label ?? brand.channelHandle ?? brand.displayName;
  const disclosureLabel = offer.disclosureText.trim() || brand.defaultDisclosureLabel;
  const isCentered = visualStyle === 'clean-showcase';

  return (
    <div
      style={{
        position: 'absolute',
        left: STAGE_INSET,
        top: 108,
        width: STAGE_INNER.width,
        height: 784,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 24,
      }}
    >
      {visualStyle === 'neo-window' ? (
        <TactileCard
          visualStyle="neo-window"
          headerTag={CTA_LABEL_BY_TYPE[offer.ctaType]}
          headerMeta={handle}
        >
          <h2
            style={{
              margin: 0,
              fontFamily: brand.typography.displayFont,
              fontSize: 54,
              fontWeight: 700,
              lineHeight: 1.1,
              color: brand.colors.inkPrimary,
              opacity: titleSpring,
              transform: `translateY(${(1 - titleSpring) * 20}px)`,
            }}
          >
            {offer.ctaHeadline}
          </h2>

          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              opacity: subSpring,
            }}
          >
            {[
              { num: '1', text: handle, pill: 'FOLLOWING' },
              { num: '2', text: offer.ctaSubtext ?? offer.referenceProductName, pill: 'CEK' },
              { num: '3', text: CTA_LABEL_BY_TYPE[offer.ctaType], pill: 'BUKA' },
            ].map((row) => (
              <div
                key={row.num}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: 14,
                  padding: '12px 16px',
                  borderRadius: 10,
                  border: `2px solid ${brand.colors.inkPrimary}`,
                  backgroundColor: brand.colors.canvas,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, minWidth: 0 }}>
                  <span
                    style={{
                      fontFamily: brand.typography.monoFont,
                      fontSize: 22,
                      fontWeight: 800,
                      color: brand.colors.accentPrimary,
                    }}
                  >
                    {row.num}
                  </span>
                  <span
                    style={{
                      fontFamily: brand.typography.bodyFont,
                      fontSize: 28,
                      fontWeight: 700,
                      color: brand.colors.inkPrimary,
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {row.text}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: brand.typography.monoFont,
                    fontSize: 18,
                    fontWeight: 700,
                    padding: '4px 10px',
                    borderRadius: 6,
                    backgroundColor: brand.colors.accentPrimary,
                    color: '#FFFFFF',
                    flexShrink: 0,
                  }}
                >
                  {row.pill}
                </span>
              </div>
            ))}
          </div>
        </TactileCard>
      ) : visualStyle === 'clean-showcase' ? (
        <TactileCard visualStyle="clean-showcase">
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              textAlign: 'center',
              gap: 22,
            }}
          >
            <VerdictBadge label={CTA_LABEL_BY_TYPE[offer.ctaType]} tone="accent" delayFrames={0} />

            <h2
              style={{
                margin: 0,
                fontFamily: brand.typography.displayFont,
                fontSize: 56,
                fontWeight: 700,
                lineHeight: 1.1,
                color: brand.colors.inkPrimary,
                opacity: titleSpring,
                transform: `translateY(${(1 - titleSpring) * 20}px)`,
              }}
            >
              {offer.ctaHeadline}
            </h2>

            {offer.ctaSubtext ? (
              <p
                style={{
                  margin: 0,
                  fontFamily: brand.typography.bodyFont,
                  fontSize: 32,
                  color: brand.colors.inkSecondary,
                  opacity: subSpring,
                }}
              >
                {offer.ctaSubtext}
              </p>
            ) : null}

            <div
              style={{
                width: '100%',
                boxSizing: 'border-box',
                marginTop: 6,
                padding: '16px 20px',
                borderRadius: 14,
                backgroundColor: brand.colors.canvas,
                border: `1px solid ${brand.colors.inkPrimary}1E`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'flex-start',
                textAlign: 'left',
                gap: 6,
                opacity: subSpring,
              }}
            >
              <span
                style={{
                  fontFamily: brand.typography.monoFont,
                  fontSize: 20,
                  fontWeight: 700,
                  color: brand.colors.accentPrimary,
                }}
              >
                {handle}
              </span>
              <span
                style={{
                  fontFamily: brand.typography.bodyFont,
                  fontSize: 28,
                  fontWeight: 600,
                  color: brand.colors.inkPrimary,
                }}
              >
                {offer.referenceProductName}
              </span>
            </div>
          </div>
        </TactileCard>
      ) : (
        <TactileCard
          visualStyle="punchy-kinetic"
          headerTag={CTA_LABEL_BY_TYPE[offer.ctaType]}
          headerMeta="SEKARANG"
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
            <h2
              style={{
                margin: 0,
                fontFamily: brand.typography.displayFont,
                fontSize: 60,
                fontWeight: 800,
                lineHeight: 1.08,
                color: brand.colors.inkPrimary,
                opacity: titleSpring,
                transform: `scale(${(0.92 + titleSpring * 0.08).toFixed(3)})`,
              }}
            >
              {offer.ctaHeadline}
            </h2>

            {offer.ctaSubtext ? (
              <p
                style={{
                  margin: 0,
                  fontFamily: brand.typography.bodyFont,
                  fontSize: 34,
                  fontWeight: 600,
                  color: brand.colors.inkSecondary,
                  opacity: subSpring,
                }}
              >
                {offer.ctaSubtext}
              </p>
            ) : null}

            <div
              style={{
                display: 'inline-flex',
                alignSelf: 'flex-start',
                padding: '10px 18px',
                borderRadius: 8,
                backgroundColor: brand.colors.accentPrimary,
                color: '#FFFFFF',
                fontFamily: brand.typography.monoFont,
                fontSize: 24,
                fontWeight: 800,
                opacity: subSpring,
              }}
            >
              {offer.referenceProductName}
            </div>
          </div>
        </TactileCard>
      )}

      {offer.ctaType !== 'none' ? (
        <div
          style={{
            textAlign: isCentered ? 'center' : 'left',
            fontFamily: brand.typography.monoFont,
            fontSize: 22,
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
