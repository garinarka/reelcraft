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

  const notifEnterFrame = Math.round((scene.startSec + 0.15) * fps);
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

  const isDanger = config.accent === 'danger';
  const accentColor = isDanger ? SERIAL_PALETTE.accentDanger : SERIAL_PALETTE.accentNomorA;
  const accentText = isDanger ? SERIAL_PALETTE.accentDangerText : SERIAL_PALETTE.accentNomorA;

  return (
    <div
      style={{
        position: 'absolute',
        left: SERIAL_SAFE_BOUNDS.upperLeft,
        top: SERIAL_SAFE_BOUNDS.top + 110,
        width: SERIAL_SAFE_BOUNDS.upperWidth,
        display: 'flex',
        flexDirection: 'column',
        gap: 64,
        boxSizing: 'border-box',
      }}
    >
      {/* Symmetric Upper-Band lockscreen notification banner (clears right rail vertically). */}
      <div
        style={{
          transform: `translateY(${notifY}px)`,
          opacity: notifOpacity,
          backgroundColor: SERIAL_PALETTE.bubbleIncoming,
          border: `1px solid ${isDanger ? 'rgba(255, 59, 78, 0.45)' : SERIAL_PALETTE.bubbleIncomingBorder}`,
          borderLeft: `5px solid ${accentColor}`,
          borderRadius: 18,
          padding: '28px 32px',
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
                backgroundColor: accentColor,
              }}
            />
            <span
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 22,
                fontWeight: 600,
                color: accentText,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
              }}
            >
              {config.badgeLabel}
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

      {/* Opening hook headline constrained to lowerWidth so it stays clear if extending past y=840. */}
      <div
        style={{
          transform: `translateY(${heroY}px)`,
          opacity: heroOpacity,
          maxWidth: SERIAL_SAFE_BOUNDS.lowerWidth,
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
