import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { enterSpring, staggerFrame } from '../motion/springs.js';
import { VerdictBadge } from './VerdictBadge.js';

export interface CompareSide {
  label: string;
  valueText: string;
  score: number;
}

export interface AnimatedBarCompareProps {
  criterion: string;
  left: CompareSide;
  right: CompareSide;
  winner: 'left' | 'right' | 'tie';
  delayFrames?: number;
}

export const AnimatedBarCompare: React.FC<AnimatedBarCompareProps> = ({
  criterion,
  left,
  right,
  winner,
  delayFrames = 0,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerSpring = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames,
  });

  const leftSpring = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames: delayFrames + staggerFrame(1, 5),
  });

  const rightSpring = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames: delayFrames + staggerFrame(2, 5),
  });

  const rows: Array<{
    side: CompareSide;
    progress: number;
    color: string;
    isWinner: boolean;
  }> = [
    {
      side: left,
      progress: leftSpring,
      color: brand.colors.accentPrimary,
      isWinner: winner === 'left',
    },
    {
      side: right,
      progress: rightSpring,
      color: brand.colors.accentSecondary,
      isWinner: winner === 'right',
    },
  ];

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 36, width: '100%' }}>
      <div
        style={{
          opacity: headerSpring,
          transform: `translateY(${(1 - headerSpring) * 18}px)`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottom: `1px solid ${brand.colors.inkPrimary}24`,
          paddingBottom: 16,
        }}
      >
        <span
          style={{
            fontFamily: brand.typography.displayFont,
            fontSize: 48,
            fontWeight: 700,
            color: brand.colors.inkPrimary,
          }}
        >
          {criterion}
        </span>
        {winner === 'tie' ? (
          <VerdictBadge label="SEIMBANG" tone="neutral" delayFrames={delayFrames + 12} />
        ) : null}
      </div>

      {rows.map(({ side, progress, color, isWinner }) => {
        const barWidth = Math.min(100, Math.max(0, side.score)) * progress;
        return (
          <div
            key={side.label}
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 14,
              opacity: progress,
              transform: `translateY(${(1 - progress) * 20}px)`,
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'baseline',
                justifyContent: 'space-between',
                gap: 16,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
                <span
                  style={{
                    fontFamily: brand.typography.bodyFont,
                    fontSize: 38,
                    fontWeight: 700,
                    color: brand.colors.inkPrimary,
                  }}
                >
                  {side.label}
                </span>
                {isWinner ? (
                  <VerdictBadge label="UNGGUL" tone="positive" delayFrames={delayFrames + 14} />
                ) : null}
              </div>

              <span
                style={{
                  fontFamily: brand.typography.monoFont,
                  fontSize: 40,
                  fontWeight: 700,
                  fontVariantNumeric: 'tabular-nums',
                  color,
                }}
              >
                {side.valueText}
              </span>
            </div>

            <div
              style={{
                width: '100%',
                height: 22,
                backgroundColor: `${brand.colors.inkPrimary}1A`,
                borderRadius: 4,
                overflow: 'hidden',
              }}
            >
              <div
                style={{
                  width: `${barWidth.toFixed(2)}%`,
                  height: '100%',
                  backgroundColor: color,
                  borderRadius: 4,
                }}
              />
            </div>
          </div>
        );
      })}
    </div>
  );
};
