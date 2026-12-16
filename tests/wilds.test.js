import { describe, expect, it } from 'vitest';
import { generateWilds } from '../src/world/wilds.js';
import { validateWorld, reachable } from '../src/world/validate.js';
import { WORLD } from '../src/data/world.js';

const { w, h, } = WORLD.size;
const core = WORLD.core;

// Rng determinista.
const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);

// Núcleo sintético: hierba, borde de árboles, calle y = 4, camino x = 41 con puente en el río (y 15-16).
function syntheticMap() {
  const a = Array.from({ length: h }, () => Array.from({ length: w }, () => ({ k: 'grass' })));
  for (let y = 0; y < core.h; y++) for (let x = 0; x < core.w; x++) {
    let k = 'grass';
    if (x === 0 || y === 0 || x === core.w - 1 || y === core.h - 1) k = 'tree';
    else if (y === 4) k = 'path';
    else if (y === 15 || y === 16) k = x === 41 ? 'bridge' : 'water';
    else if (x === 41 && y > 16) k = 'path';
    a[y][x] = { k };
  }
  for (let y = 0; y < 5; y++) a[y][41] = { k: y === 0 ? 'exit' : 'path' };
  a[4][core.w - 1] = { k: 'tree' }; // el generador debe abrirlo
  return a;
}

describe('generateWilds', () => {
  for (const seed of [1, 7, 42, 1234]) {
    it(`semilla ${seed}: todo lo importante es alcanzable`, () => {
      const a = generateWilds(syntheticMap(), rng(seed), { w, h, core });
      expect(a.length).toBe(h);
      expect(a.every((r) => r.length === w)).toBe(true);
      const problems = validateWorld(a, {
        spawn: { x: 41, y: 4 },
        points: {
          'calle este': { x: 100, y: 4 },
          mirador: { x: 112, y: 4 },
          cruce: { x: 41, y: 30 },
          'camino real oeste': { x: 3, y: 30 },
          'camino real este': { x: 116, y: 30 },
          'orilla del muelle': { x: 64, y: 33 },
          'puente del lago': { x: 64, y: 40 },
          'claro 1': { x: 12, y: 37 },
          'claro 2': { x: 26, y: 46 },
          'claro 3': { x: 8, y: 25 },
          'claro 4': { x: 30, y: 25 },
          'puente este': { x: 100, y: 15 },
        },
        exits: [{ to: 'beach', x: 41, y: h - 1 }],
      });
      expect(problems).toEqual([]);
    });
  }
  it('no hay agua ni árboles en los puntos de paso del camino real', () => {
    const a = generateWilds(syntheticMap(), rng(3), { w, h, core });
    for (let x = 1; x < w - 1; x++) expect(['water', 'tree']).not.toContain(a[30][x].k);
  });
  it('el mundo sur es mucho más grande que el núcleo', () => {
    expect(w * h).toBeGreaterThan(core.w * core.h * 3);
    const a = generateWilds(syntheticMap(), rng(5), { w, h, core });
    const reach = reachable(a, 41, 4);
    expect(reach.size).toBeGreaterThan(core.w * core.h);
  });
});
