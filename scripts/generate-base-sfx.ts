import fs from 'node:fs';
import path from 'node:path';

const SAMPLE_RATE = 44100;

function writeMonoWav(filePath: string, samples: Float32Array): void {
  const numSamples = samples.length;
  const dataSize = numSamples * 2;
  const buffer = Buffer.alloc(44 + dataSize);

  buffer.write('RIFF', 0);
  buffer.writeUInt32LE(36 + dataSize, 4);
  buffer.write('WAVE', 8);
  buffer.write('fmt ', 12);
  buffer.writeUInt32LE(16, 16);
  buffer.writeUInt16LE(1, 20);
  buffer.writeUInt16LE(1, 22);
  buffer.writeUInt32LE(SAMPLE_RATE, 24);
  buffer.writeUInt32LE(SAMPLE_RATE * 2, 28);
  buffer.writeUInt16LE(2, 32);
  buffer.writeUInt16LE(16, 34);
  buffer.write('data', 36);
  buffer.writeUInt32LE(dataSize, 40);

  for (let i = 0; i < numSamples; i += 1) {
    const clamped = Math.max(-1, Math.min(1, samples[i] ?? 0));
    buffer.writeInt16LE(Math.round(clamped * 32767), 44 + i * 2);
  }

  fs.writeFileSync(filePath, buffer);
}

// Deterministic LCG noise avoids Math.random for reproducible audio stems.
function createNoise(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return (state / 0xffffffff) * 2 - 1;
  };
}

function buildWhoosh(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.22);
  const out = new Float32Array(len);
  const nextNoise = createNoise(101);
  let lp = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / len;
    const env = Math.sin(Math.PI * t) ** 1.6;
    const alpha = 0.04 + 0.22 * Math.sin(Math.PI * t);
    lp += alpha * (nextNoise() - lp);
    out[i] = lp * env * 0.7;
  }
  return out;
}

function buildPop(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.09);
  const out = new Float32Array(len);
  let phase = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / len;
    const freq = 520 - 340 * t;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const env = Math.sin(Math.PI * Math.min(1, t * 6)) * Math.exp(-t * 6.5);
    out[i] = Math.sin(phase) * env * 0.65;
  }
  return out;
}

function buildTick(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.045);
  const out = new Float32Array(len);
  for (let i = 0; i < len; i += 1) {
    const t = i / len;
    const env = Math.exp(-t * 14);
    const tone = Math.sin((2 * Math.PI * 1850 * i) / SAMPLE_RATE);
    out[i] = tone * env * 0.55;
  }
  return out;
}

function buildRiser(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.36);
  const out = new Float32Array(len);
  const nextNoise = createNoise(404);
  let phase = 0;
  let lp = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / len;
    const freq = 180 + 440 * t * t;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    lp += (0.03 + 0.16 * t) * (nextNoise() - lp);
    const env = Math.pow(t, 1.4) * (1 - Math.pow(t, 10));
    out[i] = (Math.sin(phase) * 0.35 + lp * 0.4) * env;
  }
  return out;
}

function main(): void {
  const sfxDir = path.resolve(process.cwd(), 'public', 'sfx');
  fs.mkdirSync(sfxDir, { recursive: true });

  writeMonoWav(path.join(sfxDir, 'whoosh.wav'), buildWhoosh());
  writeMonoWav(path.join(sfxDir, 'pop.wav'), buildPop());
  writeMonoWav(path.join(sfxDir, 'tick.wav'), buildTick());
  writeMonoWav(path.join(sfxDir, 'riser.wav'), buildRiser());

  console.log(`Generated 4 original base WAV SFX stems in ${sfxDir}`);
}

main();
