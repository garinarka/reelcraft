import React from 'react';
import { useCurrentFrame, useVideoConfig } from 'remotion';
import { useBrand } from '../brands/BrandContext.js';
import { enterSpring } from '../motion/springs.js';
import type { VisualStyleId } from '../schema/style.schema.js';

export interface StepIndicatorProps {
  visualStyle: VisualStyleId;
  currentStep: number;
  totalSteps: number;
  stepLabel?: string;
}

export const StepIndicator: React.FC<StepIndicatorProps> = ({
  visualStyle,
  currentStep,
  totalSteps,
  stepLabel,
}) => {
  const brand = useBrand();
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = enterSpring({
    frame,
    fps,
    profile: brand.motion.profile,
  });

  if (totalSteps <= 1) {
    return null;
  }

  if (visualStyle === 'neo-window') {
    return (
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
        {Array.from({ length: totalSteps }, (_, idx) => {
          const stepNum = idx + 1;
          const isDone = stepNum < currentStep;
          const isActive = stepNum === currentStep;
          return (
            <div
              key={stepNum}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 8,
                padding: isActive ? '6px 16px' : '6px 12px',
                borderRadius: 999,
                border: `2px solid ${brand.colors.inkPrimary}`,
                backgroundColor: isActive
                  ? brand.colors.accentPrimary
                  : isDone
                    ? `${brand.colors.accentPrimary}24`
                    : brand.colors.surface,
                color: isActive ? '#FFFFFF' : brand.colors.inkPrimary,
                fontFamily: brand.typography.monoFont,
                fontSize: 22,
                fontWeight: 700,
                fontVariantNumeric: 'tabular-nums',
                transform: isActive ? `scale(${(0.92 + pop * 0.08).toFixed(3)})` : undefined,
              }}
            >
              <span>{isDone ? 'OK' : stepNum}</span>
              {isActive && stepLabel ? <span>{stepLabel}</span> : null}
            </div>
          );
        })}
      </div>
    );
  }

  if (visualStyle === 'clean-showcase') {
    return (
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
        }}
      >
        <span
          style={{
            fontFamily: brand.typography.monoFont,
            fontSize: 22,
            fontWeight: 700,
            fontVariantNumeric: 'tabular-nums',
            color: brand.colors.inkSecondary,
          }}
        >
          {currentStep}/{totalSteps}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          {Array.from({ length: totalSteps }, (_, idx) => {
            const active = idx + 1 === currentStep;
            return (
              <span
                key={idx}
                style={{
                  width: active ? 28 : 10,
                  height: 10,
                  borderRadius: 999,
                  backgroundColor: active
                    ? brand.colors.accentPrimary
                    : `${brand.colors.inkPrimary}2E`,
                  display: 'inline-block',
                }}
              />
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <div
        style={{
          width: 56,
          height: 56,
          borderRadius: '50%',
          backgroundColor: brand.colors.accentPrimary,
          border: `3px solid ${brand.colors.inkPrimary}`,
          color: '#FFFFFF',
          fontFamily: brand.typography.monoFont,
          fontSize: 26,
          fontWeight: 800,
          fontVariantNumeric: 'tabular-nums',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          transform: `scale(${(0.75 + pop * 0.25).toFixed(3)})`,
        }}
      >
        0{currentStep}
      </div>
      {stepLabel ? (
        <span
          style={{
            fontFamily: brand.typography.monoFont,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: '0.06em',
            textTransform: 'uppercase',
            color: brand.colors.inkSecondary,
          }}
        >
          {stepLabel}
        </span>
      ) : null}
    </div>
  );
};
