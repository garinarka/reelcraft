import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SerialSpokenLine } from '../../schema/serial-chat.schema.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface WordSubtitleProps {
  line: SerialSpokenLine | null;
  variant?: 'narration' | 'door';
}

export const WordSubtitle: React.FC<WordSubtitleProps> = ({
  line,
  variant = 'narration',
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!line) {
    return null;
  }

  const startFrame = Math.round(line.atSec * fps);
  const words = line.text.trim().split(/\s+/).filter(Boolean);
  const fallbackDurationSec = Math.max(1.6, words.length * 0.34);
  const endFrame = Math.round((line.endSec ?? line.atSec + fallbackDurationSec) * fps);

  if (frame < startFrame || frame > endFrame + 6) {
    return null;
  }

  const totalSpokenFrames = Math.max(1, endFrame - startFrame);
  const elapsed = Math.max(0, Math.min(totalSpokenFrames, frame - startFrame));
  const activeWordIndex = Math.min(
    words.length - 1,
    Math.floor((elapsed / totalSpokenFrames) * words.length),
  );

  // 5-word chunks stay strictly within 2 lines inside the 720px true-center safe band.
  const chunkSize = 5;
  const chunkIndex = Math.floor(activeWordIndex / chunkSize);
  const chunkStart = chunkIndex * chunkSize;
  const visibleWords = words.slice(chunkStart, chunkStart + chunkSize);

  const fadeOut = interpolate(frame, [endFrame, endFrame + 6], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const highlightColor =
    variant === 'door' ? SERIAL_PALETTE.accentDangerText : SERIAL_PALETTE.accentNomorA;

  return (
    <div
      style={{
        position: 'absolute',
        left: SERIAL_SAFE_BOUNDS.centerLeft,
        top: SERIAL_SAFE_BOUNDS.subtitleTop,
        width: SERIAL_SAFE_BOUNDS.centerWidth,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        opacity: fadeOut,
        boxSizing: 'border-box',
        pointerEvents: 'none',
      }}
    >
      {line.speakerLabel && (
        <div
          style={{
            fontFamily: SERIAL_FONTS.mono,
            fontSize: 22,
            fontWeight: 600,
            color: highlightColor,
            marginBottom: 10,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
          }}
        >
          {line.speakerLabel}
        </div>
      )}

      <div
        style={{
          backgroundColor: SERIAL_PALETTE.subtitleBackdrop,
          border: `1px solid ${variant === 'door' ? 'rgba(255, 59, 78, 0.48)' : SERIAL_PALETTE.bubbleIncomingBorder}`,
          borderRadius: 16,
          padding: '18px 24px',
          maxWidth: '100%',
          textAlign: 'center',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            justifyContent: 'center',
            gap: '8px 12px',
            fontFamily: SERIAL_FONTS.sans,
            fontSize: 42,
            fontWeight: 700,
            lineHeight: 1.24,
          }}
        >
          {visibleWords.map((word, idx) => {
            const globalIdx = chunkStart + idx;
            const isActive = globalIdx === activeWordIndex;
            const isPast = globalIdx < activeWordIndex;
            return (
              <span
                key={`${chunkStart}-${idx}`}
                style={{
                  color: isActive
                    ? highlightColor
                    : isPast
                      ? SERIAL_PALETTE.textPrimary
                      : SERIAL_PALETTE.textMuted,
                  transform: isActive ? 'scale(1.06)' : 'scale(1)',
                  display: 'inline-block',
                }}
              >
                {word}
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
