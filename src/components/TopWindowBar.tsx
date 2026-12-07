import React from 'react';
import { useBrand } from '../brands/BrandContext.js';
import { TOP_CHROME_BAND } from '../motion/safe-zone.js';

export interface TopWindowBarProps {
  topicLabel: string;
}

export const TopWindowBar: React.FC<TopWindowBarProps> = ({ topicLabel }) => {
  const brand = useBrand();
  const handle = brand.watermark.label ?? brand.channelHandle ?? brand.displayName;

  return (
    <div
      style={{
        position: 'absolute',
        left: TOP_CHROME_BAND.left,
        top: TOP_CHROME_BAND.top,
        width: TOP_CHROME_BAND.width,
        height: TOP_CHROME_BAND.height,
        boxSizing: 'border-box',
        backgroundColor: brand.colors.surface,
        border: `2.5px solid ${brand.colors.inkPrimary}`,
        borderRadius: 14,
        boxShadow: `4px 4px 0px ${brand.colors.inkPrimary}`,
        padding: '0 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 16,
        zIndex: 42,
        pointerEvents: 'none',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
        <span
          style={{
            width: 13,
            height: 13,
            borderRadius: '50%',
            backgroundColor: brand.colors.danger,
            display: 'inline-block',
          }}
        />
        <span
          style={{
            width: 13,
            height: 13,
            borderRadius: '50%',
            backgroundColor: brand.colors.accentSecondary,
            display: 'inline-block',
          }}
        />
        <span
          style={{
            width: 13,
            height: 13,
            borderRadius: '50%',
            backgroundColor: brand.colors.positive,
            display: 'inline-block',
          }}
        />
      </div>

      <div
        style={{
          flex: 1,
          minWidth: 0,
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          overflow: 'hidden',
        }}
      >
        <span
          style={{
            width: 10,
            height: 10,
            borderRadius: 2,
            backgroundColor: brand.colors.accentPrimary,
            flexShrink: 0,
          }}
        />
        <span
          style={{
            fontFamily: brand.typography.monoFont,
            fontSize: 22,
            fontWeight: 700,
            color: brand.colors.inkPrimary,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {topicLabel}
        </span>
      </div>

      <span
        style={{
          fontFamily: brand.typography.monoFont,
          fontSize: 20,
          fontWeight: 700,
          color: brand.colors.inkSecondary,
          padding: '4px 10px',
          borderRadius: 8,
          backgroundColor: `${brand.colors.inkPrimary}10`,
          flexShrink: 0,
        }}
      >
        {handle}
      </span>
    </div>
  );
};
