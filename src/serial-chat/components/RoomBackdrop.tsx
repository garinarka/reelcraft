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
import type { z } from 'zod';
import type {
  SerialRoomState,
  SerialWindowClueSchema,
} from '../../schema/serial-chat.schema.js';
import { SERIAL_FONTS, SERIAL_PALETTE } from '../theme.js';

export type RoomVisualState = SerialRoomState;

export interface RoomBackdropProps {
  roomState: RoomVisualState;
  sceneStartSec?: number;
  sceneEndSec?: number;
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
  sceneStartSec = 0,
  sceneEndSec = 60,
  windowClue,
  backgroundMedia,
  knockFrames = [],
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sceneStartFrame = Math.round(sceneStartSec * fps);
  const sceneEndFrame = Math.round(sceneEndSec * fps);
  const localFrame = Math.max(0, frame - sceneStartFrame);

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

  if (roomState === 'door-crack' || roomState === 'hallway-silhouette') {
    const gapWidth =
      roomState === 'door-crack'
        ? interpolate(localFrame, [0, 48], [16, 175], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          })
        : 225;
    const pushScale = interpolate(
      frame,
      [sceneStartFrame, Math.max(sceneStartFrame + 1, sceneEndFrame)],
      [1.0, 1.08],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
    );
    const flicker = random(`hall-flicker-${Math.floor(frame / 3)}`) > 0.14 ? 1 : 0.42;
    const turnShift = interpolate(localFrame, [15, 130], [0, 34], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    });

    return (
      <AbsoluteFill style={{ backgroundColor: '#07090E', overflow: 'hidden' }}>
        <AbsoluteFill style={{ transform: `scale(${pushScale})`, transformOrigin: '52% 48%' }}>
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ width: '100%', height: '100%' }}>
            <defs>
              <linearGradient id="hallLight" x1="0.5" y1="0" x2="0.5" y2="1">
                <stop offset="0%" stopColor="#8AA4C8" stopOpacity={0.28 * flicker} />
                <stop offset="45%" stopColor="#1D2638" stopOpacity={0.62 * flicker} />
                <stop offset="100%" stopColor="#07090E" stopOpacity="1" />
              </linearGradient>
            </defs>

            {/* Dark kos wall surrounding doorway */}
            <rect width="1080" height="1920" fill="#080A10" />

            {/* Dim kos hallway visible through the vertical door crack */}
            <g>
              <rect x={540 - gapWidth / 2} y="240" width={gapWidth} height="1340" fill="url(#hallLight)" />
              {/* Distant hallway ceiling fluorescent tube */}
              <rect
                x={540 - Math.min(44, gapWidth * 0.28)}
                y="340"
                width={Math.min(88, gapWidth * 0.56)}
                height="8"
                rx="4"
                fill="#DCE8FA"
                opacity={0.72 * flicker}
              />
              {/* Hallway perspective floor and walls */}
              <line
                x1={540 - gapWidth / 2}
                y1="1580"
                x2="510"
                y2="1120"
                stroke="#182032"
                strokeWidth="4"
              />
              <line
                x1={540 + gapWidth / 2}
                y1="1580"
                x2="570"
                y2="1120"
                stroke="#182032"
                strokeWidth="4"
              />

              {/* Turning figure at far end of hallway wearing Rani's grey striped t-shirt */}
              {roomState === 'hallway-silhouette' && (
                <g transform={`translate(${505 + turnShift}, 690)`}>
                  <ellipse cx="42" cy="48" rx="34" ry="42" fill="#0D111A" />
                  <clipPath id="hallFigureShirt">
                    <path d="M2 104 C16 86, 68 86, 82 104 L92 260 L-8 260 Z" />
                  </clipPath>
                  <g clipPath="url(#hallFigureShirt)">
                    <rect x="-12" y="88" width="110" height="176" fill="#4B5568" />
                    {[0, 1, 2, 3, 4, 5, 6].map((r) => (
                      <rect
                        key={r}
                        x="-12"
                        y={98 + r * 24}
                        width="110"
                        height="10"
                        fill="#1E2433"
                      />
                    ))}
                  </g>
                  <rect x="6" y="256" width="30" height="150" fill="#0B0E16" />
                  <rect x="46" y="256" width="30" height="150" fill="#0B0E16" />
                </g>
              )}
            </g>

            {/* Left doorframe and right ajar dark wooden door edge */}
            <rect x="0" y="0" width={Math.max(0, 540 - gapWidth / 2)} height="1920" fill="#0A0D14" />
            <rect
              x={540 + gapWidth / 2}
              y="0"
              width={Math.max(0, 1080 - (540 + gapWidth / 2))}
              height="1920"
              fill="#0D111B"
            />
            <line
              x1={540 - gapWidth / 2}
              y1="240"
              x2={540 - gapWidth / 2}
              y2="1580"
              stroke="#242C3F"
              strokeWidth="6"
            />
            <line
              x1={540 + gapWidth / 2}
              y1="240"
              x2={540 + gapWidth / 2}
              y2="1580"
              stroke="#2A3348"
              strokeWidth="6"
            />

            {/* Taut steel security door chain stretched across the crack */}
            <g opacity="0.92">
              <rect x={540 - gapWidth / 2 - 42} y="828" width="44" height="36" rx="6" fill="#3B455C" />
              <rect x={540 + gapWidth / 2 - 2} y="832" width="54" height="28" rx="6" fill="#4A556E" />
              <path
                d={`M ${540 - gapWidth / 2} 846 Q 540 ${846 + Math.max(8, (220 - gapWidth) * 0.14)} ${540 + gapWidth / 2} 846`}
                fill="none"
                stroke="#9BA8C2"
                strokeWidth="8"
                strokeDasharray="14 6"
              />
            </g>
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (roomState === 'camera-behind') {
    const swayX = Math.sin(frame * 0.055) * 9;
    const swayY = Math.cos(frame * 0.04) * 6;
    const pushScale = interpolate(
      frame,
      [sceneStartFrame, Math.max(sceneStartFrame + 1, sceneEndFrame)],
      [1.02, 1.1],
      { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
    );

    return (
      <AbsoluteFill style={{ backgroundColor: '#07090F', overflow: 'hidden' }}>
        <AbsoluteFill
          style={{
            transform: `translate(${swayX.toFixed(1)}px, ${swayY.toFixed(1)}px) scale(${pushScale.toFixed(3)})`,
            transformOrigin: '50% 54%',
          }}
        >
          <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ width: '100%', height: '100%' }}>
            <defs>
              <radialGradient id="phoneFrontGlow" cx="50%" cy="62%" r="38%">
                <stop offset="0%" stopColor="#22D3EE" stopOpacity="0.34" />
                <stop offset="55%" stopColor="#1B273A" stopOpacity="0.16" />
                <stop offset="100%" stopColor="#07090F" stopOpacity="0" />
              </radialGradient>
            </defs>

            <rect width="1080" height="1920" fill="#080B12" />
            <rect width="1080" height="1920" fill="url(#phoneFrontGlow)" />

            {/* Kos bed frame and wall ahead of Rani */}
            <rect x="80" y="340" width="920" height="580" fill="#0E131F" stroke="#1E2538" strokeWidth="4" />
            <rect x="160" y="420" width="260" height="320" fill="#0B101A" stroke="#1B2336" strokeWidth="5" />

            {/* Over-the-shoulder view of Rani's back in grey striped t-shirt */}
            <g transform="translate(215, 730)">
              {/* Back of head & dark hair */}
              <path
                d="M215 110 C215 18, 435 18, 435 110 C455 210, 445 330, 420 400 L230 400 C205 330, 195 210, 215 110 Z"
                fill="#0D1018"
              />
              {/* Shoulders and back torso in grey striped t-shirt */}
              <clipPath id="raniBackShirt">
                <path d="M55 460 C105 320, 225 280, 325 280 C425 280, 545 320, 595 460 L640 840 L10 840 Z" />
              </clipPath>
              <g clipPath="url(#raniBackShirt)">
                <rect x="10" y="280" width="630" height="560" fill="#465063" />
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((row) => (
                  <rect
                    key={row}
                    x="10"
                    y={305 + row * 48}
                    width="630"
                    height="20"
                    fill="#1F2533"
                  />
                ))}
                {/* Dark vignette shadow from the viewer standing behind her */}
                <rect x="10" y="280" width="630" height="560" fill="#05070C" opacity="0.34" />
              </g>
              {/* Faint cyan glow halo from phone held in front of Rani */}
              <ellipse cx="325" cy="240" rx="140" ry="60" fill="#22D3EE" opacity="0.12" />
            </g>

            {/* Dark foreground closet-frame edge framing the stalker POV */}
            <rect x="0" y="0" width="110" height="1920" fill="#040508" opacity="0.88" />
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

  if (roomState === 'sent-folder-twist') {
    // Final twist: phone Sent folder card + delayed eye blink in dark glass reflection.
    const blinkDelayed = localFrame > 115 && localFrame < 126;
    const eyeRy = blinkDelayed ? 1.5 : 10;

    return (
      <AbsoluteFill style={{ backgroundColor: '#0A0D13', overflow: 'hidden' }}>
        <svg viewBox="0 0 1080 1920" width="1080" height="1920" style={{ width: '100%', height: '100%' }}>
          <defs>
            <radialGradient id="sentRoomGlow" cx="50%" cy="44%" r="54%">
              <stop offset="0%" stopColor="#1D2638" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#07090E" stopOpacity="1" />
            </radialGradient>
          </defs>
          <rect width="1080" height="1920" fill="url(#sentRoomGlow)" />

          {/* Ghostly reflection of Rani's face behind the dark glass screen (visible below Sent card) */}
          <g opacity="0.4" transform="translate(215, 625)">
            <ellipse cx="325" cy="290" rx="150" ry="190" fill="#1C2333" />
            <ellipse cx="268" cy="276" rx="22" ry={eyeRy} fill="#DCE4F0" />
            <ellipse cx="382" cy="276" rx="22" ry={eyeRy} fill="#DCE4F0" />
            <path d="M275 384 Q325 412 375 384" fill="none" stroke="#9AA8C0" strokeWidth="5" strokeLinecap="round" />
          </g>
        </svg>

        {/* Crisp Sent-folder message confirmation aligned symmetrically inside Upper Band (56..1024) */}
        <div
          style={{
            position: 'absolute',
            left: 56,
            top: 340,
            width: 968,
            backgroundColor: 'rgba(18, 22, 32, 0.94)',
            border: `1.5px solid ${SERIAL_PALETTE.accentNomorA}`,
            borderRadius: 18,
            padding: '28px 32px',
            boxShadow: '0 24px 60px rgba(0, 0, 0, 0.65)',
            boxSizing: 'border-box',
          }}
        >
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              marginBottom: 18,
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 21,
              fontWeight: 700,
              color: SERIAL_PALETTE.accentNomorA,
              letterSpacing: '0.06em',
            }}
          >
            <span>FOLDER TERKIRIM (OTOMATIS)</span>
            <span>KEMARIN : 21.47</span>
          </div>
          <div
            style={{
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 24,
              color: SERIAL_PALETTE.textMuted,
              marginBottom: 14,
            }}
          >
            Kepada: Rani (Aku)
          </div>
          <div
            style={{
              backgroundColor: SERIAL_PALETTE.bubbleOutgoing,
              borderRadius: '20px 20px 6px 20px',
              padding: '22px 26px',
              fontFamily: SERIAL_FONTS.sans,
              fontSize: 40,
              fontWeight: 700,
              color: SERIAL_PALETTE.textPrimary,
              lineHeight: 1.25,
            }}
          >
            Jangan buka pintu. Sekarang.
          </div>
          <div
            style={{
              marginTop: 14,
              fontFamily: SERIAL_FONTS.mono,
              fontSize: 20,
              color: SERIAL_PALETTE.accentDangerText,
            }}
          >
            Status: Terkirim ke 21.47 ✓✓
          </div>
        </div>
      </AbsoluteFill>
    );
  }

  if (roomState === 'window-freeze') {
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

            <rect width="1080" height="1920" fill="#0B0D12" />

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
              <path
                d="M12 520 L110 470 L185 495 L290 440 L370 465 L478 430 L478 668 L12 668 Z"
                fill="#070A10"
                opacity="0.88"
              />
              <polygon points="40,12 130,12 12,320 12,210" fill="#F5F7FA" opacity="0.035" />
              <polygon points="240,12 310,12 70,668 12,668" fill="#F5F7FA" opacity="0.028" />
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

            <rect width="1080" height="1920" fill="url(#phoneFaceGlow)" />

            <g transform="translate(80, 560)">
              <path
                d="M170 210 C150 90, 250 30, 365 45 C475 60, 535 145, 515 290 C505 390, 485 480, 465 560 L145 560 C140 430, 145 310, 170 210 Z"
                fill="#111520"
              />
              <rect x="285" y="455" width="108" height="140" rx="34" fill="#2A303E" />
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
                <path
                  d="M245 530 Q340 605 435 530"
                  fill="none"
                  stroke="#1E2330"
                  strokeWidth="16"
                />
              </g>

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
              <path
                d="M346 250 L338 342 L358 348"
                fill="none"
                stroke="#181D29"
                strokeWidth="5"
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity="0.7"
              />
              <path
                d="M192 232 C216 112, 336 82, 496 168 C472 108, 396 72, 322 76 C228 82, 180 156, 192 232 Z"
                fill="#0C0F17"
              />
              <path
                d="M196 220 C190 310, 198 415, 224 495 L168 495 C154 395, 160 280, 196 220 Z"
                fill="#0D1018"
                opacity="0.88"
              />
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
              <path d="M250 258 Q286 246 320 262" fill="none" stroke="#10141F" strokeWidth="7" strokeLinecap="round" />
              <path d="M372 262 Q404 246 438 256" fill="none" stroke="#10141F" strokeWidth="7" strokeLinecap="round" />
              <path d="M316 396 Q345 389 374 396" fill="none" stroke="#121621" strokeWidth="6" strokeLinecap="round" />
              <path d="M326 404 Q345 408 364 404" fill="none" stroke="#1A202E" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
            </g>
          </svg>
        </AbsoluteFill>
      </AbsoluteFill>
    );
  }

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

        <g opacity="0.34" transform="translate(0, 1290)">
          <rect x="0" y="210" width="1080" height="420" fill="#121622" />
          <ellipse cx="215" cy="195" rx="135" ry="62" fill="#1C2233" />
          <circle cx="235" cy="155" r="56" fill="#1E2434" />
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
          <rect x="445" y="74" width="26" height="58" rx="5" fill="#22D3EE" opacity="0.65" />
        </g>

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
