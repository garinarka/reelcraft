import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { enterSpring } from '../motion/springs.js';
import type { VisualStyleId } from '../schema/style.schema.js';

export interface TactileCardProps {
  visualStyle: VisualStyleId;
  headerTag?: string;
  headerMeta?: string;
  delayFrames?: number;
  children: React.ReactNode;
}

export const TactileCard: React.FC<TactileCardProps> = ({
  visualStyle,
  headerTag,
  headerMeta,
  delayFrames = 0,
  children,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appear = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames,
  });

  const frameStyle: React.CSSProperties =
    visualStyle === 'neo-window'
      ? {
          backgroundColor: brand.colors.surface,
          border: `2.5px solid ${brand.colors.inkPrimary}`,
          borderRadius: 18,
          boxShadow: `6px 6px 0px ${brand.colors.inkPrimary}`,
          padding: '28px 30px',
        }
      : visualStyle === 'clean-showcase'
        ? {
            backgroundColor: brand.colors.surface,
            border: `1px solid ${brand.colors.inkPrimary}22`,
            borderRadius: 20,
            boxShadow: `0 18px 40px ${brand.colors.inkPrimary}18`,
            padding: '30px 30px',
          }
        : {
            backgroundColor: brand.colors.surface,
            border: `2px solid ${brand.colors.inkPrimary}2E`,
            borderTop: `8px solid ${brand.colors.accentPrimary}`,
            borderRadius: 12,
            boxShadow: `0 10px 24px ${brand.colors.inkPrimary}22`,
            padding: '26px 28px',
          };

  return (
    <div
      style={{
        width: '100%',
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        gap: 20,
        opacity: appear,
        transform: `translateY(${(1 - appear) * 26}px) scale(${(0.97 + appear * 0.03).toFixed(4)})`,
        ...frameStyle,
      }}
    >
      {headerTag || headerMeta ? (
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: 12,
            paddingBottom: 14,
            borderBottom: `1.5px solid ${brand.colors.inkPrimary}1A`,
          }}
        >
          {headerTag ? (
            <span
              style={{
                fontFamily: brand.typography.monoFont,
                fontSize: 22,
                fontWeight: 700,
                letterSpacing: '0.05em',
                textTransform: 'uppercase',
                padding: '5px 12px',
                borderRadius: 7,
                backgroundColor:
                  visualStyle === 'neo-window'
                    ? brand.colors.inkPrimary
                    : `${brand.colors.accentPrimary}1F`,
                color:
                  visualStyle === 'neo-window'
                    ? brand.colors.surface
                    : brand.colors.accentPrimary,
              }}
            >
              {headerTag}
            </span>
          ) : (
            <span />
          )}

          {headerMeta ? (
            <span
              style={{
                fontFamily: brand.typography.monoFont,
                fontSize: 22,
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                color: brand.colors.inkSecondary,
              }}
            >
              {headerMeta}
            </span>
          ) : null}
        </div>
      ) : null}

      {children}
    </div>
  );
};
