import { z } from 'zod';
import { findEmDashes } from './hygiene.js';

export const SerialSceneTypeSchema = z.enum([
  'notification',
  'chat',
  'blackout',
  'voicenote',
  'videocall',
  'operator_app',
  'countdown',
  'endcard',
]);

export const SerialMessageSenderSchema = z.enum(['nomor_a', 'nomor_b', 'rani', 'dimas']);

export const SerialEffectSchema = z.enum([
  'glitch',
  'glitch_red',
  'shake',
  'blackout',
  'door_knock',
  'window_clue',
  'vignette_pulse',
]);

export const SerialRoomStateSchema = z.enum([
  'bed-lamp-on',
  'bed-lamp-off',
  'lamp-flicker',
  'window-freeze',
  'door-crack',
  'hallway-silhouette',
  'camera-behind',
  'sent-folder-twist',
  'none',
]);

export const SerialMessageSchema = z.object({
  from: SerialMessageSenderSchema,
  text: z.string().min(1).max(200),
  atSec: z.number().min(0),
  typingSec: z.number().min(0).max(10).optional(),
  unreadTick: z.boolean().optional(),
});

export const SerialTypingGhostSchema = z.object({
  from: SerialMessageSenderSchema,
  startSec: z.number().min(0),
  endSec: z.number().positive(),
});

export const SerialSpokenLineSchema = z.object({
  text: z.string().min(1).max(240),
  atSec: z.number().min(0),
  endSec: z.number().positive().optional(),
  audioFile: z.string().min(1).optional(),
  speakerLabel: z.string().min(1).max(40).optional(),
});

export const SerialSfxCueSchema = z.object({
  file: z.string().min(1),
  atSec: z.number().min(0),
  volume: z.number().min(0).max(2).default(0.85),
  note: z.string().max(120).optional(),
});

export const SerialWindowClueSchema = z.object({
  text: z.string().min(1).max(24),
  atSec: z.number().min(0),
  durationFrames: z.number().int().min(1).max(60),
});

export const SerialCountdownConfigSchema = z.object({
  from: z.number().int().min(1).max(10),
  startSec: z.number().min(0),
  endSec: z.number().positive(),
  label: z.string().max(64).optional(),
});

export const SerialEndCardConfigSchema = z.object({
  questionText: z.string().min(1).max(120),
  questionAtSec: z.number().min(0),
  continuationLabel: z.string().min(1).max(64).default('BERSAMBUNG'),
  nextPartTitle: z.string().min(1).max(80).optional(),
  ctaText: z.string().max(220).optional(),
  ctaAtSec: z.number().min(0),
  mode: z.enum(['linear', 'finale']).default('linear'),
});

export const SerialNotificationConfigSchema = z.object({
  senderName: z.string().min(1).max(48),
  previewLabel: z.string().min(1).max(80),
  heroText: z.string().min(1).max(120),
  heroAtSec: z.number().min(0),
  badgeLabel: z.string().min(1).max(32).default('SMS MASUK'),
  accent: z.enum(['cyan', 'danger']).default('cyan'),
});

export const SerialVoiceNoteConfigSchema = z.object({
  senderName: z.string().min(1).max(48),
  durationLabel: z.string().min(1).max(16),
  playingAtSec: z.number().min(0),
  endAtSec: z.number().positive(),
  accent: z.enum(['cyan', 'danger']).default('cyan'),
  statusNote: z.string().max(80).optional(),
});

export const SerialOperatorAppConfigSchema = z.object({
  carrierName: z.string().min(1).max(40).default('LOG JARINGAN SIM'),
  realClock: z.string().regex(/^\d{2}\.\d{2}$/),
  frozenClock: z.string().regex(/^\d{2}\.\d{2}$/),
  activeSenderLabel: z.string().min(1).max(64),
  duplicateSenderLabel: z.string().min(1).max(64),
  distanceText: z.string().min(1).max(80),
  alertText: z.string().min(1).max(120),
  revealAtSec: z.number().min(0),
});

export const SerialVideoCallConfigSchema = z.object({
  callerName: z.string().min(1).max(48),
  callerSubtext: z.string().min(1).max(64),
  autoAnswerAtSec: z.number().min(0),
  viewLabel: z.string().min(1).max(64),
  revealBehindAtSec: z.number().min(0),
});

export const SerialClockStepSchema = z.object({
  atSec: z.number().min(0),
  clock: z.string().regex(/^\d{2}\.\d{2}$/),
});

