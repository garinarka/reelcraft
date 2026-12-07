import React from 'react';
import { Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { toStaticAssetPath } from '../components/AudioMixer.js';
import { CtaEndCard } from '../components/CtaEndCard.js';
import { DiagonalWipe } from '../components/DiagonalWipe.js';
import { HybridMediaLayer } from '../components/HybridMediaLayer.js';
import { KineticHeadline } from '../components/KineticHeadline.js';
import { StepIndicator } from '../components/StepIndicator.js';
import { TactileCard } from '../components/TactileCard.js';
import { STAGE_INNER, STAGE_INSET } from '../motion/safe-zone.js';
import { enterSpring, exitFactor, staggerFrame } from '../motion/springs.js';
import type { EpisodeTimeline } from '../motion/timeline.js';
import type { Episode, SceneBeat } from '../schema/episode.schema.js';
import type { VisualStyleId } from '../schema/style.schema.js';

export interface ArchetypeProps {
  episode: Episode;
  timeline: EpisodeTimeline;
  visualStyle: VisualStyleId;
}

const StageBox: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
  children,
  durationInFrames,
}) => {
  const frame = useCurrentFrame();
  const fadeOut = exitFactor({ frame, durationInFrames, exitFrames: 5 });

  return (
    <div
      style={{
        position: 'absolute',
        left: STAGE_INSET,
        top: 108,
        width: STAGE_INNER.width,
        height: 784,
        boxSizing: 'border-box',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        gap: 24,
        opacity: fadeOut,
      }}
    >
      {children}
    </div>
  );
};

