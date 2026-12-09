import React from 'react';
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { ensureBrandFontsLoaded } from '../brands/fonts.js';
import { SafeZoneOverlay } from '../components/SafeZoneOverlay.js';
import type {
  SerialMessage,
  SerialPart,
  SerialScene,
  SerialTypingGhost,
} from '../schema/serial-chat.schema.js';
import {
  getSerialDurationInFrames,
  resolveSerialClock,
} from '../schema/serial-chat.schema.js';
import { ClockHud } from './components/ClockHud.js';
import { GlitchOverlay } from './components/GlitchOverlay.js';
import { PhoneShakeStage } from './components/PhoneShakeStage.js';
import {
  isWindowClueFrameActive,
  RoomBackdrop,
  type RoomVisualState,
} from './components/RoomBackdrop.js';
import { SerialChatAudio } from './components/SerialChatAudio.js';
import { WordSubtitle } from './components/WordSubtitle.js';
import { BlackoutScene } from './scenes/BlackoutScene.js';
import { ChatScene } from './scenes/ChatScene.js';
import { CountdownScene } from './scenes/CountdownScene.js';
import { EndCardScene } from './scenes/EndCardScene.js';
import { NotificationScene } from './scenes/NotificationScene.js';
import { OperatorAppScene } from './scenes/OperatorAppScene.js';
import { VideoCallScene } from './scenes/VideoCallScene.js';
import { VoiceNoteScene } from './scenes/VoiceNoteScene.js';
import { SERIAL_PALETTE } from './theme.js';

export type SerialChatCompositionProps = {
  part: SerialPart;
  showSafeZone?: boolean;
  includeAudio?: boolean;
};

function findActiveScene(scenes: SerialScene[], currentSec: number): SerialScene {
  for (const scene of scenes) {
    if (currentSec >= scene.startSec && currentSec < scene.endSec) {
      return scene;
    }
  }
  return scenes[scenes.length - 1]!;
}

export function computeSerialGlitchState(
  part: SerialPart,
  frame: number,
  fps: number,
): { intensity: number; redDominant: boolean } {
  const currentSec = frame / fps;
  let intensity = 0;
  let redDominant = false;

  for (const scene of part.scenes) {
    if (
      scene.type === 'blackout' &&
      scene.roomState === 'bed-lamp-off' &&
      scene.effects.includes('glitch_red') &&
      currentSec >= scene.startSec + 1.0 &&
      currentSec < scene.endSec
    ) {
      intensity = Math.max(intensity, 0.88);
      redDominant = true;
    }

    if (isWindowClueFrameActive(frame, fps, scene.windowClue)) {
      intensity = Math.max(intensity, 0.36);
      redDominant = true;
    }

    for (const sfx of scene.sfx) {
      if (!sfx.file.includes('glitch')) {
        continue;
      }
      const startFrame = Math.round(sfx.atSec * fps);
      const dt = frame - startFrame;
      if (dt >= 0 && dt < 12) {
        const decay = 1 - dt / 12;
        intensity = Math.max(intensity, decay * 0.72);
        if (scene.effects.includes('glitch_red')) {
          redDominant = true;
        }
      }
    }
  }

  return { intensity, redDominant };
}

