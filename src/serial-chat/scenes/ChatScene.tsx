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

  const latestMessage = deliveredMessages[deliveredMessages.length - 1];
  const isDangerThread = latestMessage?.from === 'nomor_b';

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

  const firstSceneMsgAt = activeScene.messages[0]?.atSec;
  const reactionRevealSec =
    firstSceneMsgAt !== undefined ? firstSceneMsgAt + 0.65 : activeScene.startSec + 0.8;

  const headerAccent =
    isDangerThread || activeTyping?.from === 'nomor_b'
      ? SERIAL_PALETTE.accentDanger
      : SERIAL_PALETTE.accentNomorA;
  const headerAccentText =
    isDangerThread || activeTyping?.from === 'nomor_b'
      ? SERIAL_PALETTE.accentDangerText
      : SERIAL_PALETTE.accentNomorA;

  return (
    <>
      {/* Full-bleed edge-to-edge phone chat header inside symmetric Upper Band (56px inner padding). */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          top: SERIAL_SAFE_BOUNDS.contactHeaderTop,
          width: SERIAL_SAFE_BOUNDS.canvasWidth,
          padding: `18px ${SERIAL_SAFE_BOUNDS.upperLeft}px`,
          backgroundColor: 'rgba(15, 19, 28, 0.94)',
          borderTop: `1px solid ${isDangerThread ? 'rgba(255, 59, 78, 0.45)' : SERIAL_PALETTE.bubbleIncomingBorder}`,
          borderBottom: `1px solid ${isDangerThread ? 'rgba(255, 59, 78, 0.45)' : SERIAL_PALETTE.bubbleIncomingBorder}`,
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
              border: `2px solid ${headerAccent}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 24,
              fontWeight: 700,
              color: headerAccentText,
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
                color: activeTyping || isDangerThread ? headerAccentText : SERIAL_PALETTE.textMuted,
                marginTop: 2,
              }}
            >
              {activeTyping
                ? 'mengetik...'
                : isDangerThread
                  ? 'Sinyal duplikat aktif'
                  : 'Nomor sendiri'}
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
              color: SERIAL_PALETTE.accentDangerText,
              letterSpacing: '0.06em',
            }}
          >
            KETUKAN PINTU
          </div>
        )}
      </div>

      {/* Chat message feed flows top-down; incoming stops well left of right rail, outgoing clears 180px rail. */}
      <div
        style={{
          position: 'absolute',
          left: SERIAL_SAFE_BOUNDS.upperLeft,
          top: SERIAL_SAFE_BOUNDS.chatFeedTop,
          width: SERIAL_SAFE_BOUNDS.upperWidth,
          height: SERIAL_SAFE_BOUNDS.chatBottom - SERIAL_SAFE_BOUNDS.chatFeedTop,
          display: 'flex',
          flexDirection: 'column',
          boxSizing: 'border-box',
        }}
      >
        <div
          style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'flex-start',
            gap: 22,
            overflow: 'hidden',
            paddingTop: 4,
            paddingBottom: 12,
          }}
        >
          {deliveredMessages.map((msg, idx) => (
            <ChatBubble
              key={`${msg.from}-${msg.atSec}-${idx}`}
              message={msg}
              senderDisplayName={msg.from === 'nomor_b' ? `${contactNameA} - Duplikat` : contactNameA}
              clockLabel={clock}
            />
          ))}

          {activeTyping && (
            <TypingIndicator
              visible
              startFrame={activeTyping.startFrame}
              senderName={
                activeTyping.from === 'nomor_b' ? `${contactNameA} - Duplikat` : contactNameA
              }
              accentColor={
                activeTyping.from === 'nomor_b'
                  ? SERIAL_PALETTE.accentDanger
                  : SERIAL_PALETTE.accentNomorA
              }
            />
          )}
        </div>

        {/* Left-aligned atmospheric reaction cue keeps clear of lower-right platform icons. */}
        {activeScene.reactionNote &&
          currentSec >= reactionRevealSec &&
          currentSec <= activeScene.endSec && (
            <div
              style={{
                marginTop: 6,
                maxWidth: SERIAL_SAFE_BOUNDS.lowerWidth - 24,
                fontFamily: SERIAL_FONTS.sans,
                fontSize: 24,
                fontStyle: 'italic',
                color: SERIAL_PALETTE.textMuted,
                textAlign: 'left',
                opacity: interpolate(
                  currentSec,
                  [reactionRevealSec, reactionRevealSec + 0.4],
                  [0, 0.92],
                  {
                    extrapolateLeft: 'clamp',
                    extrapolateRight: 'clamp',
                  },
                ),
              }}
            >
              {activeScene.reactionNote}
            </div>
          )}
      </div>
    </>
  );
};
