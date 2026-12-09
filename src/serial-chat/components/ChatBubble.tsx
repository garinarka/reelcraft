import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import type { SerialMessage } from '../../schema/serial-chat.schema.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface ChatBubbleProps {
  message: SerialMessage;
  senderDisplayName: string;
  clockLabel: string;
}

export const ChatBubble: React.FC<ChatBubbleProps> = ({
  message,
  senderDisplayName,
  clockLabel,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const appearFrame = Math.round(message.atSec * fps);
  if (frame < appearFrame) {
    return null;
  }

  const localFrame = frame - appearFrame;
  const progress = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 240, mass: 0.8 },
  });

  const isOutgoing = message.from === 'rani';
  const isNomorB = message.from === 'nomor_b';
  const accentColor = isNomorB ? SERIAL_PALETTE.accentDanger : SERIAL_PALETTE.accentNomorA;
  const labelColor = isNomorB ? SERIAL_PALETTE.accentDangerText : SERIAL_PALETTE.accentNomorA;

  const translateY = interpolate(progress, [0, 1], [22, 0]);
  const scale = interpolate(progress, [0, 1], [0.96, 1]);
  const opacity = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: isOutgoing ? 'flex-end' : 'flex-start',
        width: '100%',
        // Keep outgoing bubbles clear of the 180px lower-right action rail.
        paddingRight: isOutgoing ? SERIAL_SAFE_BOUNDS.rightRailClearance : 0,
        transform: `translateY(${translateY}px) scale(${scale})`,
        transformOrigin: isOutgoing ? 'right bottom' : 'left bottom',
        opacity,
        boxSizing: 'border-box',
      }}
    >
      {!isOutgoing && (
        <div
          style={{
            fontFamily: SERIAL_FONTS.sans,
            fontSize: 22,
            fontWeight: 600,
            color: labelColor,
            marginBottom: 8,
            paddingLeft: 6,
            letterSpacing: '0.01em',
          }}
        >
          {senderDisplayName}
        </div>
      )}

      <div
        style={{
          maxWidth: isOutgoing ? 760 : 780,
          backgroundColor: isOutgoing
            ? SERIAL_PALETTE.bubbleOutgoing
            : SERIAL_PALETTE.bubbleIncoming,
          border: isOutgoing
            ? 'none'
            : `1px solid ${isNomorB ? 'rgba(255, 59, 78, 0.48)' : SERIAL_PALETTE.bubbleIncomingBorder}`,
          // Semantic left accent marks incoming sender identity (Nomor A cyan vs Nomor B red).
          borderLeft: isOutgoing ? 'none' : `4px solid ${accentColor}`,
          borderRadius: isOutgoing ? '22px 22px 6px 22px' : '22px 22px 22px 6px',
          padding: '20px 26px',
          boxSizing: 'border-box',
          boxShadow: '0 10px 26px rgba(0, 0, 0, 0.32)',
        }}
      >
        {/* Outgoing #F5F7FA on #2B6CFF (4.17:1) stays >=36px bold to satisfy WCAG AA large text. */}
        <div
          style={{
            fontFamily: SERIAL_FONTS.sans,
            fontSize: 38,
            fontWeight: isOutgoing ? 700 : 600,
            lineHeight: 1.28,
            color: SERIAL_PALETTE.textPrimary,
            wordBreak: 'break-word',
          }}
        >
          {message.text}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'flex-end',
            alignItems: 'center',
            gap: 8,
            marginTop: 8,
            fontFamily: SERIAL_FONTS.mono,
            fontSize: 20,
            fontVariantNumeric: 'tabular-nums',
            color: isOutgoing ? 'rgba(245, 247, 250, 0.92)' : SERIAL_PALETTE.textMuted,
          }}
        >
          <span>{clockLabel}</span>
          {isOutgoing && <span>{message.unreadTick ? '✓' : '✓✓'}</span>}
        </div>
      </div>
    </div>
  );
};
