import os from 'node:os';

export interface RenderPerformanceOptions {
  mode: 'draft' | 'production' | 'max';
  imageFormat: 'jpeg' | 'png';
  jpegQuality?: number;
  scale: number;
  x264Preset: 'ultrafast' | 'veryfast' | 'medium';
  crf: number;
  concurrency: number;
}

function parseFlag(args: string[], prefix: string): string | undefined {
  const match = args.find((arg) => arg.startsWith(prefix));
  return match ? match.slice(prefix.length) : undefined;
}

// Cap Chromium workers on <=8GB RAM machines so WSL/laptops never thrash swap.
export function getSafeDefaultConcurrency(): number {
  const totalRamGb = os.totalmem() / (1024 ** 3);
  const cpuCount = Math.max(1, os.cpus().length);
  if (totalRamGb <= 8.5) {
    return Math.min(2, cpuCount);
  }
  return Math.min(4, Math.max(2, Math.floor(cpuCount / 2)));
}

export function resolveRenderProfile(args: string[]): RenderPerformanceOptions {
  const isDraft = args.includes('--draft');
  const isMax = parseFlag(args, '--quality=') === 'max';

  const concurrencyRaw = parseFlag(args, '--concurrency=');
  const parsedConcurrency = concurrencyRaw ? Number.parseInt(concurrencyRaw, 10) : NaN;
  const concurrency =
    Number.isFinite(parsedConcurrency) && parsedConcurrency >= 1
      ? Math.min(8, parsedConcurrency)
      : getSafeDefaultConcurrency();

  if (isDraft) {
    return {
      mode: 'draft',
      imageFormat: 'jpeg',
      jpegQuality: 80,
      scale: 0.5,
      x264Preset: 'ultrafast',
      crf: 24,
      concurrency,
    };
  }

  if (isMax) {
    return {
      mode: 'max',
      imageFormat: 'png',
      scale: 1,
      x264Preset: 'medium',
      crf: 18,
      concurrency,
    };
  }

  return {
    mode: 'production',
    imageFormat: 'jpeg',
    jpegQuality: 90,
    scale: 1,
    x264Preset: 'veryfast',
    crf: 20,
    concurrency,
  };
}
