import { describe, expect, it } from 'vitest';
import { computeBgmVolumeAtFrame, toStaticAssetPath } from '../src/components/AudioMixer.js';

describe('AudioMixer BGM Speech Ducking & Asset Paths', () => {
  const cues = [{ startSec: 2.0, endSec: 4.0, text: 'Narasi aktif sedang berjalan' }];

  it('keeps baseVolume outside speech and ducks smoothly to duckedVolume during speech', () => {
    const idle = computeBgmVolumeAtFrame({
      frame: 10,
      fps: 30,
      cues,
      baseVolume: 0.14,
      duckedVolume: 0.05,
      rampFrames: 6,
    });
    const rampMid = computeBgmVolumeAtFrame({
      frame: 57,
      fps: 30,
      cues,
      baseVolume: 0.14,
      duckedVolume: 0.05,
      rampFrames: 6,
    });
    const speaking = computeBgmVolumeAtFrame({
      frame: 90,
      fps: 30,
      cues,
      baseVolume: 0.14,
      duckedVolume: 0.05,
      rampFrames: 6,
    });

    expect(idle).toBe(0.14);
    expect(rampMid).toBeGreaterThan(0.05);
    expect(rampMid).toBeLessThan(0.14);
    expect(speaking).toBe(0.05);
  });

  it('normalizes public/ and episode asset paths for Remotion staticFile', () => {
    expect(toStaticAssetPath('public/bgm/bed.mp3')).toBe('bgm/bed.mp3');
    expect(toStaticAssetPath('assets/vo.mp3')).toBe('assets/vo.mp3');
  });
});
