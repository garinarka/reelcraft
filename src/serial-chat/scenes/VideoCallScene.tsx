import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SerialMessage, SerialScene } from '../../schema/serial-chat.schema.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface VideoCallSceneProps {
  scene: SerialScene;
  clock: string;
}

function formatCallDuration(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = Math.floor(clamped / 60)
    .toString()
    .padStart(2, '0');
  const secs = (clamped % 60).toString().padStart(2, '0');
  return `${mins}:${secs}`;
}

export const VideoCallScene: React.FC<VideoCallSceneProps> = ({ scene, clock }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const config = scene.videoCall;

  if (!config) {
    return null;
  }

  const currentSec = frame / fps;
  const isAnswered = currentSec >= config.autoAnswerAtSec;
  const answerFrame = Math.round(config.autoAnswerAtSec * fps);

  if (!isAnswered) {
    const enterFrame = Math.round(scene.startSec * fps);
    const ringPhase = Math.abs(Math.sin((frame - enterFrame) * 0.24));
    const nearAnswer = config.autoAnswerAtSec - currentSec < 0.7;

    return (
      <div
        style={{
          position: 'absolute',
          left: SERIAL_SAFE_BOUNDS.centerLeft,
          top: SERIAL_SAFE_BOUNDS.top + 80,
          width: SERIAL_SAFE_BOUNDS.centerWidth,
          height: SERIAL_SAFE_BOUNDS.height - 260,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        {/* Caller identity centered strictly at x = 540 */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22 }}>
          <div
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: SERIAL_PALETTE.accentDangerText,
            }}
          >
            PANGGILAN VIDEO MASUK
          </div>

          <div
            style={{
              width: 164,
              height: 164,
              borderRadius: 999,
              backgroundColor: SERIAL_PALETTE.bubbleIncoming,
              border: `3px solid ${SERIAL_PALETTE.accentDanger}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              transform: `scale(${(1 + ringPhase * 0.045).toFixed(3)})`,
              boxShadow: '0 20px 48px rgba(0, 0, 0, 0.55)',
            }}
          >
            <span
              style={{
                fontFamily: SERIAL_FONTS.sans,
                fontSize: 66,
                fontWeight: 800,
                color: SERIAL_PALETTE.textPrimary,
              }}
            >
              R
            </span>
          </div>

          <div
            style={{
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 54,
              fontWeight: 800,
              color: SERIAL_PALETTE.textPrimary,
              textAlign: 'center',
            }}
          >
            {config.callerName}
          </div>

          <div
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 24,
              color: nearAnswer ? SERIAL_PALETTE.accentDangerText : SERIAL_PALETTE.textMuted,
              textAlign: 'center',
            }}
          >
            {nearAnswer ? 'TERANGKAT OTOMATIS...' : config.callerSubtext}
          </div>
        </div>

        {/* Visual narrative phone controls (non-interactive video props inside safe center) */}
        <div
          style={{
            width: 480,
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 40,
          }}
        >
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 999,
                backgroundColor: '#25141A',
                border: `2px solid ${SERIAL_PALETTE.accentDanger}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 26,
                fontWeight: 700,
                color: SERIAL_PALETTE.accentDangerText,
              }}
            >
              X
            </div>
            <span
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 20,
                color: SERIAL_PALETTE.textMuted,
              }}
            >
              TOLAK
            </span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div
              style={{
                width: 96,
                height: 96,
                borderRadius: 999,
                backgroundColor: nearAnswer ? SERIAL_PALETTE.accentDanger : '#142622',
                border: `2px solid ${nearAnswer ? SERIAL_PALETTE.accentDanger : '#34D399'}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transform: `scale(${nearAnswer ? 1.12 : 1})`,
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 24,
                fontWeight: 800,
                color: SERIAL_PALETTE.textPrimary,
              }}
            >
              ON
            </div>
            <span
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 20,
                color: nearAnswer ? SERIAL_PALETTE.accentDangerText : SERIAL_PALETTE.textMuted,
              }}
            >
              TERIMA
            </span>
          </div>
        </div>
      </div>
    );
  }

  // Answered state: live POV feed HUD + urgent rescue chat notification banners.
  const callElapsed = currentSec - config.autoAnswerAtSec;
  const hudOpacity = interpolate(frame, [answerFrame, answerFrame + 8], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const activeMessages: SerialMessage[] = scene.messages.filter(
    (msg) => frame >= Math.round(msg.atSec * fps),
  );

  return (
    <div style={{ opacity: hudOpacity }}>
      {/* Full-bleed translucent live video call top bar */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: SERIAL_SAFE_BOUNDS.contactHeaderTop,
          width: SERIAL_SAFE_BOUNDS.canvasWidth,
          padding: `16px ${SERIAL_SAFE_BOUNDS.upperLeft}px`,
          backgroundColor: 'rgba(11, 13, 18, 0.84)',
          borderTop: '1px solid rgba(255, 59, 78, 0.45)',
          borderBottom: '1px solid rgba(255, 59, 78, 0.45)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          {/* Solid REC dot signals active video feed state without decorative glow. */}
          <div
            style={{
              width: 14,
              height: 14,
              borderRadius: 999,
              backgroundColor: SERIAL_PALETTE.accentDanger,
            }}
          />
          <span
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 24,
              fontWeight: 700,
              color: SERIAL_PALETTE.textPrimary,
              letterSpacing: '0.04em',
            }}
          >
            {config.viewLabel}
          </span>
        </div>

        <div
          style={{
            fontFamily: SERIAL_FONTS.mono,
            fontSize: 24,
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums',
            color: SERIAL_PALETTE.accentDangerText,
          }}
        >
          {formatCallDuration(callElapsed)}
        </div>
      </div>

      {/* Symmetric camera corner reticle brackets centered at x = 540 inside True Center */}
      <div
        style={{
          position: 'absolute',
          left: SERIAL_SAFE_BOUNDS.centerLeft,
          top: SERIAL_SAFE_BOUNDS.chatFeedTop + 18,
          width: SERIAL_SAFE_BOUNDS.centerWidth,
          height: 600,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: 36,
            height: 36,
            borderTop: '3px solid rgba(245, 247, 250, 0.5)',
            borderLeft: '3px solid rgba(245, 247, 250, 0.5)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: 0,
            right: 0,
            width: 36,
            height: 36,
            borderTop: '3px solid rgba(245, 247, 250, 0.5)',
            borderRight: '3px solid rgba(245, 247, 250, 0.5)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            left: 0,
            width: 36,
            height: 36,
            borderBottom: '3px solid rgba(245, 247, 250, 0.5)',
            borderLeft: '3px solid rgba(245, 247, 250, 0.5)',
          }}
        />
        <div
          style={{
            position: 'absolute',
            bottom: 0,
            right: 0,
            width: 36,
            height: 36,
            borderBottom: '3px solid rgba(245, 247, 250, 0.5)',
            borderRight: '3px solid rgba(245, 247, 250, 0.5)',
          }}
        />
      </div>

      {/* Urgent incoming SMS banner overlays from Nomor A during live video call */}
      {activeMessages.length > 0 && (
        <div
          style={{
            position: 'absolute',
            left: SERIAL_SAFE_BOUNDS.upperLeft,
            top: SERIAL_SAFE_BOUNDS.chatFeedTop + 26,
            width: 780,
            display: 'flex',
            flexDirection: 'column',
            gap: 16,
            boxSizing: 'border-box',
          }}
        >
          {activeMessages.slice(-2).map((msg, idx) => {
            const msgStart = Math.round(msg.atSec * fps);
            const s = spring({
              frame: Math.max(0, frame - msgStart),
              fps,
              config: { damping: 16, stiffness: 240, mass: 0.8 },
            });
            const ty = interpolate(s, [0, 1], [-28, 0]);
            return (
              <div
                key={`${msg.atSec}-${idx}`}
                style={{
                  transform: `translateY(${ty}px)`,
                  backgroundColor: 'rgba(18, 22, 32, 0.94)',
                  border: `1.5px solid ${SERIAL_PALETTE.accentNomorA}`,
                  borderLeft: `5px solid ${SERIAL_PALETTE.accentNomorA}`,
                  borderRadius: 16,
                  padding: '18px 24px',
                  boxShadow: '0 16px 38px rgba(0, 0, 0, 0.6)',
                  boxSizing: 'border-box',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    marginBottom: 6,
                    fontFamily: SERIAL_FONTS.mono,
                    fontSize: 20,
                    color: SERIAL_PALETTE.accentNomorA,
                  }}
                >
                  <span>SMS DARURAT : {config.callerName}</span>
                  <span>{clock}</span>
                </div>
                <div
                  style={{
                    fontFamily: SERIAL_FONTS.sans,
                    fontSize: 34,
                    fontWeight: 700,
                    lineHeight: 1.25,
                    color: SERIAL_PALETTE.textPrimary,
                  }}
                >
                  {msg.text}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
