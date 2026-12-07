import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { enterSpring } from '../motion/springs.js';

export type VerdictTone = 'accent' | 'positive' | 'danger' | 'neutral';

export interface VerdictBadgeProps {
  label: string;
  tone?: VerdictTone;
  delayFrames?: number;
}

export const VerdictBadge: React.FC<VerdictBadgeProps> = ({
  label,
  tone = 'accent',
  delayFrames = 0,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames,
  });

  const toneColor =
    tone === 'positive'
      ? brand.colors.positive
      : tone === 'danger'
        ? brand.colors.danger
        : tone === 'neutral'
          ? brand.colors.inkSecondary
          : brand.colors.accentPrimary;

  return (
    <span
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        padding: '6px 14px',
        borderRadius: 6,
        border: `2px solid ${toneColor}`,
        backgroundColor: `${toneColor}1A`,
        color: toneColor,
        fontFamily: brand.typography.monoFont,
        fontSize: 24,
        fontWeight: 700,
        letterSpacing: '0.06em',
        textTransform: 'uppercase',
        opacity: progress,
        transform: `scale(${(0.86 + progress * 0.14).toFixed(3)})`,
      }}
    >
      {label}
    </span>
  );
};
