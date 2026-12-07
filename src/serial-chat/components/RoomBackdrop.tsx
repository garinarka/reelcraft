import React from 'react';
import {
  AbsoluteFill,
  Img,
  interpolate,
  random,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import type { SerialWindowClueSchema } from '../../schema/serial-chat.schema.js';
import type { z } from 'zod';
import { SERIAL_FONTS, SERIAL_PALETTE } from '../theme.js';

export type RoomVisualState =
  | 'bed-lamp-on'
  | 'bed-lamp-off'
  | 'lamp-flicker'
  | 'window-freeze'
  | 'none';

export interface RoomBackdropProps {
  roomState: RoomVisualState;
  windowClue?: z.infer<typeof SerialWindowClueSchema>;
  backgroundMedia?: string;
  knockFrames?: number[];
}

export function isWindowClueFrameActive(
  frame: number,
  fps: number,
  clue?: z.infer<typeof SerialWindowClueSchema>,
): boolean {
  if (!clue) {
    return false;
  }
  const startFrame = Math.round(clue.atSec * fps);
  const endExclusive = startFrame + clue.durationFrames;
  return frame >= startFrame && frame < endExclusive;
}

export const RoomBackdrop: React.FC<RoomBackdropProps> = ({
  roomState,
  windowClue,
  backgroundMedia,
  knockFrames = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  if (roomState === 'none') {
    return <AbsoluteFill style={{ backgroundColor: SERIAL_PALETTE.bg }} />;
  }

  if (roomState === 'bed-lamp-off') {
    return <AbsoluteFill style={{ backgroundColor: SERIAL_PALETTE.bgBlackout }} />;
  }

  if (backgroundMedia) {
    return (
      <AbsoluteFill style={{ backgroundColor: SERIAL_PALETTE.bg }}>
        <Img
          src={staticFile(backgroundMedia)}
          style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.48 }}
        />
      </AbsoluteFill>
    );
  }

  const clueVisible = isWindowClueFrameActive(frame, fps, windowClue);
  const clueOpacity = clueVisible
    ? 0.28 + random(`clue-flicker-${frame}`) * 0.2
    : 0;

  // Subtle acoustic ripple on the kos door edge whenever a door knock hits.
  let activeKnockRipple = 0;
  for (const kf of knockFrames) {
    const dt = frame - kf;
    if (dt >= 0 && dt < 22) {
      activeKnockRipple = Math.max(activeKnockRipple, 1 - dt / 22);
    }
  }

  if (roomState === 'window-freeze') {
    // Slow ominous push-in toward Rani's frozen face beside the night kos window.
    const pushScale = interpolate(frame, [1140, 1350], [1.0, 1.075], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ backgroundColor: SERIAL_PALETTE.bg, overflow: 'hidden' }}>
        <AbsoluteFill style={{ transform: `scale(${pushScale})`, transformOrigin: '52% 44%' }}>
          <svg
            viewBox="0 0 1080 1920"
            width="1080"
            height="1920"
            style={{ width: '100%', height: '100%' }}
          >
            <defs>
              <linearGradient id="nightGlass" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#141C2B" />
                <stop offset="55%" stopColor="#0D121C" />
                <stop offset="100%" stopColor="#07090E" />
              </linearGradient>
              <radialGradient id="phoneFaceGlow" cx="38%" cy="55%" r="48%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.24" />
                <stop offset="55%" stopColor="#1E2330" stopOpacity="0.12" />
                <stop offset="100%" stopColor="#0B0D12" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Dark kos wall */}
            <rect width="1080" height="1920" fill="#0B0D12" />

            {/* Kos window frame on upper-right side */}
            <g transform="translate(470, 260)">
              <rect
                x="0"
                y="0"
                width="490"
                height="680"
                rx="8"
                fill="url(#nightGlass)"
                stroke="#232B3D"
                strokeWidth="12"
              />
              {/* Distant kos rooftop silhouettes through glass */}
              <path
                d="M12 520 L110 470 L185 495 L290 440 L370 465 L478 430 L478 668 L12 668 Z"
                fill="#070A10"
                opacity="0.88"
              />
              {/* Subtle glass diagonal reflection streaks */}
              <polygon points="40,12 130,12 12,320 12,210" fill="#F5F7FA" opacity="0.035" />
              <polygon points="240,12 310,12 70,668 12,668" fill="#F5F7FA" opacity="0.028" />
              {/* Window mullion bars */}
              <line x1="245" y1="0" x2="245" y2="680" stroke="#1E2534" strokeWidth="10" />
              <line x1="0" y1="340" x2="490" y2="340" stroke="#1E2534" strokeWidth="10" />

              {/* Hidden 12-frame Easter egg reflection "22.00" at 0:41 (frames 1230..1241) */}
              {clueVisible && windowClue && (
                <g opacity={clueOpacity}>
                  <text
                    x="246"
                    y="232"
                    textAnchor="middle"
                    fill={SERIAL_PALETTE.accentDanger}
                    fontFamily={SERIAL_FONTS.mono}
                    fontSize="94"
                    fontWeight="700"
                    letterSpacing="8"
                    transform="skewX(-7)"
                  >
                    {windowClue.text}
                  </text>
                  <text
                    x="252"
                    y="236"
                    textAnchor="middle"
                    fill={SERIAL_PALETTE.accentNomorA}
                    opacity="0.28"
                    fontFamily={SERIAL_FONTS.mono}
                    fontSize="94"
                    fontWeight="700"
                    letterSpacing="8"
                    transform="skewX(-7)"
                  >
                    {windowClue.text}
                  </text>
                </g>
              )}
            </g>

            {/* Phone screen cold cyan rim light on Rani's frozen face */}
            <rect width="1080" height="1920" fill="url(#phoneFaceGlow)" />

            {/* Stylized noir close-up of Rani (frozen gaze, grey horizontal-striped t-shirt) */}
            <g transform="translate(80, 560)">
              {/* Hair back mass */}
              <path
                d="M170 210 C150 90, 250 30, 365 45 C475 60, 535 145, 515 290 C505 390, 485 480, 465 560 L145 560 C140 430, 145 310, 170 210 Z"
                fill="#111520"
              />
              {/* Neck */}
              <rect x="285" y="455" width="108" height="140" rx="34" fill="#2A303E" />
              {/* Grey striped t-shirt shoulders (series continuity) */}
              <clipPath id="raniShirtClose">
                <path d="M55 690 C95 570, 215 530, 340 530 C465 530, 585 575, 625 690 L660 980 L20 980 Z" />
              </clipPath>
              <g clipPath="url(#raniShirtClose)">
                <rect x="20" y="530" width="640" height="460" fill="#4B5568" />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((row) => (
                  <rect
                    key={row}
                    x="20"
                    y={555 + row * 44}
                    width="640"
                    height="18"
                    fill="#262C39"
                  />
                ))}
                {/* Collar trim */}
                <path
                  d="M245 530 Q340 605 435 530"
                  fill="none"
                  stroke="#1E2330"
                  strokeWidth="16"
                />
              </g>

              {/* Face silhouette with dramatic chiaroscuro half-lighting from phone screen */}
              <defs>
                <linearGradient id="faceNoirShade" x1="0" y1="0.3" x2="1" y2="0.6">
                  <stop offset="0%" stopColor="#4A5A70" />
                  <stop offset="48%" stopColor="#2E3648" />
                  <stop offset="100%" stopColor="#141822" />
                </linearGradient>
                <linearGradient id="shirtNoirShade" x1="0" y1="0" x2="1" y2="0.2">
                  <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.14" />
                  <stop offset="45%" stopColor="#0B0D12" stopOpacity="0" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0.58" />
                </linearGradient>
              </defs>
              <g clipPath="url(#raniShirtClose)">
                <rect x="20" y="530" width="640" height="460" fill="url(#shirtNoirShade)" />
              </g>
              <path
                d="M210 245 C210 142, 276 105, 345 105 C420 105, 480 154, 480 256 C480 368, 420 470, 345 484 C270 470, 210 368, 210 245 Z"
                fill="url(#faceNoirShade)"
              />
              {/* Cheek & nose bridge shadow sculpting */}
              <path
                d="M346 250 L338 342 L358 348"
                fill="none"
                stroke="#181D29"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.7"
              />
              {/* Layered bangs and side hair strands */}
              <path
                d="M192 232 C216 112, 336 82, 496 168 C472 108, 396 72, 322 76 C228 82, 180 156, 192 232 Z"
                fill="#0C0F17"
              />
              <path
                d="M196 220 C190 310, 198 415, 224 495 L168 495 C154 395, 160 280, 196 220 Z"
                fill="#0D1018"
                opacity="0.88"
              />
              {/* Frozen wide eyes reflecting cold cyan phone light */}
              <g>
                <path
                  d="M256 284 Q288 264 318 284 Q288 298 256 284 Z"
                  fill="#DCE4F0"
                  opacity="0.9"
                />
                <circle cx="290" cy="283" r="9.5" fill="#0B0D12" />
                <circle cx="293" cy="280" r="2.8" fill="#22D3EE" />

                <path
                  d="M374 284 Q404 264 434 284 Q404 298 374 284 Z"
                  fill="#C4CEDE"
                  opacity="0.72"
                />
                <circle cx="404" cy="283" r="9.5" fill="#0B0D12" />
                <circle cx="407" cy="280" r="2.8" fill="#22D3EE" opacity="0.8" />
              </g>
              {/* Tense uneven brows */}
              <path d="M250 258 Q286 246 320 262" fill="none" stroke="#10141F" strokeWidth="7" strokeLinecap="round" />
              <path d="M372 262 Q404 246 438 256" fill="none" stroke="#10141F" strokeWidth="7" strokeLinecap="round" />
              {/* Parted tense lips */}
              <path d="M316 396 Q345 389 374 396" fill="none" stroke="#121621" strokeWidth="6" strokeLinecap="round" />
              <path d="M326 404 Q345 408 364 404" fill="none" stroke="#1A202E" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
            </g>
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  // Default kos bedroom backdrop (`bed-lamp-on` / `lamp-flicker`) behind chat UI.
  const lampOpacity =
    roomState === 'lamp-flicker'
      ? random(`lamp-flicker-${frame}`) > 0.35
        ? 0.24
        : 0.04
      : 0.22;

  return (
    <AbsoluteFill style={{ backgroundColor: SERIAL_PALETTE.bg, overflow: 'hidden' }}>
      <svg
        viewBox="0 0 1080 1920"
        width="1080"
        height="1920"
        style={{ width: '100%', height: '100%' }}
      >
        <defs>
          <radialGradient id="kosLamp" cx="84%" cy="18%" r="48%">
            <stop offset="0%" stopColor="#D6B485" stopOpacity={lampOpacity} />
            <stop offset="55%" stopColor="#3B4256" stopOpacity={lampOpacity * 0.45} />
            <stop offset="100%" stopColor="#0B0D12" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="1080" height="1920" fill="#0B0D12" />
        <rect width="1080" height="1920" fill="url(#kosLamp)" />

        {/* Subtle kos room architecture: window frame on left, door silhouette on right */}
        <g opacity="0.42">
          <rect
            x="70"
            y="180"
            width="280"
            height="360"
            rx="6"
            fill="#101522"
            stroke="#1F2638"
            strokeWidth="6"
          />
          <line x1="210" y1="180" x2="210" y2="540" stroke="#1F2638" strokeWidth="5" />
          <line x1="70" y1="360" x2="350" y2="360" stroke="#1F2638" strokeWidth="5" />

          {/* Kos door frame on right side */}
          <rect
            x="845"
            y="340"
            width="210"
            height="840"
            fill="#10131C"
            stroke="#22293B"
            strokeWidth="5"
          />
          <circle cx="878" cy="780" r="10" fill="#323C54" />
        </g>

        {/* Subtle silhouette of Rani reclining in grey striped t-shirt along lower bed plane */}
        <g opacity="0.34" transform="translate(0, 1290)">
          <rect x="0" y="210" width="1080" height="420" fill="#121622" />
          <ellipse cx="215" cy="195" rx="135" ry="62" fill="#1C2233" />
          {/* Head */}
          <circle cx="235" cy="155" r="56" fill="#1E2434" />
          {/* Reclining torso with grey striped t-shirt */}
          <clipPath id="raniReclineShirt">
            <path d="M265 155 Q430 120 620 175 L610 280 L250 265 Z" />
          </clipPath>
          <g clipPath="url(#raniReclineShirt)">
            <rect x="240" y="120" width="400" height="170" fill="#475063" />
            {[0, 1, 2, 3, 4, 5, 6].map((idx) => (
              <rect
                key={idx}
                x={275 + idx * 46}
                y="115"
                width="18"
                height="180"
                fill="#222836"
              />
            ))}
          </g>
          {/* Phone held up casting soft cyan reflection */}
          <rect x="445" y="74" width="26" height="58" rx="5" fill="#22D3EE" opacity="0.65" />
        </g>

        {/* Acoustic knock ripple emanating from the right-side door during 3 slow knocks */}
        {activeKnockRipple > 0 && (
          <g transform="translate(910, 760)">
            {[1, 2, 3].map((ring) => {
              const radius = (1 - activeKnockRipple) * 260 + ring * 48;
              return (
                <circle
                  key={ring}
                  cx="0"
                  cy="0"
                  r={radius}
                  fill="none"
                  stroke={SERIAL_PALETTE.accentDanger}
                  strokeWidth={3}
                  opacity={activeKnockRipple * (0.46 / ring)}
                />
              );
            })}
          </g>
        )}
      </svg>
    </AbsoluteFill>
  );
};
