import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { SAFE_ZONE, STAGE_BANDS } from '../motion/safe-zone.js';
import { enterSpring } from '../motion/springs.js';
import type { CaptionCue } from '../schema/caption.schema.js';

export interface DynamicCaptionsProps {
  cues: CaptionCue[];
}

export const DynamicCaptions: React.FC<DynamicCaptionsProps> = ({ cues }) => {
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

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONE.left,
        top: STAGE_BANDS.caption.top,
        width: SAFE_ZONE.width,
        height: STAGE_BANDS.caption.height,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        pointerEvents: 'none',
        zIndex: 35,
      }}
    >
      <div
        style={{
          backgroundColor: `${brand.colors.surface}EB`,
          border: `1px solid ${brand.colors.inkPrimary}24`,
          borderRadius: 12,
          padding: '18px 26px',
          maxWidth: SAFE_ZONE.width,
          display: 'flex',
          flexWrap: 'wrap',
          justifyContent: 'center',
          columnGap: 14,
          rowGap: 8,
          opacity: appear,
          transform: `translateY(${(1 - appear) * 14}px)`,
        }}
      >
        {tokens.map((token, idx) => (
          <span
            key={`${token.word}-${idx}`}
            style={{
              fontFamily: brand.typography.bodyFont,
              fontSize: 48,
              fontWeight: 800,
              lineHeight: 1.15,
              padding: token.active ? '2px 10px' : '2px 2px',
              borderRadius: 6,
              backgroundColor: token.active ? brand.colors.accentPrimary : 'transparent',
              color: token.active ? '#FFFFFF' : brand.colors.inkPrimary,
              transform: token.active ? 'scale(1.04)' : 'scale(1)',
              display: 'inline-block',
            }}
          >
            {token.word}
          </span>
        ))}
      </div>
    </div>
  );
};
