import React from 'react';
import { Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { AnimatedBarCompare } from '../components/AnimatedBarCompare.js';
import { toStaticAssetPath } from '../components/AudioMixer.js';
import { CtaEndCard } from '../components/CtaEndCard.js';
import { HybridMediaLayer } from '../components/HybridMediaLayer.js';
import { KineticHeadline } from '../components/KineticHeadline.js';
import { VerdictBadge } from '../components/VerdictBadge.js';
import { SAFE_ZONE, STAGE_BANDS } from '../motion/safe-zone.js';
import { enterSpring, exitFactor, staggerFrame } from '../motion/springs.js';
import type { ArchetypeProps } from './ExplainerHook.js';
import type { SceneBeat } from '../schema/episode.schema.js';

const VsStageBox: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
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

const VsScene: React.FC<{ scene: SceneBeat; durationInFrames: number }> = ({
  scene,
  durationInFrames,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mediaSrc = scene.media ? staticFile(toStaticAssetPath(scene.media.file)) : null;

  if (scene.kind === 'comparison-row') {
    return (
      <VsStageBox durationInFrames={durationInFrames}>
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
            height={280}
          />
        ) : null}
      </VsStageBox>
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
      <VsStageBox durationInFrames={durationInFrames}>
        <VerdictBadge label="KESIMPULAN" tone="accent" delayFrames={0} />

        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 24,
          }}
        >
          <div
            style={{
              borderLeft: `5px solid ${brand.colors.accentPrimary}`,
              paddingLeft: 22,
              opacity: leftSpring,
              transform: `translateY(${(1 - leftSpring) * 20}px)`,
            }}
          >
            <div
              style={{
                fontFamily: brand.typography.monoFont,
                fontSize: 24,
                fontWeight: 700,
                color: brand.colors.accentPrimary,
                marginBottom: 8,
              }}
            >
              PILIH OPSI A JIKA
            </div>
            <div
              style={{
                fontFamily: brand.typography.bodyFont,
                fontSize: 38,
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
              paddingLeft: 22,
              opacity: rightSpring,
              transform: `translateY(${(1 - rightSpring) * 20}px)`,
            }}
          >
            <div
              style={{
                fontFamily: brand.typography.monoFont,
                fontSize: 24,
                fontWeight: 700,
                color: brand.colors.accentSecondary,
                marginBottom: 8,
              }}
            >
              PILIH OPSI B JIKA
            </div>
            <div
              style={{
                fontFamily: brand.typography.bodyFont,
                fontSize: 38,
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
            paddingTop: 20,
            fontFamily: brand.typography.bodyFont,
            fontSize: 34,
            lineHeight: 1.35,
            color: brand.colors.inkSecondary,
            opacity: caveatSpring,
            transform: `translateY(${(1 - caveatSpring) * 16}px)`,
          }}
        >
          Catatan jujur: {scene.payload.honestCaveat}
        </div>
      </VsStageBox>
    );
  }

  return null;
};

export const VsComparison: React.FC<ArchetypeProps> = ({ episode, timeline }) => {
  return (
    <>
      <Sequence
        from={timeline.hookWindow.startFrame}
        durationInFrames={timeline.hookWindow.durationInFrames}
      >
        <VsStageBox durationInFrames={timeline.hookWindow.durationInFrames}>
          <KineticHeadline
            kicker={episode.hook.kicker}
            headline={episode.hook.headline}
            highlightWord={episode.hook.highlightWord}
            size="hook"
          />
        </VsStageBox>
      </Sequence>

      {timeline.sceneWindows.map((win) => (
        <Sequence key={win.id} from={win.startFrame} durationInFrames={win.durationInFrames}>
          <VsScene scene={win.scene} durationInFrames={win.durationInFrames} />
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
