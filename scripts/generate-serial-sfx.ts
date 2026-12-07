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

// Deterministic PRNG guarantees identical audio stems across runs.
function createNoise(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return (state / 0xffffffff) * 2 - 1;
  };
}

function buildVibrate(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.34);
  const out = new Float32Array(len);
  const noise = createNoise(2147);
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const norm = i / len;
    const env = Math.sin(Math.PI * Math.min(1, norm * 8)) * (1 - Math.pow(norm, 6));
    const motor =
      Math.sin(2 * Math.PI * 148 * t) * 0.55 +
      Math.sin(2 * Math.PI * 296 * t) * 0.25 +
      Math.sin(2 * Math.PI * 74 * t) * 0.2;
    const buzz = Math.sin(2 * Math.PI * 38 * t) * 0.3 + 0.7;
    out[i] = (motor * buzz + noise() * 0.08) * env * 0.72;
  }
  return out;
}

function buildNotif(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.28);
  const out = new Float32Array(len);
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const tone1 = Math.sin(2 * Math.PI * 880 * t) * Math.exp(-t * 14);
    const tone2 =
      t > 0.055
        ? Math.sin(2 * Math.PI * 1318.5 * (t - 0.055)) * Math.exp(-(t - 0.055) * 12)
        : 0;
    const attack = Math.min(1, t / 0.004);
    out[i] = (tone1 * 0.45 + tone2 * 0.55) * attack * 0.68;
  }
  return out;
}

function buildTick(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.11);
  const out = new Float32Array(len);
  const noise = createNoise(3210);
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const click = noise() * Math.exp(-t * 120) * 0.4;
    const ping = Math.sin(2 * Math.PI * 1640 * t) * Math.exp(-t * 36) * 0.55;
    const body = Math.sin(2 * Math.PI * 420 * t) * Math.exp(-t * 28) * 0.25;
    out[i] = (click + ping + body) * 0.75;
  }
  return out;
}

function buildLampOff(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.48);
  const out = new Float32Array(len);
  const noise = createNoise(6661);
  let phase = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const snap = noise() * Math.exp(-t * 95) * 0.75;
    const freq = 140 * Math.exp(-t * 5.2) + 32;
    phase += (2 * Math.PI * freq) / SAMPLE_RATE;
    const thud = Math.sin(phase) * Math.exp(-t * 7.5) * 0.78;
    out[i] = (snap + thud) * 0.85;
  }
  return out;
}

function buildGlitch(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.36);
  const out = new Float32Array(len);
  const noise = createNoise(9911);
  let hold = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const norm = i / len;
    // Sample-and-hold decimation creates crisp digital static texture.
    const step = i % 19 === 0;
    if (step) {
      hold = noise();
    }
    const gate = Math.sin(2 * Math.PI * 34 * t) > -0.25 ? 1 : 0.18;
    const tone = Math.sin(2 * Math.PI * (620 + 480 * Math.sin(2 * Math.PI * 18 * t)) * t) * 0.22;
    const env = Math.sin(Math.PI * norm) ** 0.7;
    out[i] = (hold * 0.62 + tone) * gate * env * 0.75;
  }
  return out;
}

function buildKnock(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 0.34);
  const out = new Float32Array(len);
  const noise = createNoise(7703);
  let lp = 0;
  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    lp += 0.14 * (noise() - lp);
    const woodLow = Math.sin(2 * Math.PI * 108 * t) * Math.exp(-t * 15) * 0.75;
    const woodMid = Math.sin(2 * Math.PI * 265 * t) * Math.exp(-t * 26) * 0.42;
    const impact = lp * Math.exp(-t * 48) * 0.55;
    const attack = Math.min(1, t / 0.0025);
    out[i] = (woodLow + woodMid + impact) * attack * 0.88;
  }
  return out;
}

function buildBreath(): Float32Array {
  const len = Math.round(SAMPLE_RATE * 1.15);
  const out = new Float32Array(len);
  const noise = createNoise(5150);
  let lp1 = 0;
  let lp2 = 0;
  for (let i = 0; i < len; i += 1) {
    const norm = i / len;
    const raw = noise();
    lp1 += 0.08 * (raw - lp1);
    lp2 += 0.025 * (lp1 - lp2);
    const band = lp1 - lp2;
    const env = Math.sin(Math.PI * norm) ** 1.5;
    out[i] = band * env * 1.45;
  }
  return out;
}

function buildDronePart1(): Float32Array {
  // Seamless 12-second loop using integer cycle counts so looping never clicks.
  const durationSec = 12;
  const len = SAMPLE_RATE * durationSec;
  const out = new Float32Array(len);
  const noise = createNoise(2200);
  let lp = 0;

  for (let i = 0; i < len; i += 1) {
    const t = i / SAMPLE_RATE;
    const sub1 = Math.sin(2 * Math.PI * 55 * t) * 0.42;
    const sub2 = Math.sin(2 * Math.PI * 55.25 * t) * 0.28;
    const fifth = Math.sin(2 * Math.PI * 82.5 * t) * 0.16;
    const swell = 0.78 + 0.22 * Math.sin(2 * Math.PI * (t / durationSec));
    lp += 0.012 * (noise() - lp);
    out[i] = (sub1 + sub2 + fifth + lp * 0.35) * swell * 0.65;
  }
  return out;
}

function main(): void {
  const outDir = path.resolve(process.cwd(), 'public', 'sfx', 'serial');
  fs.mkdirSync(outDir, { recursive: true });

  writeMonoWav(path.join(outDir, 'vibrate.wav'), buildVibrate());
  writeMonoWav(path.join(outDir, 'notif.wav'), buildNotif());
  writeMonoWav(path.join(outDir, 'tick.wav'), buildTick());
  writeMonoWav(path.join(outDir, 'lamp-off.wav'), buildLampOff());
  writeMonoWav(path.join(outDir, 'glitch.wav'), buildGlitch());
  writeMonoWav(path.join(outDir, 'knock.wav'), buildKnock());
  writeMonoWav(path.join(outDir, 'breath.wav'), buildBreath());
  writeMonoWav(path.join(outDir, 'drone-p1.wav'), buildDronePart1());

  console.log(`Generated 8 original serial thriller WAV stems in ${outDir}`);
}

main();