export const SerialSceneSchema = z.object({
  id: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Scene ID must be lowercase kebab-case'),
  startSec: z.number().min(0),
  endSec: z.number().positive(),
  type: SerialSceneTypeSchema,
  label: z.string().max(64).optional(),
  clockOverride: z
    .string()
    .regex(/^\d{2}\.\d{2}$/)
    .optional(),
  clockSteps: z.array(SerialClockStepSchema).optional(),
  messages: z.array(SerialMessageSchema).default([]),
  typingGhosts: z.array(SerialTypingGhostSchema).default([]),
  narration: SerialSpokenLineSchema.optional(),
  doorVoice: SerialSpokenLineSchema.optional(),
  sfx: z.array(SerialSfxCueSchema).default([]),
  effects: z.array(SerialEffectSchema).default([]),
  notification: SerialNotificationConfigSchema.optional(),
  voicenote: SerialVoiceNoteConfigSchema.optional(),
  operatorApp: SerialOperatorAppConfigSchema.optional(),
  videoCall: SerialVideoCallConfigSchema.optional(),
  countdown: SerialCountdownConfigSchema.optional(),
  windowClue: SerialWindowClueSchema.optional(),
  endcard: SerialEndCardConfigSchema.optional(),
  roomState: SerialRoomStateSchema.optional(),
  reactionNote: z.string().max(80).optional(),
  backgroundMedia: z.string().min(1).optional(),
});

export const SerialMusicBedSchema = z.object({
  file: z.string().min(1),
  startSec: z.number().min(0).default(0),
  volume: z.number().min(0).max(1).default(0.28),
  duckedVolume: z.number().min(0).max(1).default(0.14),
  description: z.string().max(160).optional(),
});

export const SerialProvenanceSchema = z.object({
  voiceoverSource: z.enum(['none', 'human', 'tts', 'hybrid']),
  ttsProvider: z.string().min(1).nullable(),
  visualSource: z.enum(['code-motion', 'hybrid-real-footage', 'ai-assisted']),
  notes: z.string().max(240).optional(),
});

export const SerialPartSchema = z
  .object({
    seriesId: z.string().regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    seriesTitle: z.string().min(1).max(120),
    part: z.number().int().min(1).max(20),
    totalParts: z.number().int().min(1).max(20).default(3),
    partTitle: z.string().min(1).max(120),
    fps: z.literal(30),
    width: z.literal(1080),
    height: z.literal(1920),
    clock: z.string().regex(/^\d{2}\.\d{2}$/, 'Clock must use HH.MM format (e.g. 21.47)'),
    contactNameA: z.string().min(1).max(48).default('Rani (Aku)'),
    vignetteLevel: z.number().min(0.2).max(0.95).default(0.42),
    provenance: SerialProvenanceSchema,
    music: SerialMusicBedSchema.optional(),
    scenes: z.array(SerialSceneSchema).min(1),
  })
  .superRefine((data, ctx) => {
    const seenIds = new Set<string>();
    for (let i = 0; i < data.scenes.length; i += 1) {
      const scene = data.scenes[i];
      if (!scene) {
        continue;
      }
      if (scene.endSec <= scene.startSec) {
        ctx.addIssue({
          code: 'custom',
          path: ['scenes', i, 'endSec'],
          message: `Scene "${scene.id}" endSec (${scene.endSec}) must exceed startSec (${scene.startSec})`,
        });
      }
      if (seenIds.has(scene.id)) {
        ctx.addIssue({
          code: 'custom',
          path: ['scenes', i, 'id'],
          message: `Duplicate serial scene id "${scene.id}"`,
        });
      }
      seenIds.add(scene.id);
    }

    for (const hitPath of findEmDashes(data)) {
      ctx.addIssue({
        code: 'custom',
        path: ['serial'],
        message: `Em dash character is forbidden at ${hitPath}`,
      });
    }
  });

export type SerialPart = z.infer<typeof SerialPartSchema>;
export type SerialScene = z.infer<typeof SerialSceneSchema>;
export type SerialMessage = z.infer<typeof SerialMessageSchema>;
export type SerialSceneType = z.infer<typeof SerialSceneTypeSchema>;
export type SerialEffect = z.infer<typeof SerialEffectSchema>;
export type SerialSfxCue = z.infer<typeof SerialSfxCueSchema>;
export type SerialSpokenLine = z.infer<typeof SerialSpokenLineSchema>;
export type SerialTypingGhost = z.infer<typeof SerialTypingGhostSchema>;
export type SerialRoomState = z.infer<typeof SerialRoomStateSchema>;

export function getSerialDurationSec(part: SerialPart): number {
  return part.scenes.reduce((maxEnd, scene) => Math.max(maxEnd, scene.endSec), 0);
}

export function getSerialDurationInFrames(part: SerialPart): number {
  return Math.max(1, Math.round(getSerialDurationSec(part) * part.fps));
}

export function resolveSerialClock(part: SerialPart, scene: SerialScene, currentSec: number): string {
  if (scene.clockSteps && scene.clockSteps.length > 0) {
    let activeClock = scene.clockOverride ?? part.clock;
    for (const step of scene.clockSteps) {
      if (currentSec >= step.atSec) {
        activeClock = step.clock;
      }
    }
    return activeClock;
  }
  return scene.clockOverride ?? part.clock;
}
