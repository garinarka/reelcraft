import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SerialScene } from '../../schema/serial-chat.schema.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface OperatorAppSceneProps {
  scene: SerialScene;
}

export const OperatorAppScene: React.FC<OperatorAppSceneProps> = ({ scene }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const config = scene.operatorApp;

  if (!config) {
    return null;
  }

  const currentSec = frame / fps;
  const enterFrame = Math.round(scene.startSec * fps);
  const revealFrame = Math.round(config.revealAtSec * fps);
  const alertFrame = Math.round((config.revealAtSec + 0.85) * fps);

  const panelOpacity = interpolate(frame, [enterFrame, enterFrame + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const showDuplicate = frame >= revealFrame;
  const dupSpring = spring({
    frame: Math.max(0, frame - revealFrame),
    fps,
    config: { damping: 17, stiffness: 220, mass: 0.85 },
  });
  const dupY = interpolate(dupSpring, [0, 1], [24, 0]);
  const dupOpacity = showDuplicate
    ? interpolate(frame, [revealFrame, revealFrame + 7], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  const showAlert = frame >= alertFrame;
  const alertSpring = spring({
    frame: Math.max(0, frame - alertFrame),
    fps,
    config: { damping: 16, stiffness: 210, mass: 0.9 },
  });
  const alertScale = interpolate(alertSpring, [0, 1], [0.95, 1]);
  const alertOpacity = showAlert
    ? interpolate(frame, [alertFrame, alertFrame + 7], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      })
    : 0;

  return (
    <div style={{ opacity: panelOpacity }}>
      {/* Full-bleed diagnostic app bar (0..1080, 56px symmetric inner padding). */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: SERIAL_SAFE_BOUNDS.contactHeaderTop,
          width: SERIAL_SAFE_BOUNDS.canvasWidth,
          padding: `18px ${SERIAL_SAFE_BOUNDS.upperLeft}px`,
          backgroundColor: 'rgba(15, 19, 28, 0.96)',
          borderTop: `1px solid ${showDuplicate ? 'rgba(255, 59, 78, 0.5)' : SERIAL_PALETTE.bubbleIncomingBorder}`,
          borderBottom: `1px solid ${showDuplicate ? 'rgba(255, 59, 78, 0.5)' : SERIAL_PALETTE.bubbleIncomingBorder}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            fontFamily: SERIAL_FONTS.mono,
            fontSize: 28,
            fontWeight: 700,
            color: SERIAL_PALETTE.textPrimary,
            letterSpacing: '0.04em',
          }}
        >
          {config.carrierName}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {/* Active diagnostic scan indicator (real live state). */}
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: 999,
              backgroundColor: showDuplicate
                ? SERIAL_PALETTE.accentDanger
                : SERIAL_PALETTE.accentNomorA,
            }}
          />
          <span
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 21,
              fontWeight: 600,
              color: showDuplicate
                ? SERIAL_PALETTE.accentDangerText
                : SERIAL_PALETTE.accentNomorA,
            }}
          >
            {showDuplicate ? 'ANOMALI SINYAL' : 'MEMINDAI...'}
          </span>
        </div>
      </div>

      {/* Upper Band symmetric telemetry cards (y: 418..820, completely above right action rail). */}
      <div
        style={{
          position: 'absolute',
          left: SERIAL_SAFE_BOUNDS.upperLeft,
          top: SERIAL_SAFE_BOUNDS.chatFeedTop - 6,
          width: SERIAL_SAFE_BOUNDS.upperWidth,
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          boxSizing: 'border-box',
        }}
      >
        {/* Two-column clock mismatch comparison */}
        <div style={{ display: 'flex', gap: 18 }}>
          <div
            style={{
              flex: 1,
              backgroundColor: SERIAL_PALETTE.bubbleIncoming,
              border: `1px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
              borderRadius: 16,
              padding: '20px 24px',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 20,
                color: SERIAL_PALETTE.textMuted,
                marginBottom: 8,
              }}
            >
              JAM LAYAR HP
            </div>
            <div
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 52,
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                color: SERIAL_PALETTE.textMuted,
                lineHeight: 1.05,
              }}
            >
              {config.frozenClock}
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 19,
                fontWeight: 600,
                color: SERIAL_PALETTE.accentDangerText,
              }}
            >
              TERHENTI
            </div>
          </div>

          <div
            style={{
              flex: 1,
              backgroundColor: SERIAL_PALETTE.bubbleIncoming,
              border: `1.5px solid ${SERIAL_PALETTE.accentNomorA}`,
              borderRadius: 16,
              padding: '20px 24px',
              boxSizing: 'border-box',
            }}
          >
            <div
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 20,
                color: SERIAL_PALETTE.accentNomorA,
                marginBottom: 8,
              }}
            >
              JAM JARINGAN
            </div>
            <div
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 52,
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                color: SERIAL_PALETTE.textPrimary,
                lineHeight: 1.05,
              }}
            >
              {config.realClock}
            </div>
            <div
              style={{
                marginTop: 8,
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 19,
                fontWeight: 600,
                color: SERIAL_PALETTE.accentNomorA,
              }}
            >
              WAKTU AKTUAL
            </div>
          </div>
        </div>

        {/* Sender trace rows inside Upper Band */}
        <div
          style={{
            backgroundColor: SERIAL_PALETTE.bubbleIncoming,
            border: `1px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
            borderLeft: `4px solid ${SERIAL_PALETTE.accentNomorA}`,
            borderRadius: 14,
            padding: '18px 24px',
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            boxSizing: 'border-box',
          }}
        >
          <div>
            <div
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 19,
                color: SERIAL_PALETTE.accentNomorA,
                marginBottom: 4,
              }}
            >
              NODE 01 (ASAL SMS)
            </div>
            <div
              style={{
                fontFamily: SERIAL_FONTS.sans,
                fontSize: 28,
                fontWeight: 600,
                color: SERIAL_PALETTE.textPrimary,
              }}
            >
              {config.activeSenderLabel}
            </div>
          </div>
          <div
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 20,
              color: SERIAL_PALETTE.textMuted,
            }}
          >
            TERCATAT
          </div>
        </div>

        {showDuplicate && (
          <div
            style={{
              transform: `translateY(${dupY}px)`,
              opacity: dupOpacity,
              backgroundColor: '#25141A',
              border: `1.5px solid ${SERIAL_PALETTE.accentDanger}`,
              borderLeft: `5px solid ${SERIAL_PALETTE.accentDanger}`,
              borderRadius: 14,
              padding: '18px 24px',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              boxSizing: 'border-box',
            }}
          >
            <div>
              <div
                style={{
                  fontFamily: SERIAL_FONTS.mono,
                  fontSize: 19,
                  fontWeight: 700,
                  color: SERIAL_PALETTE.accentDangerText,
                  marginBottom: 4,
                }}
              >
                NODE 02 (DUPLIKAT SIM)
              </div>
              <div
                style={{
                  fontFamily: SERIAL_FONTS.sans,
                  fontSize: 28,
                  fontWeight: 700,
                  color: SERIAL_PALETTE.textPrimary,
                }}
              >
                {config.duplicateSenderLabel}
              </div>
            </div>
            <div
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 20,
                fontWeight: 700,
                color: SERIAL_PALETTE.accentDangerText,
              }}
            >
              AKTIF
            </div>
          </div>
        )}
      </div>

      {/* Lower Band alert card strictly clears the 180px right action rail (width: 844, x <= 900). */}
      {showAlert && currentSec <= scene.endSec && (
        <div
          style={{
            position: 'absolute',
            left: SERIAL_SAFE_BOUNDS.lowerLeft,
            top: SERIAL_SAFE_BOUNDS.rightRailTop + 34,
            width: SERIAL_SAFE_BOUNDS.lowerWidth,
            transform: `scale(${alertScale.toFixed(3)})`,
            opacity: alertOpacity,
            backgroundColor: SERIAL_PALETTE.bg,
            border: `2px solid ${SERIAL_PALETTE.accentDanger}`,
            borderRadius: 18,
            padding: '26px 28px',
            boxShadow: '0 20px 52px rgba(0, 0, 0, 0.65)',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 20,
              fontWeight: 700,
              color: SERIAL_PALETTE.accentDangerText,
              letterSpacing: '0.08em',
              marginBottom: 10,
            }}
          >
            LOKASI PENGIRIM DUPLIKAT
          </div>
          <div
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 44,
              fontWeight: 800,
              color: SERIAL_PALETTE.textPrimary,
              lineHeight: 1.15,
              marginBottom: 10,
            }}
          >
            {config.distanceText}
          </div>
          <div
            style={{
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 28,
              fontWeight: 500,
              color: SERIAL_PALETTE.textMuted,
              lineHeight: 1.32,
            }}
          >
            {config.alertText}
          </div>
        </div>
      )}
    </div>
  );
};
