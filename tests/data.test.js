import { describe, expect, it } from 'vitest';
import { GAME_DATA as D } from '../src/data/index.js';

const itemIds = new Set([...Object.keys(D.crops), ...Object.keys(D.items), ...Object.keys(D.ores)]);

describe('cultivos', () => {
  for (const [id, c] of Object.entries(D.crops).filter(([, c]) => c.kind !== 'grass')) {
    it(`${id} tiene campos válidos`, () => {
      expect(c.n).toBeTruthy();
      expect(c.sell).toBeGreaterThan(0);
      expect(c.days).toBeGreaterThan(0);
      expect(c.s).toBeGreaterThanOrEqual(-1);
      expect(c.s).toBeLessThanOrEqual(3);
    });
  }
});

describe('objetos y minerales', () => {
  it('todo objeto tiene nombre y precio >= 0', () => {
    for (const [id, i] of [...Object.entries(D.items), ...Object.entries(D.ores)]) {
      expect(i.n, id).toBeTruthy();
      expect(i.sell, id).toBeGreaterThanOrEqual(0);
    }
  });
});

describe('PNJ', () => {
  it('ids únicos, casa válida y gustos existentes', () => {
    const ids = D.npcs.map((n) => n.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const n of D.npcs) {
      expect(n.home, n.id).toHaveLength(2);
      for (const l of [...n.likes, ...n.hates]) expect(itemIds.has(l), `${n.id}: ${l}`).toBe(true);
      expect(D.looks[n.id], `look de ${n.id}`).toBeTruthy();
    }
  });
});

describe('calendario', () => {
  it('festivales: estación 0-3, día 1-30, sin duplicados', () => {
    const seen = new Set();
    for (const f of D.festivals) {
      expect(f.s).toBeGreaterThanOrEqual(0); expect(f.s).toBeLessThanOrEqual(3);
      expect(f.d).toBeGreaterThanOrEqual(1); expect(f.d).toBeLessThanOrEqual(30);
      expect(f.h[0]).toBeLessThan(f.h[1]);
      const k = `${f.s}-${f.d}`; expect(seen.has(k), k).toBe(false); seen.add(k);
    }
  });
});

describe('misiones, logros y tiendas', () => {
  it('misiones con meta y recompensa', () => {
    for (const q of D.quests) { expect(q.t).toBeTruthy(); expect(q.n).toBeGreaterThan(0); expect(q.r).toBeGreaterThanOrEqual(0); }
  });
  it('logros con id único', () => {
    const ids = D.achievements.map((a) => a.id);
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('tiendas: dueño existe y horario válido', () => {
    const npcIds = new Set(D.npcs.map((n) => n.id));
    for (const [id, s] of Object.entries(D.shops)) {
      expect(s.h[0], id).toBeLessThan(s.h[1]);
      if (s.owner) expect(npcIds.has(s.owner) || D.looks[s.owner], `${id}: dueño ${s.owner}`).toBeTruthy();
    }
  });
  it('mejoras de herramienta usan minerales reales', () => {
    for (const c of D.toolUpgrades.costs) if (c) expect(D.ores[c.ore]).toBeTruthy();
  });
});
