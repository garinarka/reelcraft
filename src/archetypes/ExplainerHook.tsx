import React from 'react';
import { Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { CtaEndCard } from '../components/CtaEndCard.js';
import { HybridMediaLayer } from '../components/HybridMediaLayer.js';
import { KineticHeadline } from '../components/KineticHeadline.js';
import { toStaticAssetPath } from '../components/AudioMixer.js';
import { SAFE_ZONE, STAGE_BANDS } from '../motion/safe-zone.js';
import { enterSpring, exitFactor, staggerFrame } from '../motion/springs.js';
import type { EpisodeTimeline } from '../motion/timeline.js';
import type { Episode, SceneBeat } from '../schema/episode.schema.js';

export interface ArchetypeProps {
  episode: Episode;
  timeline: EpisodeTimeline;
}

const StageBox: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
  children,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeOut = exitFactor({ frame, durationInFrames, exitFrames: 6 });

  return (
    <div
      style={{
        position: 'absolute',
        left: SAFE_ZONE.left,
        top: STAGE_BANDS.main.top,
        width: SAFE_ZONE.width,
        height: STAGE_BANDS.main.height,
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 32,
        opacity: fadeOut,
      }}
    >
      {children}
    </div>
  );
};

const ExplainerScene: React.FC<{ scene: SceneBeat; durationInFrames: number }> = ({
  scene,
  durationInFrames,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mediaSrc = scene.media ? staticFile(toStaticAssetPath(scene.media.file)) : null;

  if (scene.kind === 'concept-beat') {
    const bodySpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(2, 4),
    });

    return (
      <StageBox durationInFrames={durationInFrames}>
        <KineticHeadline
          kicker={scene.payload.kicker}
          headline={scene.payload.title}
          size="section"
        />

        {scene.payload.highlightStat ? (
          <div
            style={{
              fontFamily: brand.typography.monoFont,
              fontSize: 78,
              fontWeight: 800,
              fontVariantNumeric: 'tabular-nums',
              color: brand.colors.accentPrimary,
              opacity: bodySpring,
              transform: `translateY(${(1 - bodySpring) * 20}px)`,
            }}
          >
            {scene.payload.highlightStat}
          </div>
        ) : null}

        <p
          style={{
            margin: 0,
            fontFamily: brand.typography.bodyFont,
            fontSize: 40,
            lineHeight: 1.4,
            color: brand.colors.inkSecondary,
            borderLeft: `4px solid ${brand.colors.accentPrimary}`,
            paddingLeft: 24,
            opacity: bodySpring,
            transform: `translateY(${(1 - bodySpring) * 18}px)`,
          }}
        >
          {scene.payload.body}
        </p>

        {scene.media && mediaSrc ? (
          <HybridMediaLayer
            type={scene.media.type}
            src={mediaSrc}
            fit={scene.media.fit}
            startFromSec={scene.media.startFromSec}
            muted={scene.media.muted}
            captionLabel={scene.media.captionLabel}
            height={300}
          />
        ) : null}
      </StageBox>
    );
  }

  if (scene.kind === 'stat-callout') {
    const numSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(1, 4),
    });
    const noteSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(2, 5),
    });
    const barTarget = scene.payload.barPercent ?? 0;

    return (
      <StageBox durationInFrames={durationInFrames}>
        <span
          style={{
            fontFamily: brand.typography.monoFont,
            fontSize: 28,
            fontWeight: 700,
            letterSpacing: '0.08em',
            textTransform: 'uppercase',
            color: brand.colors.inkSecondary,
          }}
        >
          {scene.payload.label}
        </span>

        <div
          style={{
            display: 'flex',
            alignItems: 'baseline',
            gap: 20,
            opacity: numSpring,
            transform: `translateY(${(1 - numSpring) * 28}px)`,
          }}
        >
          <span
            style={{
              fontFamily: brand.typography.displayFont,
              fontSize: 136,
              fontWeight: 800,
              lineHeight: 1,
              fontVariantNumeric: 'tabular-nums',
              color: brand.colors.accentPrimary,
            }}
          >
            {scene.payload.value}
          </span>
          {scene.payload.unit ? (
            <span
              style={{
                fontFamily: brand.typography.bodyFont,
                fontSize: 40,
                fontWeight: 600,
                color: brand.colors.inkPrimary,
              }}
            >
              {scene.payload.unit}
            </span>
          ) : null}
        </div>

        {scene.payload.barPercent !== undefined ? (
          <div
            style={{
              width: '100%',
              height: 22,
              backgroundColor: `${brand.colors.inkPrimary}1A`,
              borderRadius: 4,
              overflow: 'hidden',
            }}
          >
            <div
              style={{
                width: `${(barTarget * numSpring).toFixed(2)}%`,
                height: '100%',
                backgroundColor: brand.colors.accentPrimary,
              }}
            />
          </div>
        ) : null}

        {scene.payload.comparisonNote ? (
          <p
            style={{
              margin: 0,
              fontFamily: brand.typography.bodyFont,
              fontSize: 38,
              lineHeight: 1.4,
              color: brand.colors.inkSecondary,
              opacity: noteSpring,
              transform: `translateY(${(1 - noteSpring) * 16}px)`,
            }}
          >
            {scene.payload.comparisonNote}
          </p>
        ) : null}
      </StageBox>
    );
  }

  if (scene.kind === 'bridge-solution') {
    return (
      <StageBox durationInFrames={durationInFrames}>
        <p
          style={{
            margin: 0,
            fontFamily: brand.typography.bodyFont,
            fontSize: 36,
            color: brand.colors.inkSecondary,
          }}
        >
          {scene.payload.problemSummary}
        </p>

        <KineticHeadline headline={scene.payload.solutionLabel} size="section" />

        <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
          {scene.payload.keyPoints.map((point, idx) => {
            const pSpring = enterSpring({
              frame,
              fps,
              profile: brand.motion.profile,
              delayFrames: staggerFrame(idx + 2, 5),
            });
            return (
              <div
                key={point}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 18,
                  borderTop: `1px solid ${brand.colors.inkPrimary}1F`,
                  paddingTop: 18,
                  opacity: pSpring,
                  transform: `translateY(${(1 - pSpring) * 16}px)`,
                }}
              >
                <span
                  style={{
                    fontFamily: brand.typography.monoFont,
                    fontSize: 28,
                    fontWeight: 700,
                    fontVariantNumeric: 'tabular-nums',
                    color: brand.colors.accentPrimary,
                  }}
                >
                  0{idx + 1}
                </span>
                <span
                  style={{
                    fontFamily: brand.typography.bodyFont,
                    fontSize: 38,
                    fontWeight: 600,
                    lineHeight: 1.3,
                    color: brand.colors.inkPrimary,
                  }}
                >
                  {point}
                </span>
              </div>
            );
          })}
        </div>
      </StageBox>
    );
  }

  return null;
};

export const ExplainerHook: React.FC<ArchetypeProps> = ({ episode, timeline }) => {
  return (
    <>
      <Sequence
        from={timeline.hookWindow.startFrame}
        durationInFrames={timeline.hookWindow.durationInFrames}
      >
        <StageBox durationInFrames={timeline.hookWindow.durationInFrames}>
          <KineticHeadline
            kicker={episode.hook.kicker}
            headline={episode.hook.headline}
            highlightWord={episode.hook.highlightWord}
            size="hook"
          />
        </StageBox>
      </Sequence>

      {timeline.sceneWindows.map((win) => (
        <Sequence key={win.id} from={win.startFrame} durationInFrames={win.durationInFrames}>
          <ExplainerScene scene={win.scene} durationInFrames={win.durationInFrames} />
        </Sequence>
      ))}

      <Sequence
        from={timeline.ctaWindow.startFrame}
        durationInFrames={timeline.ctaWindow.durationInFrames}
      >
        <CtaEndCard offer={episode.affiliateOffer} />
      </Sequence>
    </>
  );
};
