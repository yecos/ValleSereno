// Comprobaciones puras del mapa exterior (sin DOM): alcanzabilidad y límites.
import { SOLID_TILES } from '../core/constants.js';

export const isWalkable = (tile) => !!tile && !SOLID_TILES[tile.k];

/** Casillas alcanzables (4 direcciones) desde (sx, sy). Devuelve un Set de "x,y". */
export function reachable(map, sx, sy) {
  const h = map.length, w = map[0].length, seen = new Set(), q = [[sx, sy]];
  if (!isWalkable(map[sy] && map[sy][sx])) return seen;
  seen.add(sx + ',' + sy);
  while (q.length) {
    const [x, y] = q.pop();
    for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = x + dx, ny = y + dy, key = nx + ',' + ny;
      if (nx < 0 || ny < 0 || nx >= w || ny >= h || seen.has(key) || !isWalkable(map[ny][nx])) continue;
      seen.add(key); q.push([nx, ny]);
    }
  }
  return seen;
}

/** Devuelve la lista de problemas (vacía si todo está bien). */
export function validateWorld(map, { spawn, points = {}, exits = [] }) {
  const problems = [];
  const reach = reachable(map, spawn.x, spawn.y);
  if (!reach.size) problems.push('el punto de aparición no es transitable');
  for (const [name, p] of Object.entries(points)) if (!reach.has(p.x + ',' + p.y)) problems.push(`no se llega a ${name} (${p.x},${p.y})`);
  for (const e of exits) {
    const t = map[e.y] && map[e.y][e.x];
    if (!t || t.k !== 'exit') problems.push(`falta la salida ${e.to} en (${e.x},${e.y})`);
    else if (!reach.has(e.x + ',' + e.y)) problems.push(`salida ${e.to} inalcanzable (${e.x},${e.y})`);
  }
  return problems;
}
