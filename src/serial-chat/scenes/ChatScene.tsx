import React from 'react';
import { interpolate, useCurrentFrame, useVideoConfig } from 'remotion';
import type {
  SerialMessage,
  SerialScene,
  SerialTypingGhost,
} from '../../schema/serial-chat.schema.js';
import { ChatBubble } from '../components/ChatBubble.js';
import { TypingIndicator } from '../components/TypingIndicator.js';
import { SERIAL_FONTS, SERIAL_PALETTE, SERIAL_SAFE_BOUNDS } from '../theme.js';

export interface ChatSceneProps {
  activeScene: SerialScene;
  allMessages: SerialMessage[];
  allTypingGhosts: SerialTypingGhost[];
  contactNameA: string;
  clock: string;
  knockFrames: number[];
}

export const ChatScene: React.FC<ChatSceneProps> = ({
  activeScene,
  allMessages,
  allTypingGhosts,
  contactNameA,
  clock,
  knockFrames,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const currentSec = frame / fps;

  // Keep up to the latest 4 delivered messages visible so thread continuity persists across scenes.
  const deliveredMessages = allMessages
    .filter((msg) => frame >= Math.round(msg.atSec * fps))
    .slice(-4);

  let activeTyping: { from: SerialMessage['from']; startFrame: number } | null = null;

  for (const msg of allMessages) {
    if (!msg.typingSec || msg.from === 'rani') {
      continue;
    }
    const startSec = msg.atSec - msg.typingSec;
    if (currentSec >= startSec && currentSec < msg.atSec) {
      activeTyping = { from: msg.from, startFrame: Math.round(startSec * fps) };
      break;
    }
  }

  if (!activeTyping) {
    for (const ghost of allTypingGhosts) {
      if (currentSec >= ghost.startSec && currentSec < ghost.endSec) {
        activeTyping = { from: ghost.from, startFrame: Math.round(ghost.startSec * fps) };
        break;
      }
    }
  }

  const recentKnock = knockFrames.some((kf) => frame >= kf && frame < kf + 26);
  const knockPulseOpacity = recentKnock
    ? interpolate(
        frame -
          (knockFrames.find((kf) => frame >= kf && frame < kf + 26) ?? frame),
        [0, 6, 26],
        [0, 1, 0],
        { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
      )
    : 0;

  return (
    <div
      style={{
        position: 'absolute',
        left: SERIAL_SAFE_BOUNDS.left,
        top: SERIAL_SAFE_BOUNDS.chatTop,
        width: SERIAL_SAFE_BOUNDS.width,
        height: SERIAL_SAFE_BOUNDS.chatBottom - SERIAL_SAFE_BOUNDS.chatTop,
        display: 'flex',
        flexDirection: 'column',
        boxSizing: 'border-box',
      }}
    >
      {/* Compact phone chat thread header */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '18px 24px',
          backgroundColor: 'rgba(18, 22, 32, 0.92)',
          border: `1px solid ${SERIAL_PALETTE.bubbleIncomingBorder}`,
          borderRadius: 16,
          marginBottom: 24,
          boxSizing: 'border-box',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 999,
              backgroundColor: SERIAL_PALETTE.bubbleIncoming,
              border: `2px solid ${SERIAL_PALETTE.accentNomorA}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 24,
              fontWeight: 700,
              color: SERIAL_PALETTE.accentNomorA,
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
              {contactNameA}
            </div>
            <div
              style={{
                fontFamily: SERIAL_FONTS.mono,
                fontSize: 20,
                color: activeTyping ? SERIAL_PALETTE.accentNomorA : SERIAL_PALETTE.textMuted,
                marginTop: 2,
              }}
            >
              {activeTyping ? 'mengetik...' : 'Nomor sendiri'}
            </div>
          </div>
        </div>

        {knockPulseOpacity > 0.05 && (
          <div
            style={{
              opacity: knockPulseOpacity,
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 22,
              fontWeight: 700,
              color: SERIAL_PALETTE.accentDanger,
              letterSpacing: '0.06em',
            }}
          >
            KETUKAN PINTU
          </div>
        )}
      </div>

      {/* Chat message feed flows top-down like a real SMS inbox */}
      <div
        style={{
          flex: 1,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-start',
          gap: 22,
          overflow: 'hidden',
          paddingTop: 8,
          paddingBottom: 12,
        }}
      >
        {deliveredMessages.map((msg, idx) => (
          <ChatBubble
            key={`${msg.from}-${msg.atSec}-${idx}`}
            message={msg}
            senderDisplayName={msg.from === 'nomor_b' ? 'Nomor B' : contactNameA}
            clockLabel={clock}
          />
        ))}

        {activeTyping && (
          <TypingIndicator
            visible
            startFrame={activeTyping.startFrame}
            senderName={activeTyping.from === 'nomor_b' ? 'Nomor B' : contactNameA}
            accentColor={
              activeTyping.from === 'nomor_b'
                ? SERIAL_PALETTE.accentDanger
                : SERIAL_PALETTE.accentNomorA
            }
          />
        )}
      </div>

      {/* Subtle atmospheric reaction cue in Scene 2 */}
      {activeScene.reactionNote && currentSec >= 10.2 && currentSec <= activeScene.endSec && (
        <div
          style={{
            marginTop: 6,
            fontFamily: SERIAL_FONTS.sans,
            fontSize: 24,
            fontStyle: 'italic',
            color: SERIAL_PALETTE.textMuted,
            textAlign: 'right',
            opacity: interpolate(currentSec, [10.2, 10.6], [0, 0.9], {
              extrapolateLeft: 'clamp',
              extrapolateRight: 'clamp',
            }),
          }}
        >
          {activeScene.reactionNote}
        </div>
      )}
    </div>
  );
};
