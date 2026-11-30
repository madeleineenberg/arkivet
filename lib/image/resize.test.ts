import { describe, expect, it } from 'vitest';
import { fitWithin } from './resize';

describe('fitWithin', () => {
  it('förminskar liggande mobilfoto så att bredden blir maxSide', () => {
    expect(fitWithin(4032, 3024, 1024)).toEqual({ width: 1024, height: 768 });
  });

  it('förminskar stående foto så att höjden blir maxSide', () => {
    expect(fitWithin(3024, 4032, 1024)).toEqual({ width: 768, height: 1024 });
  });

  it('förminskar kvadratiskt omslag', () => {
    expect(fitWithin(3000, 3000, 1024)).toEqual({ width: 1024, height: 1024 });
  });

  it('förstorar aldrig en bild som redan är liten', () => {
    expect(fitWithin(800, 600, 1024)).toEqual({ width: 800, height: 600 });
  });

  it('avrundar till hela pixlar', () => {
    expect(fitWithin(3000, 2001, 1024)).toEqual({ width: 1024, height: 683 });
  });

  it('låter ingen sida bli 0 px vid extrema proportioner', () => {
    expect(fitWithin(10_000, 3, 1024)).toEqual({ width: 1024, height: 1 });
  });

  it.each([
    [0, 600, 1024],
    [800, -1, 1024],
    [800, 600, 0],
    [Number.NaN, 600, 1024],
    [Number.POSITIVE_INFINITY, 600, 1024],
  ])('kastar RangeError för ogiltiga mått (%s × %s, max %s)', (w, h, max) => {
    expect(() => fitWithin(w, h, max)).toThrow(RangeError);
  });
});
