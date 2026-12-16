import { describe, expect, it } from 'vitest';
import { findPath, facing, herdCenter } from '../src/world/behavior.js';

const grid = (rows) => (x, y) => rows[y] && rows[y][x] === '.';

describe('findPath', () => {
  it('rodea un muro', () => {
    const w = grid(['.....', '.###.', '.....']);
    const p = findPath(w, { x: 0, y: 1 }, { x: 4, y: 1 });
    expect(p).not.toBeNull();
    expect(p.at(-1)).toEqual({ x: 4, y: 1 });
    for (const c of p) expect(w(c.x, c.y)).toBe(true);
    expect(p.length).toBe(6);
  });
  it('devuelve null si no hay camino o el destino está bloqueado', () => {
    expect(findPath(grid(['.#.']), { x: 0, y: 0 }, { x: 2, y: 0 })).toBeNull();
    expect(findPath(grid(['..#']), { x: 0, y: 0 }, { x: 2, y: 0 })).toBeNull();
  });
  it('ruta vacía si ya está en el destino', () => {
    expect(findPath(grid(['.']), { x: 0, y: 0 }, { x: 0, y: 0 })).toEqual([]);
  });
  it('respeta el límite de nodos', () => {
    const open = () => true;
    expect(findPath(open, { x: 0, y: 0 }, { x: 500, y: 500 }, 200)).toBeNull();
  });
});

describe('ayudas', () => {
  it('facing', () => {
    expect(facing(5, 1)).toBe('right');
    expect(facing(-5, 1)).toBe('left');
    expect(facing(0, -3)).toBe('up');
    expect(facing(1, 3)).toBe('down');
  });
  it('herdCenter', () => {
    expect(herdCenter([{ x: 1, y: 1 }])).toBeNull();
    expect(herdCenter([{ x: 0, y: 0 }, { x: 4, y: 2 }])).toEqual({ x: 2, y: 1 });
  });
});
