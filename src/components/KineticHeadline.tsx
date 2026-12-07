import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { enterSpring, staggerFrame } from '../motion/springs.js';

export interface KineticHeadlineProps {
  kicker?: string;
  headline: string;
  highlightWord?: string;
  size?: 'hook' | 'section';
  delayFrames?: number;
}

export const KineticHeadline: React.FC<KineticHeadlineProps> = ({
  kicker,
  headline,
  highlightWord,
  size = 'hook',
  delayFrames = 0,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const kickerProgress = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
    delayFrames,
  });

  const words = headline.trim().split(/\s+/);
  const highlightLower = highlightWord?.trim().toLowerCase();
  const fontSize = size === 'hook' ? 84 : 62;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
      {kicker ? (
        <div
          style={{
            opacity: kickerProgress,
            transform: `translateY(${(1 - kickerProgress) * 16}px)`,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 12,
          }}
        >
          <span
            style={{
              width: 28,
              height: 3,
              backgroundColor: brand.colors.accentPrimary,
              display: 'inline-block',
            }}
          />
          <span
            style={{
              fontFamily: brand.typography.monoFont,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              color: brand.colors.inkSecondary,
            }}
          >
            {kicker}
          </span>
        </div>
      ) : null}

      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          columnGap: 18,
          rowGap: 10,
          fontFamily: brand.typography.displayFont,
          fontSize,
          fontWeight: 700,
          lineHeight: 1.08,
          color: brand.colors.inkPrimary,
        }}
      >
        {words.map((word, idx) => {
          const wordSpring = enterSpring({
            frame,
            fps,
            profile: brand.motion.profile,
            delayFrames: delayFrames + staggerFrame(idx + 1, 3),
          });
          const cleanWord = word.replace(/[^a-zA-Z0-9%]/g, '').toLowerCase();
          const isHighlighted =
            Boolean(highlightLower) &&
            (word.toLowerCase().includes(highlightLower!) ||
              highlightLower!.includes(cleanWord) && cleanWord.length > 1);

          const wipePercent = isHighlighted
            ? interpolate(wordSpring, [0.35, 1], [0, 100], {
                extrapolateLeft: 'clamp',
                extrapolateRight: 'clamp',
              })
            : 0;

          return (
            <span
              key={`${word}-${idx}`}
              style={{
                display: 'inline-block',
                overflow: 'hidden',
                paddingBottom: 4,
              }}
            >
              <span
                style={{
                  position: 'relative',
                  display: 'inline-block',
                  transform: `translateY(${(1 - wordSpring) * 44}px)`,
                  opacity: wordSpring,
                  color: isHighlighted ? brand.colors.accentPrimary : brand.colors.inkPrimary,
                }}
              >
                {word}
                {isHighlighted ? (
                  <span
                    style={{
                      position: 'absolute',
                      left: 0,
                      bottom: 2,
                      height: 6,
                      width: `${wipePercent.toFixed(1)}%`,
                      backgroundColor: brand.colors.accentPrimary,
                      opacity: 0.4,
                    }}
                  />
                ) : null}
              </span>
            </span>
          );
        })}
      </div>
    </div>
  );
};
