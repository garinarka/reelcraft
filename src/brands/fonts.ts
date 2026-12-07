import {
  fontFamily as frauncesFamily,
  loadVariableFont as loadFraunces,
} from '@remotion/google-fonts/Fraunces';
import {
  fontFamily as interFamily,
  loadVariableFont as loadInter,
} from '@remotion/google-fonts/Inter';
import {
  fontFamily as jetBrainsMonoFamily,
  loadVariableFont as loadJetBrainsMono,
} from '@remotion/google-fonts/JetBrainsMono';
import {
  fontFamily as plusJakartaSansFamily,
  loadVariableFont as loadPlusJakartaSans,
} from '@remotion/google-fonts/PlusJakartaSans';
import {
  fontFamily as spaceGroteskFamily,
  loadVariableFont as loadSpaceGrotesk,
} from '@remotion/google-fonts/SpaceGrotesk';

export const BRAND_FONT_STACKS = {
  fraunces: `"${frauncesFamily}", Georgia, Cambria, serif`,
  plusJakartaSans: `"${plusJakartaSansFamily}", "${interFamily}", system-ui, sans-serif`,
  spaceGrotesk: `"${spaceGroteskFamily}", "${interFamily}", system-ui, sans-serif`,
  inter: `"${interFamily}", "${plusJakartaSansFamily}", system-ui, sans-serif`,
  jetBrainsMono: `"${jetBrainsMonoFamily}", ui-monospace, monospace`,
} as const;

type BrandFontKey = keyof typeof BRAND_FONT_STACKS;

const FONT_LOADERS: Record<BrandFontKey, () => void> = {
  fraunces: () => {
    loadFraunces('normal', { subsets: ['latin'] });
  },
  plusJakartaSans: () => {
    loadPlusJakartaSans('normal', { subsets: ['latin'] });
  },
  spaceGrotesk: () => {
    loadSpaceGrotesk('normal', { subsets: ['latin'] });
  },
  inter: () => {
    loadInter('normal', { subsets: ['latin'] });
  },
  jetBrainsMono: () => {
    loadJetBrainsMono('normal', { subsets: ['latin'] });
  },
};

const BRAND_REQUIRED_FONTS: Readonly<Record<string, readonly BrandFontKey[]>> = {
  'editorial-paper': ['fraunces', 'plusJakartaSans', 'jetBrainsMono'],
  'studio-slate': ['spaceGrotesk', 'inter', 'jetBrainsMono'],
};

const ALL_FONT_KEYS: readonly BrandFontKey[] = [
  'fraunces',
  'plusJakartaSans',
  'spaceGrotesk',
  'inter',
  'jetBrainsMono',
];

const loadedFontKeys = new Set<BrandFontKey>();

function isBrowserFontRuntime(): boolean {
  return typeof window !== 'undefined' && typeof document !== 'undefined' && typeof FontFace !== 'undefined';
}

// Guard font loading to Chromium/Remotion runtimes so offline Node Vitest tests never fetch WOFF2 assets.
export function ensureBrandFontsLoaded(brandId?: string): void {
  if (!isBrowserFontRuntime()) {
    return;
  }

  const keys = (brandId ? BRAND_REQUIRED_FONTS[brandId] : undefined) ?? ALL_FONT_KEYS;
  for (const key of keys) {
    if (loadedFontKeys.has(key)) {
      continue;
    }
    FONT_LOADERS[key]();
    loadedFontKeys.add(key);
  }
}