const ExplainerScene: React.FC<{
  scene: SceneBeat;
  sceneIndex: number;
  totalScenes: number;
  durationInFrames: number;
  visualStyle: VisualStyleId;
}> = ({ scene, sceneIndex, totalScenes, durationInFrames, visualStyle }) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const mediaSrc = scene.media ? staticFile(toStaticAssetPath(scene.media.file)) : null;
  const align = visualStyle === 'clean-showcase' ? 'center' : 'left';

  if (scene.kind === 'concept-beat') {
    const bodySpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(2, 4),
    });

    return (
      <>
        <StageBox durationInFrames={durationInFrames}>
          <StepIndicator
            visualStyle={visualStyle}
            currentStep={sceneIndex + 1}
            totalSteps={totalScenes}
            stepLabel={scene.payload.kicker}
          />

          <TactileCard
            visualStyle={visualStyle}
            headerTag={scene.payload.kicker}
            headerMeta={`0${sceneIndex + 1} / 0${totalScenes}`}
          >
            <KineticHeadline headline={scene.payload.title} size="section" align={align} />

            {scene.payload.highlightStat ? (
              <div
                style={{
                  fontFamily: brand.typography.monoFont,
                  fontSize: 70,
                  fontWeight: 800,
                  fontVariantNumeric: 'tabular-nums',
                  color: brand.colors.accentPrimary,
                  textAlign: align,
                  opacity: bodySpring,
                }}
              >
                {scene.payload.highlightStat}
              </div>
            ) : null}

            <p
              style={{
                margin: 0,
                fontFamily: brand.typography.bodyFont,
                fontSize: 34,
                lineHeight: 1.4,
                color: brand.colors.inkSecondary,
                borderLeft: align === 'left' ? `4px solid ${brand.colors.accentPrimary}` : undefined,
                paddingLeft: align === 'left' ? 18 : 0,
                textAlign: align,
                opacity: bodySpring,
                transform: `translateY(${(1 - bodySpring) * 14}px)`,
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
                height={260}
              />
            ) : null}
          </TactileCard>
        </StageBox>
        <DiagonalWipe visualStyle={visualStyle} />
      </>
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
      <>
        <StageBox durationInFrames={durationInFrames}>
          <StepIndicator
            visualStyle={visualStyle}
            currentStep={sceneIndex + 1}
            totalSteps={totalScenes}
            stepLabel="DATA"
          />

          <TactileCard
            visualStyle={visualStyle}
            headerTag={scene.payload.label}
            headerMeta={barTarget > 0 ? `${Math.round(barTarget * numSpring)}%` : undefined}
          >
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'baseline',
                justifyContent: align === 'center' ? 'center' : 'flex-start',
                gap: 16,
                opacity: numSpring,
                transform: `translateY(${(1 - numSpring) * 20}px)`,
              }}
            >
              <span
                style={{
                  fontFamily: brand.typography.displayFont,
                  fontSize: 118,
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
                    fontSize: 34,
                    fontWeight: 700,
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
                  backgroundColor: `${brand.colors.inkPrimary}16`,
                  borderRadius: 8,
                  border:
                    visualStyle === 'neo-window'
                      ? `2px solid ${brand.colors.inkPrimary}`
                      : undefined,
                  overflow: 'hidden',
                  boxSizing: 'border-box',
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
                  fontSize: 32,
                  lineHeight: 1.4,
                  color: brand.colors.inkSecondary,
                  textAlign: align,
                  opacity: noteSpring,
                }}
              >
                {scene.payload.comparisonNote}
              </p>
            ) : null}
          </TactileCard>
        </StageBox>
        <DiagonalWipe visualStyle={visualStyle} />
      </>
    );
  }

  if (scene.kind === 'bridge-solution') {
    return (
      <>
        <StageBox durationInFrames={durationInFrames}>
          <StepIndicator
            visualStyle={visualStyle}
            currentStep={sceneIndex + 1}
            totalSteps={totalScenes}
            stepLabel="SOLUSI"
          />

          <TactileCard
            visualStyle={visualStyle}
            headerTag="LANGKAH PRAKTIS"
            headerMeta={`${scene.payload.keyPoints.length} POIN`}
          >
            <p
              style={{
                margin: 0,
                fontFamily: brand.typography.bodyFont,
                fontSize: 28,
                color: brand.colors.inkSecondary,
              }}
            >
              {scene.payload.problemSummary}
            </p>

            <KineticHeadline headline={scene.payload.solutionLabel} size="section" align={align} />

            <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
              {scene.payload.keyPoints.map((point, idx) => {
                const pSpring = enterSpring({
                  frame,
                  fps,
                  profile: brand.motion.profile,
                  delayFrames: staggerFrame(idx + 2, 4),
                });
                return (
                  <div
                    key={point}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 16,
                      padding: '12px 16px',
                      borderRadius: 10,
                      backgroundColor: brand.colors.canvas,
                      border:
                        visualStyle === 'neo-window'
                          ? `2px solid ${brand.colors.inkPrimary}`
                          : `1px solid ${brand.colors.inkPrimary}1E`,
                      opacity: pSpring,
                      transform: `translateY(${(1 - pSpring) * 14}px)`,
                    }}
                  >
                    <span
                      style={{
                        width: 38,
                        height: 38,
                        borderRadius: 8,
                        backgroundColor: brand.colors.accentPrimary,
                        color: '#FFFFFF',
                        fontFamily: brand.typography.monoFont,
                        fontSize: 22,
                        fontWeight: 800,
                        fontVariantNumeric: 'tabular-nums',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0,
                      }}
                    >
                      0{idx + 1}
                    </span>
                    <span
                      style={{
                        fontFamily: brand.typography.bodyFont,
                        fontSize: 30,
                        fontWeight: 600,
                        lineHeight: 1.28,
                        color: brand.colors.inkPrimary,
                      }}
                    >
                      {point}
                    </span>
                  </div>
                );
              })}
            </div>
          </TactileCard>
        </StageBox>
        <DiagonalWipe visualStyle={visualStyle} />
      </>
    );
  }

  return null;
};

export const ExplainerHook: React.FC<ArchetypeProps> = ({
  episode,
  timeline,
  visualStyle,
}) => {
  const align = visualStyle === 'clean-showcase' ? 'center' : 'left';

  return (
    <>
      <Sequence
        from={timeline.hookWindow.startFrame}
        durationInFrames={timeline.hookWindow.durationInFrames}
      >
        <StageBox durationInFrames={timeline.hookWindow.durationInFrames}>
          <TactileCard
            visualStyle={visualStyle}
            headerTag={episode.hook.kicker}
            headerMeta="00"
          >
            <KineticHeadline
              headline={episode.hook.headline}
              highlightWord={episode.hook.highlightWord}
              size="hook"
              align={align}
            />
          </TactileCard>
        </StageBox>
      </Sequence>

      {timeline.sceneWindows.map((win) => (
        <Sequence key={win.id} from={win.startFrame} durationInFrames={win.durationInFrames}>
          <ExplainerScene
            scene={win.scene}
            sceneIndex={win.index}
            totalScenes={timeline.sceneWindows.length}
            durationInFrames={win.durationInFrames}
            visualStyle={visualStyle}
          />
        </Sequence>
      ))}

      <Sequence
        from={timeline.ctaWindow.startFrame}
        durationInFrames={timeline.ctaWindow.durationInFrames}
      >
        <CtaEndCard offer={episode.affiliateOffer} visualStyle={visualStyle} />
        <DiagonalWipe visualStyle={visualStyle} />
      </Sequence>
    </>
  );
};
