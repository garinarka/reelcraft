import { random } from 'remotion';

export function seededUnit(seed: string): number {
  return random(seed);
}

export function seededRange(seed: string, min: number, max: number): number {
  if (max <= min) {
    return min;
  }
  return min + seededUnit(seed) * (max - min);
}