export const SerialChatComposition: React.FC<SerialChatCompositionProps> = ({
  part,
  showSafeZone = false,
  includeAudio = true,
}) => {
  ensureBrandFontsLoaded('studio-slate');

  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const totalFrames = getSerialDurationInFrames(part);
  const currentSec = frame / fps;

  const activeScene = findActiveScene(part.scenes, currentSec);
  const activeClock = resolveSerialClock(part, activeScene, currentSec);

  const allMessages: SerialMessage[] = [];
  const allTypingGhosts: SerialTypingGhost[] = [];
  const shakeFrames: number[] = [];
  const knockFrames: number[] = [];

  for (const scene of part.scenes) {
    // VideoCall rescue banners stay scoped to their call scene rather than polluting prior chat feeds.
    if (scene.type !== 'videocall') {
      allMessages.push(...scene.messages);
    }
    allTypingGhosts.push(...scene.typingGhosts);
    for (const cue of scene.sfx) {
      const f = Math.round(cue.atSec * fps);
      if (cue.file.includes('vibrate') || cue.file.includes('door-slam')) {
        shakeFrames.push(f);
      }
      if (cue.file.includes('knock')) {
        knockFrames.push(f);
      }
    }
  }

  const isHardBlackout =
    activeScene.type === 'blackout' &&
    activeScene.roomState === 'bed-lamp-off' &&
    currentSec - activeScene.startSec < 1.0;

  let roomState: RoomVisualState = activeScene.roomState ?? 'none';
  if (
    activeScene.type === 'blackout' &&
    activeScene.roomState === 'bed-lamp-off' &&
    currentSec - activeScene.startSec >= 1.0
  ) {
    roomState = 'lamp-flicker';
  }
  if (
    activeScene.type === 'videocall' &&
    activeScene.videoCall &&
    currentSec < activeScene.videoCall.autoAnswerAtSec
  ) {
    roomState = 'none';
  }
  if (
    activeScene.type === 'endcard' &&
    activeScene.endcard &&
    currentSec >= activeScene.endcard.questionAtSec
  ) {
    roomState = 'none';
  }

  const glitch = computeSerialGlitchState(part, frame, fps);
  const showClock =
    activeScene.type !== 'notification' &&
    !isHardBlackout &&
    !(
      activeScene.type === 'endcard' &&
      activeScene.endcard &&
      currentSec >= activeScene.endcard.questionAtSec
    );

  const activeSubtitle = activeScene.doorVoice
    ? { line: activeScene.doorVoice, variant: 'door' as const }
    : activeScene.narration
      ? { line: activeScene.narration, variant: 'narration' as const }
      : null;

  return (
    <AbsoluteFill style={{ backgroundColor: SERIAL_PALETTE.bg }}>
      <PhoneShakeStage
        shakeFrames={shakeFrames}
        vignetteLevel={part.vignetteLevel}
        totalFrames={totalFrames}
      >
        <RoomBackdrop
          roomState={roomState}
          sceneStartSec={activeScene.startSec}
          sceneEndSec={activeScene.endSec}
          windowClue={activeScene.windowClue}
          backgroundMedia={activeScene.backgroundMedia}
          knockFrames={knockFrames}
        />

        {activeScene.type === 'notification' && (
          <NotificationScene scene={activeScene} clock={activeClock} />
        )}

        {activeScene.type === 'chat' && (
          <ChatScene
            activeScene={activeScene}
            allMessages={allMessages}
            allTypingGhosts={allTypingGhosts}
            contactNameA={part.contactNameA}
            clock={activeClock}
            knockFrames={knockFrames}
          />
        )}

        {activeScene.type === 'voicenote' && (
          <VoiceNoteScene scene={activeScene} clock={activeClock} />
        )}

        {activeScene.type === 'operator_app' && <OperatorAppScene scene={activeScene} />}

        {activeScene.type === 'videocall' && (
          <VideoCallScene scene={activeScene} clock={activeClock} />
        )}

        {activeScene.type === 'countdown' && (
          <CountdownScene
            scene={activeScene}
            allMessages={allMessages}
            allTypingGhosts={allTypingGhosts}
            contactNameA={part.contactNameA}
            clock={activeClock}
          />
        )}

        {activeScene.type === 'blackout' && activeScene.roomState === 'bed-lamp-off' && (
          <BlackoutScene scene={activeScene} />
        )}

        {activeScene.type === 'endcard' && <EndCardScene scene={activeScene} />}
      </PhoneShakeStage>

      {showClock && (
        <ClockHud
          clock={activeClock}
          partNumber={part.part}
          totalParts={part.totalParts}
          dangerPulse={
            (glitch.redDominant && glitch.intensity > 0.25) ||
            activeScene.type === 'operator_app' ||
            activeScene.type === 'videocall'
          }
        />
      )}

      {activeSubtitle && (
        <WordSubtitle line={activeSubtitle.line} variant={activeSubtitle.variant} />
      )}

      <GlitchOverlay
        intensity={glitch.intensity}
        seedPrefix={`${part.seriesId}-p${part.part}`}
        redDominant={glitch.redDominant}
      />

      {includeAudio && <SerialChatAudio part={part} />}

      <SafeZoneOverlay visible={showSafeZone} mode="l-shaped" />
    </AbsoluteFill>
  );
};
