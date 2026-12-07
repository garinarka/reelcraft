import {
  CaptionCueListSchema,
  type CaptionCue,
  type CaptionWord,
} from './caption.schema.js';
import { EM_DASH } from './hygiene.js';

export interface ParseSubtitlesOptions {
  maxWordsPerCue?: number;
  maxCharsPerCue?: number;
}

interface RawSubtitleBlock {
  startSec: number;
  endSec: number;
  text: string;
}

const TIMESTAMP_LINE_RE =
  /^((?:\d{1,2}:)?\d{2}:\d{2}[.,]\d{1,3})\s*-->\s*((?:\d{1,2}:)?\d{2}:\d{2}[.,]\d{1,3})(?:\s+.*)?$/;

const DEFAULT_MAX_WORDS = 4;
const DEFAULT_MAX_CHARS = 42;
const MIN_DURATION_SEC = 0.05;

function roundSec(value: number): number {
  return Math.round(value * 1000) / 1000;
}

export function parseTimestampToSec(raw: string): number {
  const normalized = raw.trim().replace(',', '.');
  const parts = normalized.split(':');
  if (parts.length !== 2 && parts.length !== 3) {
    throw new Error(`Invalid subtitle timestamp: "${raw}"`);
  }

  let hours = 0;
  let minutes = 0;
  let seconds = 0;

  if (parts.length === 3) {
    hours = Number(parts[0]);
    minutes = Number(parts[1]);
    seconds = Number(parts[2]);
  } else {
    minutes = Number(parts[0]);
    seconds = Number(parts[1]);
  }

  if (
    !Number.isFinite(hours) ||
    !Number.isFinite(minutes) ||
    !Number.isFinite(seconds) ||
    hours < 0 ||
    minutes < 0 ||
    seconds < 0
  ) {
    throw new Error(`Invalid numeric subtitle timestamp: "${raw}"`);
  }

  return roundSec(hours * 3600 + minutes * 60 + seconds);
}

function sanitizeSubtitleText(rawText: string): string {
  return rawText
    .replace(/<[^>]+>/g, ' ')
    .replace(/\{[^}]+\}/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(new RegExp(`\\s*${EM_DASH}\\s*`, 'g'), ' - ')
    .replace(/\s+/g, ' ')
    .trim();
}

function parseRawSubtitleBlocks(content: string): RawSubtitleBlock[] {
  const cleaned = content.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const rawBlocks = cleaned.split(/\n{2,}/);
  const parsed: RawSubtitleBlock[] = [];

  for (const block of rawBlocks) {
    const lines = block
      .split('\n')
      .map((line) => line.trim())
      .filter((line) => line.length > 0);

    if (lines.length === 0) {
      continue;
    }

    const first = lines[0] ?? '';
    if (
      first.startsWith('WEBVTT') ||
      first.startsWith('NOTE') ||
      first.startsWith('STYLE') ||
      first.startsWith('REGION')
    ) {
      continue;
    }

    const timingIndex = lines.findIndex((line) => TIMESTAMP_LINE_RE.test(line));
    if (timingIndex === -1) {
      continue;
    }

    const timingMatch = TIMESTAMP_LINE_RE.exec(lines[timingIndex] ?? '');
    if (!timingMatch?.[1] || !timingMatch[2]) {
      continue;
    }

    const textLines = lines.slice(timingIndex + 1);
    const text = sanitizeSubtitleText(textLines.join(' '));
    if (!text) {
      continue;
    }

    const startSec = parseTimestampToSec(timingMatch[1]);
    const endSec = Math.max(
      roundSec(startSec + MIN_DURATION_SEC),
      parseTimestampToSec(timingMatch[2]),
    );

    parsed.push({ startSec, endSec, text });
  }

  return parsed;
}

function splitWordIfOversized(word: string, maxChars: number): string[] {
  if (word.length <= maxChars) {
    return [word];
  }
  const pieces: string[] = [];
  for (let i = 0; i < word.length; i += maxChars) {
    pieces.push(word.slice(i, i + maxChars));
  }
  return pieces;
}

function chunkWordsForMobile(
  words: string[],
  maxWords: number,
  maxChars: number,
): string[][] {
  const safeWords = words.flatMap((word) => splitWordIfOversized(word, maxChars));
  const chunks: string[][] = [];
  let current: string[] = [];

  for (const word of safeWords) {
    const candidateText = current.length === 0 ? word : `${current.join(' ')} ${word}`;
    if (current.length > 0 && (current.length >= maxWords || candidateText.length > maxChars)) {
      chunks.push(current);
      current = [word];
    } else {
      current.push(word);
    }
  }

  if (current.length > 0) {
    chunks.push(current);
  }

  // Rebalance a trailing 1-word orphan chunk into a 2-word mobile chunk when char limits allow.
  if (chunks.length >= 2) {
    const last = chunks[chunks.length - 1];
    const prev = chunks[chunks.length - 2];
    if (last && prev && last.length === 1 && prev.length >= 3) {
      const moved = prev[prev.length - 1];
      if (moved) {
        const candidate = [moved, ...last];
        if (candidate.join(' ').length <= maxChars) {
          prev.pop();
          chunks[chunks.length - 1] = candidate;
        }
      }
    }
  }

  return chunks;
}

