import React from 'react';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface ClockHudProps {
  clock: string;
  partNumber: number;
  totalParts: number;
  dangerPulse?: boolean;
}

export const ClockHud: React.FC<ClockHudProps> = ({
  clock,
  partNumber,
  totalParts,
  dangerPulse = false,
}) => {
  return (
    <div
      style={{
        position: 'absolute',
        left: SERIAL_SAFE_BOUNDS.left,
        top: SERIAL_SAFE_BOUNDS.headerTop,
        width: SERIAL_SAFE_BOUNDS.width,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        boxSizing: 'border-box',
        pointerEvents: 'none',
      }}
    >
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 12,
          padding: '8px 16px',
          borderRadius: 10,
          backgroundColor: 'rgba(11, 13, 18, 0.82)',
          border: `1px solid ${dangerPulse ? SERIAL_PALETTE.accentDanger : SERIAL_PALETTE.bubbleIncomingBorder}`,
        }}
      >
        <span
          style={{
            fontFamily: SERIAL_FONTS.mono,
            fontSize: 30,
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums',
            letterSpacing: '0.04em',
            color: dangerPulse ? SERIAL_PALETTE.accentDanger : SERIAL_PALETTE.textPrimary,
          }}
        >
          {clock}
        </span>
      </div>

      <div
        style={{
          fontFamily: SERIAL_FONTS.mono,
          fontSize: 22,
          fontWeight: 600,
          fontVariantNumeric: 'tabular-nums',
          color: SERIAL_PALETTE.textMuted,
          padding: '8px 14px',
          borderRadius: 10,
          backgroundColor: 'rgba(11, 13, 18, 0.72)',
        }}
      >
        PART {partNumber}/{totalParts}
      </div>
    </div>
  );
};
