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

  // Beat 1 (45.0s..49.0s): Door voice behind closed kos door with eerie soundwave bars.
  if (frame < questionStartFrame) {
    const waveBars = [0.35, 0.72, 0.5, 0.92, 0.64, 0.85, 0.42, 0.76, 0.48];
    return (
      <div
        style={{
          position: 'absolute',
          left: SERIAL_SAFE_BOUNDS.left,
          top: SERIAL_SAFE_BOUNDS.top,
          width: SERIAL_SAFE_BOUNDS.width,
          height: SERIAL_SAFE_BOUNDS.height - 220,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 36,
        }}
      >
        {/* Minimalist closed door crack with faint hallway rim light */}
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

        {/* Acoustic door-voice equalizer driven deterministically by frame */}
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

  // Beat 2 (49.0s..51.8s): Pitch black screen, crisp white cliffhanger question.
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

  // Beat 3 (51.8s..55.0s): Voting CTA block appears cleanly beneath the question.
  const showCta = currentSec >= endcard.ctaAtSec;
  const ctaSpring = spring({
    frame: Math.max(0, frame - ctaStartFrame),
    fps,
    config: { damping: 20, stiffness: 190, mass: 0.9 },
  });
  const ctaY = interpolate(ctaSpring, [0, 1], [28, 0]);
  const ctaOpacity = showCta
    ? interpolate(frame, [ctaStartFrame, ctaStartFrame + 8], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: SERIAL_SAFE_BOUNDS.left,
        top: SERIAL_SAFE_BOUNDS.top,
        width: SERIAL_SAFE_BOUNDS.width,
        height: SERIAL_SAFE_BOUNDS.height,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 54,
        boxSizing: 'border-box',
      }}
    >
      <div
        style={{
          transform: `scale(${qScale.toFixed(3)})`,
          opacity: qOpacity,
          textAlign: 'center',
          fontFamily: SERIAL_FONTS.sans,
          fontSize: 68,
          fontWeight: 800,
          lineHeight: 1.14,
          letterSpacing: '-0.02em',
          color: SERIAL_PALETTE.textPrimary,
        }}
      >
        {endcard.questionText}
      </div>

      {showCta && (
        <div
          style={{
            transform: `translateY(${ctaY}px)`,
            opacity: ctaOpacity,
            backgroundColor: SERIAL_PALETTE.bubbleIncoming,
            border: `1px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
            borderRadius: 18,
            padding: '30px 32px',
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'center',
              gap: 20,
            }}
          >
            <div
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '16px 12px',
                borderRadius: 12,
                backgroundColor: SERIAL_PALETTE.bg,
                border: `2px solid ${SERIAL_PALETTE.accentDanger}`,
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 32,
                fontWeight: 700,
                color: SERIAL_PALETTE.accentDanger,
              }}
            >
              BUKA
            </div>
            <div
              style={{
                flex: 1,
                textAlign: 'center',
                padding: '16px 12px',
                borderRadius: 12,
                backgroundColor: SERIAL_PALETTE.bg,
                border: `2px solid ${SERIAL_PALETTE.accentNomorA}`,
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 32,
                fontWeight: 700,
                color: SERIAL_PALETTE.accentNomorA,
              }}
            >
              JANGAN
            </div>
          </div>

          <div
            style={{
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 30,
              fontWeight: 600,
              lineHeight: 1.38,
              color: SERIAL_PALETTE.textPrimary,
              textAlign: 'center',
            }}
          >
            {endcard.ctaText}
          </div>
        </div>
      )}
    </div>
  );
};
