import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { SAFE_ZONE, STAGE_BANDS } from '../motion/safe-zone.js';
import { enterSpring } from '../motion/springs.js';
import type { CaptionCue } from '../schema/caption.schema.js';
import type { VisualStyleId } from '../schema/style.schema.js';

export interface DynamicCaptionsProps {
  cues: CaptionCue[];
  visualStyle?: VisualStyleId;
}

export const DynamicCaptions: React.FC<DynamicCaptionsProps> = ({
  cues,
  visualStyle = 'neo-window',
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  const activeCue = cues.find((cue) => currentSec >= cue.startSec && currentSec <= cue.endSec);
  if (!activeCue) {
    return null;
  }

  const cueLocalFrame = Math.max(0, Math.round((currentSec - activeCue.startSec) * fps));
  const appear = enterSpring({
    frame: cueLocalFrame,
    fps,
    profile: brand.motion.profile,
  });

  const tokens = activeCue.words
    ? activeCue.words.map((w, idx, arr) => {
        const isLast = idx === arr.length - 1;
        const active = isLast
          ? currentSec >= w.startSec && currentSec <= w.endSec
          : currentSec >= w.startSec && currentSec < w.endSec;
        return { word: w.word, active };
      })
    : activeCue.text.split(/\s+/).map((word) => ({ word, active: false }));

  const boxStyle: React.CSSProperties =
    visualStyle === 'neo-window'
      ? {
          backgroundColor: brand.colors.surface,
          border: `2.5px solid ${brand.colors.inkPrimary}`,
          borderRadius: 14,
          boxShadow: `4px 4px 0px ${brand.colors.inkPrimary}`,
          padding: '14px 22px',
        }
      : visualStyle === 'clean-showcase'
        ? {
            backgroundColor: brand.colors.surface,
            border: `1px solid ${brand.colors.inkPrimary}1E`,
            borderRadius: 999,
            boxShadow: `0 10px 26px ${brand.colors.inkPrimary}1C`,
            padding: '14px 28px',
          }
        : {
            backgroundColor: brand.colors.inkPrimary,
            border: `2.5px solid ${brand.colors.accentPrimary}`,
            borderRadius: 12,
            boxShadow: `0 8px 20px ${brand.colors.inkPrimary}30`,
            padding: '14px 24px',
          };

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONE.left,
        top: STAGE_BANDS.caption.top,
        width: SAFE_ZONE.width,
        height: STAGE_BANDS.caption.height,
        boxSizing: 'border-box',
        paddingLeft: 16,
        paddingRight: 16,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 35,
      }}
    >
      <div
        style={{
          boxSizing: 'border-box',
          maxWidth: SAFE_ZONE.width - 32,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          alignItems: 'center',
          columnGap: 12,
          rowGap: 6,
          opacity: appear,
          transform: `translateY(${(1 - appear) * 12}px)`,
          ...boxStyle,
        }}
      >
        {tokens.map((token, idx) => {
          const isFloating = visualStyle === 'clean-showcase';
          const isPunchy = visualStyle === 'punchy-kinetic';

          const textColor = isPunchy
            ? token.active
              ? '#FFFFFF'
              : brand.colors.surface
            : isFloating
              ? token.active
                ? brand.colors.accentPrimary
                : brand.colors.inkPrimary
              : token.active
                ? '#FFFFFF'
                : brand.colors.inkPrimary;

          const bgColor = isFloating
            ? 'transparent'
            : token.active
              ? brand.colors.accentPrimary
              : 'transparent';

          return (
            <span
              key={`${token.word}-${idx}`}
              style={{
                fontFamily: brand.typography.bodyFont,
                fontSize: isPunchy ? 44 : 40,
                fontWeight: 800,
                lineHeight: 1.15,
                padding: bgColor !== 'transparent' ? '2px 10px' : '2px 2px',
                borderRadius: 7,
                backgroundColor: bgColor,
                color: textColor,
                transform: token.active ? 'scale(1.04)' : 'scale(1)',
                display: 'inline-block',
              }}
            >
              {token.word}
            </span>
          );
        })}
      </div>
    </div>
  );
};
