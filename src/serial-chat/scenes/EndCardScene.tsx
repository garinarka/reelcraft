import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SerialScene } from '../../schema/serial-chat.schema.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface EndCardSceneProps {
  scene: SerialScene;
}

export const EndCardScene: React.FC<EndCardSceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;
  const endcard = scene.endcard;

  if (!endcard) {
    return null;
  }

  const questionStartFrame = Math.round(endcard.questionAtSec * fps);
  const ctaStartFrame = Math.round(endcard.ctaAtSec * fps);

  // Optional dramatic pre-endcard beat (e.g., Part 1 muffled voice behind closed door).
  if (frame < questionStartFrame && scene.doorVoice) {
    const waveBars = [0.35, 0.72, 0.5, 0.92, 0.64, 0.85, 0.42, 0.76, 0.48];
    return (
      <div
        style={{
          position: 'absolute',
          left: SERIAL_SAFE_BOUNDS.centerLeft,
          top: SERIAL_SAFE_BOUNDS.top,
          width: SERIAL_SAFE_BOUNDS.centerWidth,
          height: SERIAL_SAFE_BOUNDS.height - 220,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
        }}
      >
        <div
          style={{
            width: 240,
            height: 440,
            borderRadius: 6,
            border: `2px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
            backgroundColor: '#0E1119',
            position: 'relative',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
          }}
        >
          <div
            style={{
              position: 'absolute',
              right: 0,
              top: 0,
              bottom: 0,
              width: 5,
              backgroundColor: SERIAL_PALETTE.accentDanger,
              opacity: 0.45 + 0.25 * Math.sin(frame * 0.22),
            }}
          />
          <div
            style={{
              position: 'absolute',
              left: 28,
              top: 224,
              width: 18,
              height: 18,
              borderRadius: 999,
              backgroundColor: '#3A4358',
            }}
          />
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 12, height: 64 }}>
          {waveBars.map((weight, idx) => {
            const amp = Math.abs(Math.sin(frame * 0.24 + idx * 0.9)) * weight;
            const barHeight = Math.max(10, Math.round(14 + amp * 54));
            return (
              <div
                key={idx}
                style={{
                  width: 8,
                  height: barHeight,
                  borderRadius: 4,
                  backgroundColor: SERIAL_PALETTE.accentDanger,
                }}
              />
            );
          })}
        </div>
      </div>
    );
  }

  // Wait silently while RoomBackdrop handles any pre-endcard visual twist (e.g., Part 3 sent folder).
  if (frame < questionStartFrame) {
    return null;
  }

  const qSpring = spring({
    frame: Math.max(0, frame - questionStartFrame),
    fps,
    config: { damping: 18, stiffness: 180, mass: 0.9 },
  });
  const qScale = interpolate(qSpring, [0, 1], [0.95, 1]);
  const qOpacity = interpolate(frame, [questionStartFrame, questionStartFrame + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const showContinuation = currentSec >= endcard.ctaAtSec;
  const ctaSpring = spring({
    frame: Math.max(0, frame - ctaStartFrame),
    fps,
    config: { damping: 20, stiffness: 190, mass: 0.9 },
  });
  const ctaY = interpolate(ctaSpring, [0, 1], [24, 0]);
  const ctaOpacity = showContinuation
    ? interpolate(frame, [ctaStartFrame, ctaStartFrame + 8], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const isFinale = endcard.mode === 'finale';
  const badgeBorder = isFinale ? SERIAL_PALETTE.accentDanger : SERIAL_PALETTE.accentNomorA;
  const badgeColor = isFinale ? SERIAL_PALETTE.accentDangerText : SERIAL_PALETTE.accentNomorA;

  return (
    <div
      style={{
        position: 'absolute',
        left: SERIAL_SAFE_BOUNDS.centerLeft,
        top: SERIAL_SAFE_BOUNDS.top,
        width: SERIAL_SAFE_BOUNDS.centerWidth,
        height: SERIAL_SAFE_BOUNDS.height,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 44,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          transform: `scale(${qScale.toFixed(3)})`,
          opacity: qOpacity,
          textAlign: 'center',
          fontFamily: SERIAL_FONTS.sans,
          fontSize: 64,
          fontWeight: 800,
          lineHeight: 1.15,
          letterSpacing: '-0.02em',
          color: SERIAL_PALETTE.textPrimary,
        }}
      >
        {endcard.questionText}
      </div>

      {showContinuation && (
        <div
          style={{
            transform: `translateY(${ctaY}px)`,
            opacity: ctaOpacity,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 18,
          }}
        >
          <div
            style={{
              padding: '14px 28px',
              borderRadius: 12,
              backgroundColor: SERIAL_PALETTE.surfaceChrome,
              border: `1.5px solid ${badgeBorder}`,
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '0.08em',
              color: badgeColor,
              textAlign: 'center',
            }}
          >
            {endcard.continuationLabel}
          </div>

          {endcard.nextPartTitle && (
            <div
              style={{
                fontFamily: SERIAL_FONTS.sans,
                fontSize: 30,
                fontWeight: 600,
                color: SERIAL_PALETTE.textMuted,
                textAlign: 'center',
                letterSpacing: '0.01em',
              }}
            >
              {endcard.nextPartTitle}
            </div>
          )}

          {endcard.ctaText && (
            <div
              style={{
                fontFamily: SERIAL_FONTS.sans,
                fontSize: 26,
                fontWeight: 500,
                lineHeight: 1.38,
                color: SERIAL_PALETTE.textMuted,
                textAlign: 'center',
                maxWidth: 640,
              }}
            >
              {endcard.ctaText}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