function buildTimedWords(words: string[], startSec: number, endSec: number): CaptionWord[] {
  const safeEnd = Math.max(roundSec(startSec + MIN_DURATION_SEC), roundSec(endSec));
  const totalDuration = safeEnd - startSec;
  const weights = words.map((word) => Math.max(2, word.length));
  const totalWeight = weights.reduce((sum, w) => sum + w, 0);

  const timed: CaptionWord[] = [];
  let cursor = roundSec(startSec);

  for (let i = 0; i < words.length; i += 1) {
    const word = words[i]!;
    const isLast = i === words.length - 1;
    const sliceDuration = (totalDuration * (weights[i] ?? 2)) / Math.max(1, totalWeight);
    const remainingSlots = words.length - 1 - i;
    const minEnd = roundSec(cursor + 0.01);
    const maxEnd = roundSec(safeEnd - remainingSlots * 0.01);
    const rawEnd = isLast ? safeEnd : roundSec(cursor + sliceDuration);
    const wordEnd = isLast ? safeEnd : Math.max(minEnd, Math.min(maxEnd, rawEnd));

    timed.push({
      word,
      startSec: cursor,
      endSec: wordEnd > cursor ? wordEnd : roundSec(cursor + 0.01),
    });
    cursor = timed[timed.length - 1]!.endSec;
  }

  return timed;
}

export function parseSubtitlesToCues(
  content: string,
  options?: ParseSubtitlesOptions,
): CaptionCue[] {
  const maxWords = Math.max(2, Math.min(4, options?.maxWordsPerCue ?? DEFAULT_MAX_WORDS));
  const maxChars = Math.max(12, Math.min(42, options?.maxCharsPerCue ?? DEFAULT_MAX_CHARS));

  const blocks = parseRawSubtitleBlocks(content);
  const rawCues: Array<{ startSec: number; endSec: number; words: string[] }> = [];

  for (const block of blocks) {
    const words = block.text.split(' ').filter(Boolean);
    if (words.length === 0) {
      continue;
    }

    const chunks = chunkWordsForMobile(words, maxWords, maxChars);
    const chunkWeights = chunks.map((chunk) =>
      chunk.reduce((sum, word) => sum + Math.max(2, word.length), 0),
    );
    const totalWeight = chunkWeights.reduce((sum, w) => sum + w, 0);
    const blockDuration = Math.max(MIN_DURATION_SEC * chunks.length, block.endSec - block.startSec);

    let cursor = roundSec(block.startSec);
    for (let i = 0; i < chunks.length; i += 1) {
      const chunk = chunks[i]!;
      const isLast = i === chunks.length - 1;
      const share = (blockDuration * (chunkWeights[i] ?? 2)) / Math.max(1, totalWeight);
      const chunkEnd = isLast
        ? Math.max(roundSec(cursor + MIN_DURATION_SEC), roundSec(block.endSec))
        : Math.max(roundSec(cursor + MIN_DURATION_SEC), roundSec(cursor + share));

      rawCues.push({
        startSec: cursor,
        endSec: chunkEnd,
        words: chunk,
      });
      cursor = chunkEnd;
    }
  }

  // Enforce strictly monotonic, non-overlapping cue windows before building word timings.
  const normalizedCues: Array<{ startSec: number; endSec: number; words: string[] }> = [];
  for (const cue of rawCues) {
    const prev = normalizedCues[normalizedCues.length - 1];
    let startSec = roundSec(cue.startSec);
    let endSec = roundSec(cue.endSec);

    if (prev && startSec < prev.endSec) {
      if (startSec - prev.startSec >= MIN_DURATION_SEC) {
        prev.endSec = startSec;
      } else {
        startSec = prev.endSec;
      }
    }

    if (endSec <= startSec) {
      endSec = roundSec(startSec + MIN_DURATION_SEC);
    }

    normalizedCues.push({ startSec, endSec, words: cue.words });
  }

  const finalCues: CaptionCue[] = normalizedCues.map((cue) => {
    const timedWords = buildTimedWords(cue.words, cue.startSec, cue.endSec);
    const lastWord = timedWords[timedWords.length - 1];
    return {
      startSec: cue.startSec,
      endSec: lastWord ? Math.max(cue.endSec, lastWord.endSec) : cue.endSec,
      text: cue.words.join(' '),
      words: timedWords,
    };
  });

  return CaptionCueListSchema.parse(finalCues);
}
