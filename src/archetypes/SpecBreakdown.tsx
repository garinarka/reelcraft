import React from 'react';
import { Sequence, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { toStaticAssetPath } from '../components/AudioMixer.js';
import { CtaEndCard } from '../components/CtaEndCard.js';
import { HybridMediaLayer } from '../components/HybridMediaLayer.js';
import { KineticHeadline } from '../components/KineticHeadline.js';
import { VerdictBadge } from '../components/VerdictBadge.js';
import { SAFE_ZONE, STAGE_BANDS } from '../motion/safe-zone.js';
import { enterSpring, exitFactor, staggerFrame } from '../motion/springs.js';
import type { ArchetypeProps } from './ExplainerHook.js';
import type { SceneBeat } from '../schema/episode.schema.js';

const SpecStageBox: React.FC<{ children: React.ReactNode; durationInFrames: number }> = ({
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
        gap: 28,
        opacity: fadeOut,
      }}
    >
      {children}
    </div>
  );
};

const SpecScene: React.FC<{ scene: SceneBeat; durationInFrames: number }> = ({
  scene,
  durationInFrames,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const mediaSrc = scene.media ? staticFile(toStaticAssetPath(scene.media.file)) : null;

  if (scene.kind === 'feature-spotlight') {
    const detailSpring = enterSpring({
      frame,
      fps,
      profile: brand.motion.profile,
      delayFrames: staggerFrame(2, 4),
    });

    return (
      <SpecStageBox durationInFrames={durationInFrames}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <VerdictBadge label={scene.payload.featureTag} tone="accent" delayFrames={0} />
          {scene.payload.metricText ? (
            <span
              style={{
                fontFamily: brand.typography.monoFont,
                fontSize: 38,
                fontWeight: 800,
                fontVariantNumeric: 'tabular-nums',
                color: brand.colors.accentPrimary,
              }}
            >
              {scene.payload.metricText}
            </span>
          ) : null}
        </div>

        <KineticHeadline headline={scene.payload.headline} size="section" />

        {scene.media && mediaSrc ? (
          <HybridMediaLayer
            type={scene.media.type}
            src={mediaSrc}
            fit={scene.media.fit}
            startFromSec={scene.media.startFromSec}
            muted={scene.media.muted}
            captionLabel={scene.media.captionLabel}
            height={340}
          />
        ) : null}

        <p
          style={{
            margin: 0,
            fontFamily: brand.typography.bodyFont,
            fontSize: 38,
            lineHeight: 1.4,
            color: brand.colors.inkSecondary,
            opacity: detailSpring,
            transform: `translateY(${(1 - detailSpring) * 16}px)`,
          }}
        >
          {scene.payload.detail}
        </p>
      </SpecStageBox>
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
      <SpecStageBox durationInFrames={durationInFrames}>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 14,
            opacity: prosSpring,
            transform: `translateY(${(1 - prosSpring) * 18}px)`,
          }}
        >
          <VerdictBadge label="KELEBIHAN" tone="positive" delayFrames={0} />
          {scene.payload.pros.map((item) => (
            <div
              key={item}
              style={{
                fontFamily: brand.typography.bodyFont,
                fontSize: 36,
                fontWeight: 600,
                color: brand.colors.inkPrimary,
                borderLeft: `4px solid ${brand.colors.positive}`,
                paddingLeft: 18,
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
            gap: 14,
            opacity: consSpring,
            transform: `translateY(${(1 - consSpring) * 18}px)`,
          }}
        >
          <VerdictBadge label="CATATAN KURANG" tone="danger" delayFrames={8} />
          {scene.payload.cons.map((item) => (
            <div
              key={item}
              style={{
                fontFamily: brand.typography.bodyFont,
                fontSize: 36,
                fontWeight: 600,
                color: brand.colors.inkPrimary,
                borderLeft: `4px solid ${brand.colors.danger}`,
                paddingLeft: 18,
              }}
            >
              {item}
            </div>
          ))}
        </div>

        <div
          style={{
            borderTop: `1px solid ${brand.colors.inkPrimary}24`,
            paddingTop: 18,
            fontFamily: brand.typography.bodyFont,
            fontSize: 34,
            lineHeight: 1.35,
            color: brand.colors.inkSecondary,
            opacity: skipSpring,
          }}
        >
          Skip jika: {scene.payload.whoShouldSkip}
        </div>
      </SpecStageBox>
    );
  }

  return null;
};

export const SpecBreakdown: React.FC<ArchetypeProps> = ({ episode, timeline }) => {
  return (
    <>
      <Sequence
        from={timeline.hookWindow.startFrame}
        durationInFrames={timeline.hookWindow.durationInFrames}
      >
        <SpecStageBox durationInFrames={timeline.hookWindow.durationInFrames}>
          <KineticHeadline
            kicker={episode.hook.kicker}
            headline={episode.hook.headline}
            highlightWord={episode.hook.highlightWord}
            size="hook"
          />
        </SpecStageBox>
      </Sequence>

      {timeline.sceneWindows.map((win) => (
        <Sequence key={win.id} from={win.startFrame} durationInFrames={win.durationInFrames}>
          <SpecScene scene={win.scene} durationInFrames={win.durationInFrames} />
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
