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
import { VerdictBadge } from '../components/VerdictBadge.js';
import { STAGE_INNER, STAGE_INSET } from '../motion/safe-zone.js';
import { enterSpring, exitFactor, staggerFrame } from '../motion/springs.js';
import type { ArchetypeProps } from './ExplainerHook.js';
import type { SceneBeat } from '../schema/episode.schema.js';
import type { VisualStyleId } from '../schema/style.schema.js';

const SpecStageBox: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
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
        gap: 22,
        opacity: fadeOut,
      }}
    >
      {children}
    </div>
  );
};

const SpecScene: React.FC<{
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

  if (scene.kind === 'feature-spotlight') {
    const detailSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(2, 4),
    });

    return (
      <>
        <SpecStageBox durationInFrames={durationInFrames}>
          <StepIndicator
            visualStyle={visualStyle}
            currentStep={sceneIndex + 1}
            totalSteps={totalScenes}
            stepLabel={scene.payload.featureTag}
          />

          <TactileCard
            visualStyle={visualStyle}
            headerTag={scene.payload.featureTag}
            headerMeta={scene.payload.metricText}
          >
            <KineticHeadline headline={scene.payload.headline} size="section" align={align} />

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

            <p
              style={{
                margin: 0,
                fontFamily: brand.typography.bodyFont,
                fontSize: 32,
                lineHeight: 1.4,
                color: brand.colors.inkSecondary,
                textAlign: align,
                opacity: detailSpring,
              }}
            >
              {scene.payload.detail}
            </p>
          </TactileCard>
        </SpecStageBox>
        <DiagonalWipe visualStyle={visualStyle} />
      </>
    );
  }

  if (scene.kind === 'pros-cons') {
    const prosSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(1, 4),
    });
    const consSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(2, 5),
    });
    const skipSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(3, 5),
    });

    return (
      <>
        <SpecStageBox durationInFrames={durationInFrames}>
          <StepIndicator
            visualStyle={visualStyle}
            currentStep={sceneIndex + 1}
            totalSteps={totalScenes}
            stepLabel="PRO & KONTRA"
          />

          <TactileCard visualStyle={visualStyle} headerTag="REVIEW JUJUR" headerMeta="CEK DULU">
            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                opacity: prosSpring,
              }}
            >
              <div>
                <VerdictBadge label="KELEBIHAN" tone="positive" delayFrames={0} />
              </div>
              {scene.payload.pros.map((item) => (
                <div
                  key={item}
                  style={{
                    fontFamily: brand.typography.bodyFont,
                    fontSize: 30,
                    fontWeight: 600,
                    color: brand.colors.inkPrimary,
                    borderLeft: `4px solid ${brand.colors.positive}`,
                    paddingLeft: 16,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>

            <div
              style={{
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                opacity: consSpring,
              }}
            >
              <div>
                <VerdictBadge label="CATATAN KURANG" tone="danger" delayFrames={8} />
              </div>
              {scene.payload.cons.map((item) => (
                <div
                  key={item}
                  style={{
                    fontFamily: brand.typography.bodyFont,
                    fontSize: 30,
                    fontWeight: 600,
                    color: brand.colors.inkPrimary,
                    borderLeft: `4px solid ${brand.colors.danger}`,
                    paddingLeft: 16,
                  }}
                >
                  {item}
                </div>
              ))}
            </div>

            <div
              style={{
                borderTop: `1px solid ${brand.colors.inkPrimary}24`,
                paddingTop: 14,
                fontFamily: brand.typography.bodyFont,
                fontSize: 28,
                lineHeight: 1.35,
                color: brand.colors.inkSecondary,
                opacity: skipSpring,
              }}
            >
              Skip jika: {scene.payload.whoShouldSkip}
            </div>
          </TactileCard>
        </SpecStageBox>
        <DiagonalWipe visualStyle={visualStyle} />
      </>
    );
  }

  return null;
};

export const SpecBreakdown: React.FC<ArchetypeProps> = ({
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
        <SpecStageBox durationInFrames={timeline.hookWindow.durationInFrames}>
          <TactileCard
            visualStyle={visualStyle}
            headerTag={episode.hook.kicker}
            headerMeta="SPEK"
          >
            <KineticHeadline
              headline={episode.hook.headline}
              highlightWord={episode.hook.highlightWord}
              size="hook"
              align={align}
            />
          </TactileCard>
        </SpecStageBox>
      </Sequence>

      {timeline.sceneWindows.map((win) => (
        <Sequence key={win.id} from={win.startFrame} durationInFrames={win.durationInFrames}>
          <SpecScene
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
