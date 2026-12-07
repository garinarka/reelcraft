export const WCAG_AA_MIN_CONTRAST = 4.5;

export interface ContrastViolation {
  pair: string;
  foreground: string;
  background: string;
  ratio: number;
  required: number;
}

export interface BrandContrastReport {
  ok: boolean;
  ratios: {
    inkPrimaryOnCanvas: number;
    inkPrimaryOnSurface: number;
    inkSecondaryOnCanvas: number;
  };
  violations: ContrastViolation[];
}

function parseHexChannel(hex: string, offset: number): number {
  const srgb = parseInt(hex.slice(offset, offset + 2), 16) / 255;
  // WCAG 2.1 sRGB linearization threshold
  return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
}

export function getRelativeLuminance(hex: string): number {
  const normalized = hex.trim().replace(/^#/, '');
  if (!/^[0-9A-Fa-f]{6}$/.test(normalized)) {
    throw new Error(`Invalid 6-digit hex color: ${hex}`);
  }
  const r = parseHexChannel(normalized, 0);
  const g = parseHexChannel(normalized, 2);
  const b = parseHexChannel(normalized, 4);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(foregroundHex: string, backgroundHex: string): number {
  const l1 = getRelativeLuminance(foregroundHex);
  const l2 = getRelativeLuminance(backgroundHex);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

export function validateBrandContrast(colors: {
  canvas: string;
  surface: string;
  inkPrimary: string;
  inkSecondary: string;
}): BrandContrastReport {
  const inkPrimaryOnCanvas = getContrastRatio(colors.inkPrimary, colors.canvas);
  const inkPrimaryOnSurface = getContrastRatio(colors.inkPrimary, colors.surface);
  const inkSecondaryOnCanvas = getContrastRatio(colors.inkSecondary, colors.canvas);

  const checks: Array<{ pair: string; fg: string; bg: string; ratio: number }> = [
    {
      pair: 'inkPrimary/canvas',
      fg: colors.inkPrimary,
      bg: colors.canvas,
      ratio: inkPrimaryOnCanvas,
    },
    {
      pair: 'inkPrimary/surface',
      fg: colors.inkPrimary,
      bg: colors.surface,
      ratio: inkPrimaryOnSurface,
    },
    {
      pair: 'inkSecondary/canvas',
      fg: colors.inkSecondary,
      bg: colors.canvas,
      ratio: inkSecondaryOnCanvas,
    },
  ];

  const violations: ContrastViolation[] = checks
    .filter((check) => check.ratio < WCAG_AA_MIN_CONTRAST)
    .map((check) => ({
      pair: check.pair,
      foreground: check.fg,
      background: check.bg,
      ratio: check.ratio,
      required: WCAG_AA_MIN_CONTRAST,
    }));

  return {
    ok: violations.length === 0,
    ratios: {
      inkPrimaryOnCanvas,
      inkPrimaryOnSurface,
      inkSecondaryOnCanvas,
    },
    violations,
  };
}
