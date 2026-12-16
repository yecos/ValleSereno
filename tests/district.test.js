import { describe, expect, it } from 'vitest';
import { FARM_BUILDINGS } from '../src/core/constants.js';
import { WORLD, districtAt } from '../src/data/world.js';
import { generateWilds } from '../src/world/wilds.js';
import { buildNeighborhood } from '../src/world/district.js';
import { reachable } from '../src/world/validate.js';

const { w, h } = WORLD.size;
const rng = (s) => () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
const overlap = (a, b) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;

function build(seed) {
  const a = Array.from({ length: h }, () => Array.from({ length: w }, () => ({ k: 'grass' })));
  for (let y = 0; y < WORLD.core.h; y++) for (let x = 0; x < WORLD.core.w; x++) a[y][x] = { k: x === 0 || y === 0 || x === WORLD.core.w - 1 || y === WORLD.core.h - 1 ? 'tree' : y === 4 ? 'path' : (y === 15 || y === 16) ? (x === 41 ? 'bridge' : 'water') : x === 41 && y > 16 ? 'path' : 'grass' };
  for (let y = 0; y < 5; y++) a[y][41] = { k: 'path' };
  generateWilds(a, rng(seed), { w, h, core: WORLD.core });
  buildNeighborhood(a, FARM_BUILDINGS, WORLD.freedSites, rng(seed + 1));
  return a;
}

describe('edificios', () => {
  it('no se solapan y caben en el mapa', () => {
    const bs = FARM_BUILDINGS.filter((b) => !b.scene);
    for (const b of bs) { expect(b.x).toBeGreaterThanOrEqual(0); expect(b.y).toBeGreaterThanOrEqual(0); expect(b.x + b.w).toBeLessThanOrEqual(w); expect(b.y + b.h).toBeLessThanOrEqual(h); }
    for (let i = 0; i < bs.length; i++) for (let j = i + 1; j < bs.length; j++) expect(overlap(bs[i], bs[j]), `${bs[i].id} / ${bs[j].id}`).toBe(false);
  });
  it('los solares libres no pisan edificios', () => {
    const bs = FARM_BUILDINGS.filter((b) => !b.scene);
    for (const s of WORLD.freedSites) for (const b of bs) expect(overlap(s, b), `${s.kind} / ${b.id}`).toBe(false);
  });
});

describe('barrio del Prado', () => {
  for (const seed of [1, 9, 77]) {
    it(`semilla ${seed}: casas colocadas y su fachada es alcanzable`, () => {
      const a = build(seed);
      const reach = reachable(a, 41, 4);
      for (const b of FARM_BUILDINGS.filter((x) => x.zone === 'prado')) {
        for (let y = b.y; y < b.y + b.h; y++) for (let x = b.x; x < b.x + b.w; x++) expect(a[y][x]).toMatchObject({ k: 'bld', b: b.id });
        const fx = b.x + 1, fy = b.y + b.h;     // casilla frente a la puerta
        expect(reach.has(`${fx},${fy}`), `${b.id} fachada`).toBe(true);
      }
    });
  }
  it('los solares libres son transitables en su borde', () => {
    const a = build(3);
    const reach = reachable(a, 41, 4);
    for (const s of WORLD.freedSites) expect(reach.has(`${s.x + 1},${s.y + s.h}`) || reach.has(`${s.x + 1},${s.y - 1}`), s.kind).toBe(true);
  });
});

describe('distritos', () => {
  it('las anclas importantes caen en un barrio', () => {
    for (const p of [WORLD.house, WORLD.shop, WORLD.statue, WORLD.silo, { x: 41, y: 30 }, { x: 64, y: 40 }, { x: 112, y: 4 }]) expect(districtAt(p.x, p.y), JSON.stringify(p)).toBeTruthy();
  });
  it('la casa está en la granja y la fuente en la plaza', () => {
    expect(districtAt(WORLD.house.x, WORLD.house.y).id).toBe('granja');
    expect(districtAt(43, 9).id).toBe('plaza');
    expect(districtAt(70, 26).id).toBe('prado');
  });
});
