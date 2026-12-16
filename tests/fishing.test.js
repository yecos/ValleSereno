import { describe, expect, it } from 'vitest';
import { createReel, stepReel, tapReel } from '../src/systems/fishing-game.js';

const seeded = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

describe('minijuego de pesca', () => {
  it('el anzuelo se mantiene en 0..1 - zona', () => {
    const r = createReel('pezM', seeded(1));
    for (let i = 0; i < 600; i++) { if (i % 5 === 0) tapReel(r); const s = stepReel(r, 1 / 60); expect(r.hook).toBeGreaterThanOrEqual(0); expect(r.hook).toBeLessThanOrEqual(1 - r.d.zone + 1e-9); if (s) break; }
  });
  it('sin tocar se pierde', () => {
    const r = createReel('pezL', seeded(2));
    r.fish = 0.95; r.target = 0.95; r.retarget = 99;
    let res = null;
    for (let i = 0; i < 1200 && !res; i++) res = stepReel(r, 1 / 60);
    expect(res).toBe('lose');
  });
  it('un jugador que sigue al pez gana contra todos los tamaños', () => {
    for (const kind of ['pezS', 'pezM', 'pezL']) {
      const r = createReel(kind, seeded(7));
      let res = null;
      for (let i = 0; i < 3600 && !res; i++) {
        const center = r.hook + r.d.zone / 2;
        if (center + r.vel * 0.25 < r.fish) tapReel(r);
        res = stepReel(r, 1 / 60);
      }
      expect(res, kind).toBe('win');
    }
  });
});
