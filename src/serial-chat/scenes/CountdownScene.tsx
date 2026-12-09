import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type {
  SerialMessage,
  SerialScene,
  SerialTypingGhost,
} from '../../schema/serial-chat.schema.js';
import { ChatScene } from './ChatScene.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface CountdownSceneProps {
  scene: SerialScene;
  allMessages: SerialMessage[];
  allTypingGhosts: SerialTypingGhost[];
  contactNameA: string;
  clock: string;
}

export const CountdownScene: React.FC<CountdownSceneProps> = ({
  scene,
  allMessages,
  allTypingGhosts,
  contactNameA,
  clock,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const countdown = scene.countdown;

  const currentSec = frame / fps;
  const isCounting =
    countdown !== undefined &&
    currentSec >= countdown.startSec &&
    currentSec < countdown.endSec;

  if (!isCounting || !countdown) {
    return (
      <ChatScene
        activeScene={scene}
        allMessages={allMessages}
        allTypingGhosts={allTypingGhosts}
        contactNameA={contactNameA}
        clock={clock}
        knockFrames={[]}
      />
    );
  }

  const totalCountdownSec = Math.max(0.1, countdown.endSec - countdown.startSec);
  const perStepSec = totalCountdownSec / countdown.from;
  const elapsedSec = Math.max(0, currentSec - countdown.startSec);
  const stepIndex = Math.min(countdown.from - 1, Math.floor(elapsedSec / perStepSec));
  const currentNumber = countdown.from - stepIndex;
  const stepProgress = (elapsedSec - stepIndex * perStepSec) / perStepSec;

  const numberScale = interpolate(stepProgress, [0, 0.25, 1], [1.26, 1.0, 0.92], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const numberOpacity = interpolate(stepProgress, [0, 0.12, 0.85, 1], [0.2, 1, 0.9, 0.35], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const progressBarPct = interpolate(
    currentSec,
    [countdown.startSec, countdown.endSec],
    [100, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const isFinalSecond = currentNumber === 1;

  return (
    <>
      <div style={{ opacity: 0.18 }}>
        <ChatScene
          activeScene={scene}
          allMessages={allMessages}
          allTypingGhosts={allTypingGhosts}
          contactNameA={contactNameA}
          clock={clock}
          knockFrames={[]}
        />
      </div>

      {/* Centered strictly on x = 540 (True Center) so countdown never drifts left. */}
      <div
        style={{
          position: 'absolute',
          left: SERIAL_SAFE_BOUNDS.centerLeft,
          top: SERIAL_SAFE_BOUNDS.top,
          width: SERIAL_SAFE_BOUNDS.centerWidth,
          height: SERIAL_SAFE_BOUNDS.height,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          background:
            'radial-gradient(circle at 50% 50%, rgba(11, 13, 18, 0.82) 0%, rgba(11, 13, 18, 0) 68%)',
          pointerEvents: 'none',
        }}
      >
        {countdown.label && (
          <div
            style={{
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 26,
              fontWeight: 700,
              letterSpacing: '0.12em',
              color: isFinalSecond ? SERIAL_PALETTE.accentDangerText : SERIAL_PALETTE.textMuted,
              marginBottom: 18,
              textTransform: 'uppercase',
            }}
          >
            {countdown.label}
          </div>
        )}

        <div
          style={{
            fontFamily: SERIAL_FONTS.mono,
            fontSize: 280,
            fontWeight: 800,
            lineHeight: 1,
            fontVariantNumeric: 'tabular-nums',
            color: isFinalSecond ? SERIAL_PALETTE.accentDanger : SERIAL_PALETTE.textPrimary,
            transform: `scale(${numberScale.toFixed(3)})`,
            opacity: numberOpacity,
          }}
        >
          {currentNumber}
        </div>

        <div
          style={{
            width: 340,
            height: 6,
            borderRadius: 999,
            backgroundColor: SERIAL_PALETTE.bubbleIncoming,
            marginTop: 28,
            overflow: 'hidden',
          }}
        >
          <div
            style={{
              width: `${progressBarPct.toFixed(1)}%`,
              height: '100%',
              backgroundColor: isFinalSecond
                ? SERIAL_PALETTE.accentDanger
                : SERIAL_PALETTE.accentNomorA,
            }}
          />
        </div>
      </div>
    </>
  );
};
