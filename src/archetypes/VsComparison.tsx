import React from 'react';
import { Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { AnimatedBarCompare } from '../components/AnimatedBarCompare.js';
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

const VsStageBox: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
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

const VsScene: React.FC<{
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

  if (scene.kind === 'comparison-row') {
    return (
      <>
        <VsStageBox durationInFrames={durationInFrames}>
          <StepIndicator
            visualStyle={visualStyle}
            currentStep={sceneIndex + 1}
            totalSteps={totalScenes}
            stepLabel="ADU SPEK"
          />

          <TactileCard
            visualStyle={visualStyle}
            headerTag="PERBANDINGAN"
            headerMeta={`0${sceneIndex + 1} / 0${totalScenes}`}
          >
            <AnimatedBarCompare
              criterion={scene.payload.criterion}
              left={scene.payload.left}
              right={scene.payload.right}
              winner={scene.payload.winner}
            />

            {scene.media && mediaSrc ? (
              <HybridMediaLayer
                type={scene.media.type}
                src={mediaSrc}
                fit={scene.media.fit}
                startFromSec={scene.media.startFromSec}
                muted={scene.media.muted}
                captionLabel={scene.media.captionLabel}
                height={230}
              />
            ) : null}
          </TactileCard>
        </VsStageBox>
        <DiagonalWipe visualStyle={visualStyle} />
      </>
    );
  }

  if (scene.kind === 'verdict-split') {
    const leftSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(1, 4),
    });
    const rightSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(2, 4),
    });
    const caveatSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(3, 5),
    });

    return (
      <>
        <VsStageBox durationInFrames={durationInFrames}>
          <StepIndicator
            visualStyle={visualStyle}
            currentStep={sceneIndex + 1}
            totalSteps={totalScenes}
            stepLabel="VERDICT"
          />

          <TactileCard visualStyle={visualStyle} headerTag="KESIMPULAN" headerMeta="JUJUR">
            <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
              <div
                style={{
                  borderLeft: `5px solid ${brand.colors.accentPrimary}`,
                  paddingLeft: 18,
                  opacity: leftSpring,
                  transform: `translateY(${(1 - leftSpring) * 16}px)`,
                }}
              >
                <div style={{ marginBottom: 6 }}>
                  <VerdictBadge label="PILIH OPSI A" tone="accent" delayFrames={2} />
                </div>
                <div
                  style={{
                    fontFamily: brand.typography.bodyFont,
                    fontSize: 32,
                    fontWeight: 600,
                    lineHeight: 1.3,
                    color: brand.colors.inkPrimary,
                  }}
                >
                  {scene.payload.leftBestFor}
                </div>
              </div>

              <div
                style={{
                  borderLeft: `5px solid ${brand.colors.accentSecondary}`,
                  paddingLeft: 18,
                  opacity: rightSpring,
                  transform: `translateY(${(1 - rightSpring) * 16}px)`,
                }}
              >
                <div
                  style={{
                    fontFamily: brand.typography.monoFont,
                    fontSize: 22,
                    fontWeight: 700,
                    color: brand.colors.accentSecondary,
                    marginBottom: 6,
                  }}
                >
                  PILIH OPSI B
                </div>
                <div
                  style={{
                    fontFamily: brand.typography.bodyFont,
                    fontSize: 32,
                    fontWeight: 600,
                    lineHeight: 1.3,
                    color: brand.colors.inkPrimary,
                  }}
                >
                  {scene.payload.rightBestFor}
                </div>
              </div>
            </div>

            <div
              style={{
                borderTop: `1px solid ${brand.colors.inkPrimary}24`,
                paddingTop: 16,
                fontFamily: brand.typography.bodyFont,
                fontSize: 28,
                lineHeight: 1.35,
                color: brand.colors.inkSecondary,
                opacity: caveatSpring,
              }}
            >
              Catatan jujur: {scene.payload.honestCaveat}
            </div>
          </TactileCard>
        </VsStageBox>
        <DiagonalWipe visualStyle={visualStyle} />
      </>
    );
  }

  return null;
};

export const VsComparison: React.FC<ArchetypeProps> = ({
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
        <VsStageBox durationInFrames={timeline.hookWindow.durationInFrames}>
          <TactileCard
            visualStyle={visualStyle}
            headerTag={episode.hook.kicker}
            headerMeta="VS"
          >
            <KineticHeadline
              headline={episode.hook.headline}
              highlightWord={episode.hook.highlightWord}
              size="hook"
              align={align}
            />
          </TactileCard>
        </VsStageBox>
      </Sequence>

      {timeline.sceneWindows.map((win) => (
        <Sequence key={win.id} from={win.startFrame} durationInFrames={win.durationInFrames}>
          <VsScene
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
