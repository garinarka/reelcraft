import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SerialScene } from '../../schema/serial-chat.schema.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface NotificationSceneProps {
  scene: SerialScene;
  clock: string;
}

export const NotificationScene: React.FC<NotificationSceneProps> = ({ scene, clock }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const config = scene.notification;

  if (!config) {
    return null;
  }

  const notifEnterFrame = Math.round(0.15 * fps);
  const notifSpring = spring({
    frame: Math.max(0, frame - notifEnterFrame),
    fps,
    config: { damping: 16, stiffness: 230, mass: 0.8 },
  });

  const notifY = interpolate(notifSpring, [0, 1], [-80, 0]);
  const notifOpacity = interpolate(frame, [notifEnterFrame, notifEnterFrame + 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const heroEnterFrame = Math.round(config.heroAtSec * fps);
  const heroSpring = spring({
    frame: Math.max(0, frame - heroEnterFrame),
    fps,
    config: { damping: 18, stiffness: 200, mass: 0.85 },
  });
  const heroY = interpolate(heroSpring, [0, 1], [34, 0]);
  const heroOpacity = interpolate(frame, [heroEnterFrame, heroEnterFrame + 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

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
        gap: 64,
        boxSizing: 'border-box',
      }}
    >
      {/* Lockscreen SMS banner from own number */}
      <div
        style={{
          transform: `translateY(${notifY}px)`,
          opacity: notifOpacity,
          backgroundColor: SERIAL_PALETTE.bubbleIncoming,
          border: `1px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
          borderLeft: `5px solid ${SERIAL_PALETTE.accentNomorA}`,
          borderRadius: 18,
          padding: '26px 30px',
          boxShadow: '0 22px 48px rgba(0, 0, 0, 0.55)',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 12,
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 999,
                backgroundColor: SERIAL_PALETTE.accentNomorA,
              }}
            />
            <span
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 22,
                fontWeight: 600,
                color: SERIAL_PALETTE.accentNomorA,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              SMS MASUK
            </span>
          </div>
          <span
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 22,
              fontVariantNumeric: 'tabular-nums',
              color: SERIAL_PALETTE.textMuted,
            }}
          >
            {clock}
          </span>
        </div>

        <div
          style={{
            fontFamily: SERIAL_FONTS.sans,
            fontSize: 40,
            fontWeight: 700,
            color: SERIAL_PALETTE.textPrimary,
            marginBottom: 6,
          }}
        >
          {config.senderName}
        </div>
        <div
          style={{
            fontFamily: SERIAL_FONTS.sans,
            fontSize: 30,
            fontWeight: 500,
            color: SERIAL_PALETTE.textMuted,
          }}
        >
          {config.previewLabel}
        </div>
      </div>

      {/* Opening 3-second hook headline */}
      <div
        style={{
          transform: `translateY(${heroY}px)`,
          opacity: heroOpacity,
          textAlign: 'left',
        }}
      >
        <div
          style={{
            fontFamily: SERIAL_FONTS.sans,
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.12,
            letterSpacing: '-0.02em',
            color: SERIAL_PALETTE.textPrimary,
          }}
        >
          {config.heroText}
        </div>
      </div>
    </div>
  );
};
