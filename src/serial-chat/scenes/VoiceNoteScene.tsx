import React from 'react';
import { interpolate, random, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SerialScene } from '../../schema/serial-chat.schema.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface VoiceNoteSceneProps {
  scene: SerialScene;
  clock: string;
}

function formatTimer(sec: number): string {
  const clamped = Math.max(0, Math.floor(sec));
  const mins = Math.floor(clamped / 60);
  const secs = clamped % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export const VoiceNoteScene: React.FC<VoiceNoteSceneProps> = ({ scene, clock }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const config = scene.voicenote;

  if (!config) {
    return null;
  }

  const currentSec = frame / fps;
  const enterFrame = Math.round(scene.startSec * fps);
  const localFrame = Math.max(0, frame - enterFrame);
  const cardSpring = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 220, mass: 0.85 },
  });
  const cardY = interpolate(cardSpring, [0, 1], [28, 0]);
  const cardOpacity = interpolate(localFrame, [0, 7], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const isPlaying = currentSec >= config.playingAtSec && currentSec <= config.endAtSec;
  const totalDuration = Math.max(0.5, config.endAtSec - config.playingAtSec);
  const progress = Math.max(
    0,
    Math.min(1, (currentSec - config.playingAtSec) / totalDuration),
  );
  const elapsedSec = Math.max(0, Math.min(totalDuration, currentSec - config.playingAtSec));

  const isDanger = config.accent === 'danger';
  const accentColor = isDanger ? SERIAL_PALETTE.accentDanger : SERIAL_PALETTE.accentNomorA;
  const accentText = isDanger ? SERIAL_PALETTE.accentDangerText : SERIAL_PALETTE.accentNomorA;

  const barCount = 28;
  const bars = Array.from({ length: barCount }, (_, idx) => {
    const baseHeight = 14 + Math.round(random(`vn-${scene.id}-${idx}`) * 44);
    const barPos = idx / (barCount - 1);
    const active = barPos <= progress;
    const liveBounce =
      isPlaying && Math.abs(barPos - progress) < 0.14
        ? 0.72 + 0.52 * Math.abs(Math.sin(frame * 0.38 + idx * 0.9))
        : 1;
    return {
      height: Math.min(64, Math.max(12, Math.round(baseHeight * liveBounce))),
      active,
    };
  });

  return (
    <>
      {/* Full-bleed edge-to-edge phone chat header matching ChatScene continuity. */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: SERIAL_SAFE_BOUNDS.contactHeaderTop,
          width: SERIAL_SAFE_BOUNDS.canvasWidth,
          padding: `18px ${SERIAL_SAFE_BOUNDS.upperLeft}px`,
          backgroundColor: 'rgba(15, 19, 28, 0.94)',
          borderTop: `1px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
          borderBottom: `1px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 54,
              height: 54,
              borderRadius: 999,
              backgroundColor: SERIAL_PALETTE.bubbleIncoming,
              border: `2px solid ${accentColor}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 24,
              fontWeight: 700,
              color: accentText,
            }}
          >
            R
          </div>
          <div>
            <div
              style={{
                fontFamily: SERIAL_FONTS.sans,
                fontSize: 32,
                fontWeight: 700,
                color: SERIAL_PALETTE.textPrimary,
                lineHeight: 1.15,
              }}
            >
              {config.senderName}
            </div>
            <div
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 20,
                color: isPlaying ? accentText : SERIAL_PALETTE.textMuted,
                marginTop: 2,
              }}
            >
              {isPlaying ? 'memutar pesan suara...' : 'Pesan suara masuk'}
            </div>
          </div>
        </div>

        <div
          style={{
            fontFamily: SERIAL_FONTS.mono,
            fontSize: 20,
            fontWeight: 600,
            color: accentText,
            letterSpacing: '0.05em',
          }}
        >
          VOICE NOTE
        </div>
      </div>

      {/* Incoming voice note card positioned cleanly inside Upper Band left column. */}
      <div
        style={{
          position: 'absolute',
          left: SERIAL_SAFE_BOUNDS.upperLeft,
          top: SERIAL_SAFE_BOUNDS.chatFeedTop + 36,
          width: 780,
          transform: `translateY(${cardY}px)`,
          opacity: cardOpacity,
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            fontFamily: SERIAL_FONTS.sans,
            fontSize: 22,
            fontWeight: 600,
            color: accentText,
            marginBottom: 10,
            paddingLeft: 6,
          }}
        >
          {config.senderName}
        </div>

        <div
          style={{
            backgroundColor: SERIAL_PALETTE.bubbleIncoming,
            border: `1px solid ${isDanger ? 'rgba(255, 59, 78, 0.5)' : SERIAL_PALETTE.bubbleIncomingBorder}`,
            borderLeft: `4px solid ${accentColor}`,
            borderRadius: '22px 22px 22px 6px',
            padding: '26px 28px',
            boxShadow: '0 14px 36px rgba(0, 0, 0, 0.42)',
            display: 'flex',
            flexDirection: 'column',
            gap: 20,
            boxSizing: 'border-box',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: 22 }}>
            {/* Play / Pause state emblem */}
            <div
              style={{
                width: 72,
                height: 72,
                borderRadius: 999,
                backgroundColor: SERIAL_PALETTE.bg,
                border: `2px solid ${accentColor}`,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              {isPlaying ? (
                <div style={{ display: 'flex', gap: 7 }}>
                  <div style={{ width: 7, height: 26, borderRadius: 2, backgroundColor: accentColor }} />
                  <div style={{ width: 7, height: 26, borderRadius: 2, backgroundColor: accentColor }} />
                </div>
              ) : (
                <div
                  style={{
                    width: 0,
                    height: 0,
                    marginLeft: 6,
                    borderTop: '14px solid transparent',
                    borderBottom: '14px solid transparent',
                    borderLeft: `22px solid ${accentColor}`,
                  }}
                />
              )}
            </div>

            {/* Deterministic audio waveform synced to playback progress */}
            <div
              style={{
                flex: 1,
                height: 68,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 5,
              }}
            >
              {bars.map((bar, idx) => (
                <div
                  key={idx}
                  style={{
                    width: 9,
                    height: bar.height,
                    borderRadius: 4,
                    backgroundColor: bar.active ? accentColor : '#3B455C',
                  }}
                />
              ))}
            </div>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 22,
              fontVariantNumeric: 'tabular-nums',
              color: SERIAL_PALETTE.textMuted,
            }}
          >
            <span style={{ color: isPlaying ? accentText : SERIAL_PALETTE.textMuted }}>
              {isPlaying ? formatTimer(elapsedSec) : '0:00'} / {config.durationLabel}
            </span>
            <span>{clock}</span>
          </div>
        </div>

        {config.statusNote && (
          <div
            style={{
              marginTop: 18,
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 25,
              fontStyle: 'italic',
              color: SERIAL_PALETTE.textMuted,
            }}
          >
            {config.statusNote}
          </div>
        )}
      </div>
    </>
  );
};
