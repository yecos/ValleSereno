import { describe, expect, it } from 'vitest';
import { WORLD } from '../src/data/world.js';
import { GAME_DATA as D } from '../src/data/index.js';

const inside = (x, y) => x >= 0 && y >= 0 && x < WORLD.size.w && y < WORLD.size.h;

describe('anclas del mundo', () => {
  it('todas caen dentro del mapa', () => {
    for (const k of ['house', 'bin', 'shop', 'silo', 'statue']) expect(inside(WORLD[k].x, WORLD[k].y), k).toBe(true);
    for (const [k, s] of Object.entries(WORLD.spawn)) expect(inside(s.x, s.y), k).toBe(true);
    for (const z of ['field', 'plaza', 'fountain']) {
      expect(inside(WORLD[z].x0, WORLD[z].y0), z).toBe(true);
      expect(inside(WORLD[z].x1, WORLD[z].y1), z).toBe(true);
      expect(WORLD[z].x0).toBeLessThanOrEqual(WORLD[z].x1);
    }
  });
  it('la fuente está dentro de la plaza', () => {
    const { plaza: p, fountain: f } = WORLD;
    expect(f.x0 >= p.x0 && f.x1 <= p.x1 && f.y0 >= p.y0 && f.y1 <= p.y1).toBe(true);
  });
  it('los PNJ viven dentro del mapa', () => {
    for (const n of D.npcs) expect(inside(n.home[0], n.home[1]), n.id).toBe(true);
  });
});
