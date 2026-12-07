import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { SERIAL_FONTS, SERIAL_PALETTE } from '../theme.js';

export interface TypingIndicatorProps {
  visible: boolean;
  startFrame: number;
  senderName: string;
  accentColor?: string;
}

export const TypingIndicator: React.FC<TypingIndicatorProps> = ({
  visible,
  startFrame,
  senderName,
  accentColor = SERIAL_PALETTE.accentNomorA,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (!visible) {
    return null;
  }

  const localFrame = Math.max(0, frame - startFrame);
  const entrance = spring({
    frame: localFrame,
    fps,
    config: { damping: 18, stiffness: 210, mass: 0.85 },
  });

  const translateY = interpolate(entrance, [0, 1], [16, 0]);
  const opacity = interpolate(localFrame, [0, 6], [0, 1], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        transform: `translateY(${translateY}px)`,
        opacity,
      }}
    >
      <div
        style={{
          fontFamily: SERIAL_FONTS.sans,
          fontSize: 22,
          fontWeight: 600,
          color: accentColor,
          marginBottom: 8,
          paddingLeft: 6,
        }}
      >
        {senderName} mengetik
      </div>
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          backgroundColor: SERIAL_PALETTE.bubbleIncoming,
          border: `1px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
          borderLeft: `4px solid ${accentColor}`,
          borderRadius: '22px 22px 22px 6px',
          padding: '22px 28px',
        }}
      >
        {[0, 1, 2].map((dotIndex) => {
          const phase = ((localFrame + dotIndex * 6) % 24) / 24;
          const wave = Math.sin(phase * Math.PI * 2);
          const dotY = interpolate(wave, [-1, 1], [3, -6]);
          const dotOpacity = interpolate(wave, [-1, 1], [0.35, 1]);
          return (
            <div
              key={dotIndex}
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                backgroundColor: SERIAL_PALETTE.textPrimary,
                transform: `translateY(${dotY}px)`,
                opacity: dotOpacity,
              }}
            />
          );
        })}
      </div>
    </div>
  );
};
