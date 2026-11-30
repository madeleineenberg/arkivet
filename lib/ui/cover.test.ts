import { describe, expect, it } from 'vitest';
import { coverGradient } from './cover';

describe('coverGradient', () => {
  it('ger samma toning för samma text', () => {
    expect(coverGradient('Blue123')).toBe(coverGradient('Blue123'));
  });

  it('ger olika toningar för olika texter', () => {
    expect(coverGradient('Blue123')).not.toBe(coverGradient('Rumours456'));
  });

  it.each(['', 'Blue', 'Ä Ö Å', 'x'.repeat(500)])(
    'ger giltiga nyanser 0–359 och vinkel 100–239 (%s)',
    (seed) => {
      const css = coverGradient(seed);
      const hues = [...css.matchAll(/hsl\((\d+) /g)].map((m) => Number(m[1]));
      const angle = Number(css.match(/linear-gradient\((\d+)deg/)![1]);
      expect(hues).toHaveLength(3);
      hues.forEach((hue) => expect(hue).toBeGreaterThanOrEqual(0));
      hues.forEach((hue) => expect(hue).toBeLessThan(360));
      expect(angle).toBeGreaterThanOrEqual(100);
      expect(angle).toBeLessThan(240);
    },
  );
});
