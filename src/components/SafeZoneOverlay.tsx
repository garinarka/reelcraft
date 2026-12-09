import React from 'react';
import { AbsoluteFill } from 'remotion';
import { CANVAS, SAFE_BANDS, SAFE_ZONE, STAGE_BANDS } from '../motion/safe-zone.js';

export interface SafeZoneOverlayProps {
  visible: boolean;
  mode?: 'box' | 'l-shaped';
}

const GUIDE_MASK = 'rgba(220, 38, 38, 0.24)';
const GUIDE_BORDER = 'rgba(248, 113, 113, 0.85)';

const labelStyle: React.CSSProperties = {
  fontFamily: 'ui-monospace, monospace',
  fontSize: 18,
  fontWeight: 700,
  color: '#FEF2F2',
  backgroundColor: 'rgba(127, 29, 29, 0.85)',
  padding: '4px 10px',
  borderRadius: 4,
  letterSpacing: '0.04em',
};

export const SafeZoneOverlay: React.FC<SafeZoneOverlayProps> = ({
  visible,
  mode = 'box',
}) => {
  if (!visible) {
    return null;
  }

  if (mode === 'l-shaped') {
    const topH = SAFE_BANDS.topUnsafeHeight;
    const bottomTop = SAFE_BANDS.bottomUnsafeTop;
    const railTop = SAFE_BANDS.rightRailTop;
    const railLeft = CANVAS.width - SAFE_BANDS.rightRailWidth;

    return (
      <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 999 }}>
        <div
          style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: CANVAS.width,
            height: topH,
            backgroundColor: GUIDE_MASK,
            borderBottom: `2px dashed ${GUIDE_BORDER}`,
            display: 'flex',
            alignItems: 'flex-end',
            justifyContent: 'center',
            paddingBottom: 14,
          }}
        >
          <span style={labelStyle}>UNSAFE TOP ({topH}px) : STATUS / TABS</span>
        </div>

        <div
          style={{
            position: 'absolute',
            top: bottomTop,
            left: 0,
            width: CANVAS.width,
            height: CANVAS.height - bottomTop,
            backgroundColor: GUIDE_MASK,
            borderTop: `2px dashed ${GUIDE_BORDER}`,
            display: 'flex',
            alignItems: 'flex-start',
            justifyContent: 'center',
            paddingTop: 18,
          }}
        >
          <span style={labelStyle}>UNSAFE BOTTOM ({CANVAS.height - bottomTop}px) : CAPTIONS / HANDLE</span>
        </div>

        {/* Lower-right action rail only (TikTok/Reels/Shorts buttons start mid-screen). */}
        <div
          style={{
            position: 'absolute',
            top: railTop,
            left: railLeft,
            width: SAFE_BANDS.rightRailWidth,
            height: bottomTop - railTop,
            backgroundColor: GUIDE_MASK,
            borderLeft: `2px dashed ${GUIDE_BORDER}`,
            borderTop: `2px dashed ${GUIDE_BORDER}`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ ...labelStyle, writingMode: 'vertical-rl' }}>
            RIGHT ACTION RAIL ({SAFE_BANDS.rightRailWidth}px)
          </span>
        </div>

        {/* Subtle 56px symmetric edge cushions in upper band and left lower band. */}
        <div
          style={{
            position: 'absolute',
            top: topH,
            left: 0,
            width: SAFE_BANDS.upper.left,
            height: bottomTop - topH,
            backgroundColor: 'rgba(220, 38, 38, 0.1)',
            borderRight: `1px dashed ${GUIDE_BORDER}`,
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: topH,
            left: SAFE_BANDS.upper.right,
            width: CANVAS.width - SAFE_BANDS.upper.right,
            height: railTop - topH,
            backgroundColor: 'rgba(220, 38, 38, 0.1)',
            borderLeft: `1px dashed ${GUIDE_BORDER}`,
          }}
        />
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{ pointerEvents: 'none', zIndex: 999 }}>
      <div
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: CANVAS.width,
          height: SAFE_ZONE.top,
          backgroundColor: GUIDE_MASK,
          borderBottom: `2px dashed ${GUIDE_BORDER}`,
          display: 'flex',
          alignItems: 'flex-end',
          justifyContent: 'center',
          paddingBottom: 14,
        }}
      >
        <span style={labelStyle}>UNSAFE TOP (240px) : STATUS / TABS</span>
      </div>

      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.bottom,
          left: 0,
          width: CANVAS.width,
          height: CANVAS.height - SAFE_ZONE.bottom,
          backgroundColor: GUIDE_MASK,
          borderTop: `2px dashed ${GUIDE_BORDER}`,
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'center',
          paddingTop: 18,
        }}
      >
        <span style={labelStyle}>UNSAFE BOTTOM (480px) : CAPTIONS / YELLOW BASKET</span>
      </div>

      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top,
          left: SAFE_ZONE.right,
          width: CANVAS.width - SAFE_ZONE.right,
          height: SAFE_ZONE.height,
          backgroundColor: GUIDE_MASK,
          borderLeft: `2px dashed ${GUIDE_BORDER}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        <span style={{ ...labelStyle, writingMode: 'vertical-rl' }}>
          RIGHT ACTION RAIL (160px)
        </span>
      </div>

      <div
        style={{
          position: 'absolute',
          top: SAFE_ZONE.top,
          left: 0,
          width: SAFE_ZONE.left,
          height: SAFE_ZONE.height,
          backgroundColor: 'rgba(220, 38, 38, 0.12)',
          borderRight: `1px dashed ${GUIDE_BORDER}`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: STAGE_BANDS.caption.top,
          left: SAFE_ZONE.left,
          width: SAFE_ZONE.width,
          height: STAGE_BANDS.caption.height,
          border: '1px dashed rgba(250, 204, 21, 0.75)',
          display: 'flex',
          alignItems: 'flex-start',
          justifyContent: 'flex-end',
          padding: 6,
        }}
      >
        <span
          style={{
            fontFamily: 'ui-monospace, monospace',
            fontSize: 14,
            color: '#FEF08A',
            backgroundColor: 'rgba(24, 24, 27, 0.7)',
            padding: '2px 6px',
            borderRadius: 3,
          }}
        >
          CAPTION BAND
        </span>
      </div>
    </AbsoluteFill>
  );
};
